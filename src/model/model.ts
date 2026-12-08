// A real decoder-only transformer, the architecture behind GPT, Claude, Gemini,
// Llama… shrunk until every number fits on a screen. Same recipe, tiny sizes:
//
//   text ─► BPE tokens ─► embeddings ─► [ RMSNorm ─► multi-head attention (RoPE, causal) ─► + residual
//                                        RMSNorm ─► SwiGLU feed-forward ─► + residual ] × layers
//        ─► final RMSNorm ─► LM head (scores) ─► softmax ─► sample ─► repeat

import {
  add,
  causalSoftmax,
  concatCols,
  embedding,
  matmul,
  mul,
  rmsnorm,
  rope,
  scale,
  silu,
  sliceCols,
  Tensor,
  transpose,
} from './autograd'
import { Rng } from './rng'

export interface Config {
  vocab: number
  dModel: number // numbers per token vector ("hidden size"). GPT-3: 12,288
  heads: number // attention heads per layer. GPT-3: 96
  layers: number // transformer blocks stacked. GPT-3: 96
  hidden: number // feed-forward neurons per block
  context: number // max tokens the model can see. Modern models: 128k – 1M+
}

export const CONFIG = { dModel: 16, heads: 2, layers: 2, hidden: 32, context: 32 }

export type Params = Record<string, Tensor>

export const layerKeys = ['attn_norm', 'wq', 'wk', 'wv', 'wo', 'ffn_norm', 'w_gate', 'w_up', 'w_down'] as const
export type LayerKey = (typeof layerKeys)[number]
export const lk = (l: number, k: LayerKey) => `layer${l}.${k}`

export function initParams(cfg: Config, seed = 1): Params {
  const rng = new Rng(seed)
  // Gaussian init scaled by 1/sqrt(fan_in) so activations start with unit variance.
  const rand = (r: number, c: number, std: number) =>
    new Tensor(r, c, Array.from({ length: r * c }, () => rng.normal() * std))
  const ones = (c: number) => new Tensor(1, c, new Array(c).fill(1))
  const { dModel: d, hidden: h, vocab: v, layers } = cfg
  // GPT-2 style residual scaling: keeps variance steady across stacked layers.
  const resid = 1 / Math.sqrt(2 * layers)
  // Token embedding table: one learned vector of size dModel for every token in the vocabulary.
  const p: Params = { tok_emb: rand(v, d, 0.5) }
  for (let l = 0; l < layers; l++) {
    // Attention sub-layer weights (pre-norm + Q, K, V projections + output projection W_O)
    p[lk(l, 'attn_norm')] = ones(d)
    p[lk(l, 'wq')] = rand(d, d, 1 / Math.sqrt(d))
    p[lk(l, 'wk')] = rand(d, d, 1 / Math.sqrt(d))
    p[lk(l, 'wv')] = rand(d, d, 1 / Math.sqrt(d))
    p[lk(l, 'wo')] = rand(d, d, resid / Math.sqrt(d))
    // SwiGLU feed-forward sub-layer weights (pre-norm + gate, up, and down projections)
    p[lk(l, 'ffn_norm')] = ones(d)
    p[lk(l, 'w_gate')] = rand(d, h, 1 / Math.sqrt(d))
    p[lk(l, 'w_up')] = rand(d, h, 1 / Math.sqrt(d))
    p[lk(l, 'w_down')] = rand(h, d, resid / Math.sqrt(h))
  }
  // Final norm + unembedding ("LM head") that maps hidden states back to vocabulary scores (logits).
  p.final_norm = ones(d)
  p.lm_head = rand(d, v, 1 / Math.sqrt(d))
  return p
}

export const countParams = (p: Params) => Object.values(p).reduce((n, t) => n + t.data.length, 0)

export function cloneParams(p: Params): Params {
  return Object.fromEntries(Object.entries(p).map(([k, t]) => [k, new Tensor(t.rows, t.cols, t.data)]))
}

export function serialize(p: Params): Record<string, number[][]> {
  return Object.fromEntries(
    Object.entries(p).map(([k, t]) => [k, t.to2d().map((r) => r.map((v) => Math.round(v * 1e4) / 1e4))]),
  )
}

export function deserialize(json: Record<string, number[][]>): Params {
  return Object.fromEntries(Object.entries(json).map(([k, m]) => [k, Tensor.from2d(m)]))
}

/** Rows of K and V remembered from earlier tokens, so generation never recomputes them. */
export interface KVCache {
  k: Tensor[] // per layer: [tokens so far × dModel] (keys already rotated by RoPE)
  v: Tensor[]
  length: number
}

export const emptyCache = (cfg: Config): KVCache => ({
  k: Array.from({ length: cfg.layers }, () => new Tensor(0, cfg.dModel)),
  v: Array.from({ length: cfg.layers }, () => new Tensor(0, cfg.dModel)),
  length: 0,
})

function concatRows(a: Tensor, b: Tensor): Tensor {
  return new Tensor(a.rows + b.rows, a.cols, [...a.data, ...b.data])
}

