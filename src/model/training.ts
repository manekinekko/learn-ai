// How the numbers inside the model get their values: training.
//  1. Pre-training     – predict the next token of plain text (stories).
//  2. Instruction / supervised fine-tuning (SFT) – learn to answer in the chat format.
//  3. Preference tuning (DPO, an alternative to reward-model-based RLHF) – prefer the answers humans pick.

import { logSigmoid, scale, sumScalars, targetLogProbs, Tensor, weightedSum } from './autograd'
import { CHATS, STORIES } from './corpus'
import { cloneParams, forward, initParams, type Config, type Params } from './model'
import { Rng } from './rng'
import { encodeIds, TOKENIZER } from './tokenizer'

export interface Example {
  ids: number[] // inputs + final target
  weights: number[] // how much each predicted position counts (0 = ignore)
}

/** Cross-entropy loss: how surprised the model is by the real next tokens. */
export function exampleLoss(p: Params, cfg: Config, ex: Example): Tensor {
  const inputs = ex.ids.slice(0, -1)
  const targets = ex.ids.slice(1)
  const { logits } = forward(p, cfg, inputs)
  const lp = targetLogProbs(logits, targets)
  const total = ex.weights.reduce((a, b) => a + b, 0) || 1
  return weightedSum(lp, ex.weights.map((w) => -w / total))
}

/**
 * AdamW: the most widely used optimizer for training LLMs.
 * Tracks per-parameter momentum (m = smoothed gradient) and adaptive step scale
 * (v = smoothed squared gradient), plus decoupled weight decay and gradient clipping.
 */
export class AdamW {
  private m: Map<string, Float64Array>
  private v: Map<string, Float64Array>
  t = 0
  lastNorm = 0
  readonly opts: { beta1: number; beta2: number; weightDecay: number; clip: number }
  constructor(p: Params, opts = { beta1: 0.9, beta2: 0.98, weightDecay: 0.01, clip: 1 }) {
    this.opts = opts
    this.m = new Map(Object.entries(p).map(([k, t]) => [k, new Float64Array(t.data.length)]))
    this.v = new Map(Object.entries(p).map(([k, t]) => [k, new Float64Array(t.data.length)]))
  }

  /** Apply one update; returns the global L2 gradient norm before clipping. */
  step(p: Params, lr: number): number {
    const { beta1, beta2, weightDecay, clip } = this.opts
    this.t++
    // Compute global gradient norm and cap it at `clip` to prevent unstable spikes.
    let norm = 0
    for (const t of Object.values(p)) for (const g of t.grad) norm += g * g
    norm = Math.sqrt(norm)
    this.lastNorm = norm
    const clipScale = norm > clip ? clip / norm : 1
    // Bias-correction factors because m and v start at 0.
    const c1 = 1 - beta1 ** this.t
    const c2 = 1 - beta2 ** this.t
    for (const [k, t] of Object.entries(p)) {
      const m = this.m.get(k)!
      const v = this.v.get(k)!
      // Standard practice: apply weight decay to 2-D weight matrices, not 1-D norm gains.
      const decay = t.rows > 1 ? weightDecay : 0
      for (let i = 0; i < t.data.length; i++) {
        const g = t.grad[i] * clipScale
        m[i] = beta1 * m[i] + (1 - beta1) * g
        v[i] = beta2 * v[i] + (1 - beta2) * g * g
        t.data[i] -= lr * ((m[i] / c1) / (Math.sqrt(v[i] / c2) + 1e-8) + decay * t.data[i])
      }
      t.grad.fill(0)
    }
    return norm
  }
}

/** Learning-rate schedule: short warm-up, then a cosine slide down to 10%. */
export function learningRate(step: number, total: number, peak: number, warmup = 30): number {
  if (step < warmup) return (peak * (step + 1)) / warmup
  const progress = Math.min(1, (step - warmup) / Math.max(1, total - warmup))
  return peak * (0.1 + 0.9 * 0.5 * (1 + Math.cos(Math.PI * progress)))
}

export type Stage = 'pretrain' | 'sft'

/** Pre-training data: one long stream of text cut into windows ("packing"). */
function storyStream(rng: Rng, copies = 30): number[] {
  const out: number[] = []
  for (let c = 0; c < copies; c++) for (const s of rng.shuffle(STORIES)) out.push(...encodeIds(TOKENIZER, s))
  return out
}

