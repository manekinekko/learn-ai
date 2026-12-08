// Helpers that turn a model trace into things worth drawing.
import { CFG } from '../store'
import { softmax } from './generate'
import type { Params, Trace } from './model'

export interface LayerRecord {
  attn: number[][] // per head: weights over positions 0..i
  scores: number[][] // per head: raw scores over positions 0..i
  q: number[]
  k: number[]
  v: number[]
  normed: number[]
  attnOut: number[]
  afterAttn: number[]
  gate: number[]
  up: number[]
  hidden: number[]
  ffnOut: number[]
  afterFfn: number[]
}

/** Everything the model computed for ONE position in the text. */
export interface PosRecord {
  id: number
  pos: number
  embed: number[]
  layers: LayerRecord[]
  finalNorm: number[]
  logits: number[]
}

export function traceToRecords(t: Trace): PosRecord[] {
  return t.ids.map((id, i) => ({
    id,
    pos: t.startPos + i,
    embed: t.embed[i],
    layers: t.layers.map((l) => ({
      attn: l.attn.map((h) => h[i].slice(0, t.startPos + i + 1)),
      scores: l.scores.map((h) => h[i].slice(0, t.startPos + i + 1)),
      q: l.q[i],
      k: l.k[t.startPos + i] ?? l.k[i],
      v: l.v[t.startPos + i] ?? l.v[i],
      normed: l.normed[i],
      attnOut: l.attnOut[i],
      afterAttn: l.afterAttn[i],
      gate: l.gate[i],
      up: l.up[i],
      hidden: l.hidden[i],
      ffnOut: l.ffnOut[i],
      afterFfn: l.afterFfn[i],
    })),
    finalNorm: t.finalNorm[i],
    logits: t.logits[i],
  }))
}

/**
 * "Logit lens": what would the model predict if we stopped at this layer?
 * Apply the final norm + scoring step to an intermediate vector.
 */
export function logitLens(p: Params, vec: number[]): number[] {
  const g = p.final_norm.data
  const rms = Math.sqrt(vec.reduce((s, x) => s + x * x, 0) / vec.length + 1e-5)
  const n = vec.map((x, j) => (x / rms) * g[j])
  const W = p.lm_head
  const logits = Array.from({ length: W.cols }, (_, v) => n.reduce((s, x, d) => s + x * W.data[d * W.cols + v], 0))
  return softmax(logits)
}

export const topN = (probs: number[], n: number) =>
  probs
    .map((p, i) => ({ p, i }))
    .sort((a, b) => b.p - a.p)
    .slice(0, n)

export const HEAD_DIM = CFG.dModel / CFG.heads
