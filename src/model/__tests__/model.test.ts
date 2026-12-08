import { describe, expect, it } from 'vitest'
import { CONFIG, forward, initParams } from '../model'
import { exampleLoss, chatExample } from '../training'
import { encodeIds, TOKENIZER, decode } from '../tokenizer'
import { Generator, samplingProbs, pick } from '../generate'
import { cosineSimilarity, embedSentence, quantizeParams } from '../labs'
import { CHATS } from '../corpus'

const cfg = { ...CONFIG, vocab: TOKENIZER.vocab.length }

describe('tokenizer', () => {
  it('round-trips text and splits unknown words into pieces', () => {
    const ids = encodeIds(TOKENIZER, 'the hamster ate the seed.')
    expect(decode(TOKENIZER, ids)).toBe(' the hamster ate the seed.')
    expect(ids.length).toBeGreaterThan(6)
  })
})

describe('autograd through the whole transformer', () => {
  it('matches numerical gradients', () => {
    const p = initParams(cfg, 5)
    const ex = chatExample(CHATS[3].prompt, CHATS[3].answer)
    const loss = exampleLoss(p, cfg, ex)
    loss.backward()
    const eps = 1e-5
    for (const [name, t] of Object.entries(p)) {
      for (const i of [0, Math.floor(t.data.length / 2), t.data.length - 1]) {
        const analytic = t.grad[i]
        const orig = t.data[i]
        t.data[i] = orig + eps
        const up = exampleLoss(p, cfg, ex).data[0]
        t.data[i] = orig - eps
        const down = exampleLoss(p, cfg, ex).data[0]
        t.data[i] = orig
        expect(analytic, `${name}[${i}]`).toBeCloseTo((up - down) / (2 * eps), 5)
      }
    }
  })
})

describe('KV cache', () => {
  it('prefill + decode gives the same scores as reading everything at once', () => {
    const p = initParams(cfg, 2)
    const ids = encodeIds(TOKENIZER, 'the dog chased the cat.')
    const full = forward(p, cfg, ids).logits
    const g = new Generator(p, cfg)
    g.prefill(ids.slice(0, 3))
    let last: number[] = []
    for (const id of ids.slice(3)) last = g.decode(id).logits
    full.row(full.rows - 1).forEach((v, i) => expect(last[i]).toBeCloseTo(v, 9))
  })
})

describe('sampling', () => {
  it('applies top-k and top-p and picks by cumulative probability', () => {
    const { probs, kept } = samplingProbs([2, 1, 0, -5], { temperature: 1, topK: 2, topP: 1 })
    expect(kept).toEqual([true, true, false, false])
    expect(probs[0] + probs[1]).toBeCloseTo(1)
    const nucleus = samplingProbs([5, 0, 0, 0], { temperature: 1, topK: 0, topP: 0.5 })
    expect(nucleus.kept).toEqual([true, false, false, false])
    expect(pick([0.2, 0.5, 0.3], 0.65)).toBe(1)
  })
})

describe('labs helpers', () => {
  it('quantizes weights to fewer distinct levels and keeps 32-bit exact', () => {
    const p = initParams(cfg, 4)
    expect(quantizeParams(p, 32)).toBe(p)
    const q2 = quantizeParams(p, 2)
    // 2-bit symmetric has at most 3 distinct values (-scale, 0, +scale) per tensor
    const unique = new Set(Array.from(q2.tok_emb.data).map((v) => v.toFixed(6)))
    expect(unique.size).toBeLessThanOrEqual(3)
  })

  it('computes cosine similarity = 1 for identical texts', () => {
    const p = initParams(cfg, 4)
    const v = embedSentence(p, 'the cat sat on the mat.')
    expect(cosineSimilarity(v, v)).toBeCloseTo(1, 6)
  })
})
