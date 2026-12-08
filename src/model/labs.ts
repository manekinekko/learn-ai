// Pure-math helpers for the interactive labs (quantization and embedding search),
// all operating directly on the real model weights.

import { Tensor } from './autograd'
import type { Params } from './model'
import { encodeIds, TOKENIZER } from './tokenizer'

export type Precision = 32 | 8 | 4 | 2

/**
 * Symmetric per-tensor quantization (and dequantization back to floats so the
 * forward pass can run unchanged). For `bits = 32`, returns the original weights.
 */
export function quantizeParams(params: Params, bits: Precision): Params {
  if (bits === 32) return params
  const levels = (1 << (bits - 1)) - 1 // 8-bit → 127, 4-bit → 7, 2-bit → 1
  const out: Params = {}
  for (const [key, t] of Object.entries(params)) {
    let max = 0
    for (let i = 0; i < t.data.length; i++) {
      const a = Math.abs(t.data[i])
      if (a > max) max = a
    }
    const scale = max / levels || 1
    const q = new Float64Array(t.data.length)
    for (let i = 0; i < t.data.length; i++) {
      const rounded = Math.max(-levels, Math.min(levels, Math.round(t.data[i] / scale)))
      q[i] = rounded * scale
    }
    out[key] = new Tensor(t.rows, t.cols, q)
  }
  return out
}

/** Average the token embedding vectors of `text` to get one sentence vector. */
export function embedSentence(params: Params, text: string): number[] {
  const ids = encodeIds(TOKENIZER, text)
  const d = params.tok_emb.cols
  const sum = new Array<number>(d).fill(0)
  if (!ids.length) return sum
  for (const id of ids) {
    const row = params.tok_emb.row(id)
    for (let j = 0; j < d; j++) sum[j] += row[j]
  }
  return sum.map((v) => v / ids.length)
}

/** Cosine similarity between two vectors, in [−1, 1]. */
export function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0
  let na = 0
  let nb = 0
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i]
    na += a[i] * a[i]
    nb += b[i] * b[i]
  }
  const denom = Math.sqrt(na) * Math.sqrt(nb)
  return denom ? dot / denom : 0
}