/** Snapshot of everything computed, for the visualisations. Plain arrays. */
export interface LayerTrace {
  normed: number[][]
  q: number[][]
  k: number[][] // all keys visible (cache + new)
  v: number[][]
  scores: number[][][] // per head: [new tokens × visible tokens]
  attn: number[][][] // per head, after softmax
  attnOut: number[][] // after output projection Wo
  afterAttn: number[][] // residual stream after attention
  gate: number[][]
  up: number[][]
  hidden: number[][] // silu(gate) * up
  ffnOut: number[][]
  afterFfn: number[][]
}

export interface Trace {
  ids: number[] // the new tokens processed in this call
  startPos: number
  embed: number[][]
  layers: LayerTrace[]
  finalNorm: number[][]
  logits: number[][]
}

/**
 * Run the transformer on `ids`. With a cache, positions continue after the
 * cached tokens (that is "decode"); with an empty cache this is "prefill".
 */
export function forward(
  p: Params,
  cfg: Config,
  ids: number[],
  opts: { cache?: KVCache; trace?: boolean } = {},
): { logits: Tensor; trace?: Trace } {
  const cache = opts.cache
  const start = cache?.length ?? 0
  const headDim = cfg.dModel / cfg.heads
  const tr: Trace | undefined = opts.trace
    ? { ids, startPos: start, embed: [], layers: [], finalNorm: [], logits: [] }
    : undefined

  // 1. Token embedding lookup: turn each token ID into a vector of size dModel.
  let x = embedding(p.tok_emb, ids)
  if (tr) tr.embed = x.to2d()

  // 2. Pass the residual stream `x` through `cfg.layers` identical transformer blocks.
  for (let l = 0; l < cfg.layers; l++) {
    // --- Attention sub-layer (pre-norm) ---
    // Normalize each token vector before projecting into Query, Key, and Value spaces.
    const h = rmsnorm(x, p[lk(l, 'attn_norm')])
    // Rotate Q and K by token position (RoPE) so dot products encode relative distance.
    // Values (V) are NOT rotated because they carry content, not position matching.
    const q = rope(matmul(h, p[lk(l, 'wq')]), headDim, start)
    let k = rope(matmul(h, p[lk(l, 'wk')]), headDim, start)
    let v = matmul(h, p[lk(l, 'wv')])
    // Append new K/V rows to the KV cache so earlier tokens are never recomputed during decode.
    if (cache) {
      k = concatRows(cache.k[l], k)
      v = concatRows(cache.v[l], v)
      cache.k[l] = k
      cache.v[l] = v
    }
    // Split Q, K, V across `cfg.heads` parallel attention heads (each of width `headDim`).
    const heads: Tensor[] = []
    const lt = tr ? ({ scores: [], attn: [] } as unknown as LayerTrace) : undefined
    for (let hd = 0; hd < cfg.heads; hd++) {
      const qh = sliceCols(q, hd * headDim, headDim)
      const kh = sliceCols(k, hd * headDim, headDim)
      const vh = sliceCols(v, hd * headDim, headDim)
      // Scaled dot-product attention: (Q · K^T) / sqrt(headDim), then causal softmax (no peeking ahead).
      const s = scale(matmul(qh, transpose(kh)), 1 / Math.sqrt(headDim))
      const a = causalSoftmax(s, start)
      if (lt) {
        lt.scores.push(s.to2d().map((row, i) => row.map((x, j) => (j <= i + start ? x : -Infinity))))
        lt.attn.push(a.to2d())
      }
      // Weighted blend of earlier Value vectors according to attention weights.
      heads.push(matmul(a, vh))
    }
    // Concatenate all heads back to dModel, mix them via W_O, and add to the residual stream.
    const attnOut = matmul(concatCols(heads), p[lk(l, 'wo')])
    x = add(x, attnOut)

    // --- Feed-forward sub-layer (SwiGLU MLP) ---
    // Processes each token independently: a learned gate (SiLU) controls how much of `up` passes through.
    const h2 = rmsnorm(x, p[lk(l, 'ffn_norm')])
    const gate = matmul(h2, p[lk(l, 'w_gate')])
    const up = matmul(h2, p[lk(l, 'w_up')])
    const hidden = mul(silu(gate), up)
    const ffnOut = matmul(hidden, p[lk(l, 'w_down')])
    const afterAttn = tr ? x.to2d() : []
    // Add feed-forward findings onto the residual stream.
    x = add(x, ffnOut)

    if (lt && tr) {
      Object.assign(lt, {
        normed: h.to2d(),
        q: q.to2d(),
        k: k.to2d(),
        v: v.to2d(),
        attnOut: attnOut.to2d(),
        afterAttn,
        gate: gate.to2d(),
        up: up.to2d(),
        hidden: hidden.to2d(),
        ffnOut: ffnOut.to2d(),
        afterFfn: x.to2d(),
      })
      tr.layers.push(lt)
    }
  }
  if (cache) cache.length += ids.length

  // 3. Final RMSNorm and projection to vocabulary size: one raw score (logit) per token.
  const xn = rmsnorm(x, p.final_norm)
  const logits = matmul(xn, p.lm_head)
  if (tr) {
    tr.finalNorm = xn.to2d()
    tr.logits = logits.to2d()
  }
  return { logits, trace: tr }
}