/** SFT data: whole conversations; only the assistant's reply is graded ("loss masking"). */
export function chatExample(prompt: string, answer: string): Example {
  const p = encodeIds(TOKENIZER, prompt)
  const a = encodeIds(TOKENIZER, answer)
  const ids = [...p, ...a]
  return { ids, weights: ids.slice(1).map((_, i) => (i + 1 >= p.length ? 1 : 0)) }
}

export interface TrainerOptions {
  cfg: Config
  stage: Stage
  steps: number
  lr: number
  batch?: number
  seed?: number
  start?: Params
}

export class Trainer {
  params: Params
  readonly losses: number[] = []
  readonly lrs: number[] = []
  readonly opt: AdamW
  private rng: Rng
  private stream: number[]
  readonly o: TrainerOptions
  constructor(o: TrainerOptions) {
    this.o = o
    const seed = o.seed ?? 1
    this.params = o.start ? cloneParams(o.start) : initParams(o.cfg, seed)
    this.opt = new AdamW(this.params)
    this.rng = new Rng(seed * 7919)
    this.stream = storyStream(this.rng)
  }

  get done() {
    return this.losses.length >= this.o.steps
  }

  private batch(): Example[] {
    const n = this.o.batch ?? 8
    const win = this.o.cfg.context
    return Array.from({ length: n }, (_, i) => {
      if (this.o.stage === 'sft' && i % 4 !== 3) {
        const c = CHATS[this.rng.int(CHATS.length)]
        return chatExample(c.prompt, c.answer)
      }
      const s = this.rng.int(this.stream.length - win - 1)
      const ids = this.stream.slice(s, s + win + 1)
      return { ids, weights: new Array(win).fill(1) }
    })
  }

  step(): number {
    const batch = this.batch()
    const losses = batch.map((ex) => exampleLoss(this.params, this.o.cfg, ex))
    const loss = sumScalars(losses, 1 / batch.length)
    loss.backward()
    const lr = learningRate(this.losses.length, this.o.steps, this.o.lr)
    this.opt.step(this.params, lr)
    this.losses.push(loss.data[0])
    this.lrs.push(lr)
    return loss.data[0]
  }
}

/** Sum of log-probabilities of `answer` given `prompt` (how likely the model finds it). */
export function answerLogProb(p: Params, cfg: Config, prompt: string, answer: string): Tensor {
  const ex = chatExample(prompt, answer)
  const { logits } = forward(p, cfg, ex.ids.slice(0, -1))
  return weightedSum(targetLogProbs(logits, ex.ids.slice(1)), ex.weights)
}

/**
 * Direct Preference Optimization: push up the chosen answer and push down the
 * rejected one, compared with a frozen copy of the model (the "reference").
 */
export class PreferenceTrainer {
  readonly ref: Params
  params: Params
  private opt: AdamW
  readonly cfg: Config
  readonly beta: number
  readonly nll: number
  constructor(start: Params, cfg: Config, beta = 0.5, nll = 1) {
    this.cfg = cfg
    this.beta = beta
    this.nll = nll
    this.ref = cloneParams(start)
    this.params = cloneParams(start)
    this.opt = new AdamW(this.params, { beta1: 0.9, beta2: 0.98, weightDecay: 0, clip: 1 })
  }

  step(prompt: string, chosen: string, rejected: string, lr = 0.003): number {
    const refC = answerLogProb(this.ref, this.cfg, prompt, chosen).data[0]
    const refR = answerLogProb(this.ref, this.cfg, prompt, rejected).data[0]
    const c = answerLogProb(this.params, this.cfg, prompt, chosen)
    const r = answerLogProb(this.params, this.cfg, prompt, rejected)
    const margin = sumScalars([c, scale(r, -1)], this.beta)
    const shifted = new Tensor(1, 1, [margin.data[0] - this.beta * (refC - refR)], [margin])
    shifted.backwardFn = () => (margin.grad[0] += shifted.grad[0])
    // DPO loss, plus a small "keep the chosen answer likely" term (as in RPO / Llama 3 recipes)
    // so the model doesn't learn to make both answers unlikely.
    const tokens = chatExample(prompt, chosen).weights.reduce((a, b) => a + b, 0)
    const loss = sumScalars([scale(logSigmoid(shifted), -1), scale(c, -this.nll / tokens)])
    loss.backward()
    this.opt.step(this.params, lr)
    // clear stray gradients that flowed into the frozen reference
    Object.values(this.ref).forEach((t) => t.grad.fill(0))
    return loss.data[0]
  }
}
