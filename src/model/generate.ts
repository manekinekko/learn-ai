// Inference: how a trained model writes text, one token at a time.
//   prefill – read the whole prompt in one go and fill the KV cache
//   decode  – for each new token: score every vocabulary entry, sample one, append, repeat

import { emptyCache, forward, type Config, type KVCache, type Params, type Trace } from './model'

export interface SampleSettings {
  temperature: number // < 1 = safer, > 1 = more adventurous
  topK: number // keep only the K most likely tokens (0 = off)
  topP: number // keep the smallest set of tokens whose chances add up to P (1 = off)
}

export const DEFAULT_SAMPLING: SampleSettings = { temperature: 1, topK: 0, topP: 1 }

/**
 * Softmax turns arbitrary scores (logits) into a probability distribution that
 * sums to 1. Subtracting `max` avoids exp() overflow without changing the result.
 * Lower `temperature` sharpens the peak; <= 0.001 switches to greedy argmax.
 */
export function softmax(xs: number[], temperature = 1): number[] {
  if (temperature <= 0.001) {
    const best = xs.indexOf(Math.max(...xs))
    return xs.map((_, i) => (i === best ? 1 : 0))
  }
  const max = Math.max(...xs)
  const ex = xs.map((x) => Math.exp((x - max) / temperature))
  const sum = ex.reduce((a, b) => a + b, 0)
  return ex.map((e) => e / sum)
}

/**
 * Probabilities after temperature scaling, top-k, and top-p ("nucleus") filtering.
 * Tokens outside the shortlist are zeroed out and the survivors are re-normalized to sum to 1.
 */
export function samplingProbs(logits: number[], s: SampleSettings): { probs: number[]; kept: boolean[] } {
  const probs = softmax(logits, s.temperature)
  const order = probs.map((p, i) => [p, i] as const).sort((a, b) => b[0] - a[0])
  const kept = new Array(probs.length).fill(false)
  let acc = 0
  order.forEach(([p, i], rank) => {
    const inK = !s.topK || rank < s.topK
    const inP = acc < s.topP || rank === 0
    if (inK && inP && p > 0) kept[i] = true
    acc += p
  })
  const total = probs.reduce((a, p, i) => a + (kept[i] ? p : 0), 0)
  return { probs: probs.map((p, i) => (kept[i] ? p / total : 0)), kept }
}

/** Pick an index; `r` in [0,1) is where the "spinner" lands. */
export function pick(probs: number[], r = Math.random()): number {
  let acc = 0
  for (let i = 0; i < probs.length; i++) {
    acc += probs[i]
    if (r < acc && probs[i] > 0) return i
  }
  return probs.findLastIndex((p) => p > 0)
}

/** Keeps the KV cache between steps, as LLM inference servers commonly do. */
export class Generator {
  cache: KVCache
  ids: number[] = []
  readonly params: Params
  readonly cfg: Config
  constructor(params: Params, cfg: Config) {
    this.params = params
    this.cfg = cfg
    this.cache = emptyCache(cfg)
  }

  /** Read the prompt. Returns the trace and the scores for the next token. */
  prefill(ids: number[]): { trace: Trace; logits: number[] } {
    this.cache = emptyCache(this.cfg)
    this.ids = ids.slice(-this.cfg.context)
    const { logits, trace } = forward(this.params, this.cfg, this.ids, { cache: this.cache, trace: true })
    return { trace: trace!, logits: logits.row(logits.rows - 1) }
  }

  /** Feed one new token, reusing the cache for all earlier ones. */
  decode(id: number): { trace: Trace; logits: number[] } {
    if (this.cache.length >= this.cfg.context) {
      // context window full: drop the oldest token and rebuild the cache (real apps may instead stop, trim or summarise)
      return this.prefill([...this.ids, id])
    }
    this.ids.push(id)
    const { logits, trace } = forward(this.params, this.cfg, [id], { cache: this.cache, trace: true })
    return { trace: trace!, logits: logits.row(0) }
  }
}

/** Write a continuation, one token per lap, until a stop token or `max` tokens. */
export function generate(
  params: Params,
  cfg: Config,
  promptIds: number[],
  opts: { sampling?: SampleSettings; max?: number; stop?: number[]; rng?: () => number } = {},
): number[] {
  const s = opts.sampling ?? { temperature: 0, topK: 0, topP: 1 }
  const g = new Generator(params, cfg)
  let { logits } = g.prefill(promptIds)
  const out: number[] = []
  for (let i = 0; i < (opts.max ?? 20); i++) {
    const { probs } = samplingProbs(logits, s)
    const id = pick(probs, (opts.rng ?? Math.random)())
    out.push(id)
    if (opts.stop?.includes(id) || promptIds.length + out.length >= cfg.context) break
    logits = g.decode(id).logits
  }
  return out
}
