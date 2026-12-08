// Byte-Pair Encoding (BPE): the tokenizer family behind GPT models and Llama 3
// (which run it on raw bytes; ours runs on letters). It starts from single characters and repeatedly glues together the
// pair that appears most often in the training text. The result: common words
// become one token, rare words are spelled with several smaller pieces.

import { CHATS, STORIES } from './corpus'

export const SPACE = '▁' // marks "this piece starts a new word" (as in SentencePiece)
export const SPECIAL_TOKENS = ['<sys>', '<user>', '<bot>', '<end>'] as const
const ALPHABET = [...'abcdefghijklmnopqrstuvwxyz.?', SPACE]

/** Split text into "words" before BPE runs (special tokens are kept whole). */
export function preTokenize(text: string): { words: string[]; dropped: string[] } {
  const dropped: string[] = []
  const clean = text
    .toLowerCase()
    .replace(/[^a-z.?<>\s]/g, (c) => {
      dropped.push(c)
      return ''
    })
    .replace(/\s+/g, ' ')
  // Like Llama/SentencePiece, add a "dummy" space so the first word looks like every other word.
  const padded = /^[a-z]/.test(clean) ? ' ' + clean : clean
  const words: string[] = []
  const re = /<(sys|user|bot|end)>| ?[a-z]+| ?[.?]|[<>]/g
  for (const m of padded.matchAll(re)) {
    const w = m[0]
    if (w === '<' || w === '>') {
      dropped.push(w)
      continue
    }
    words.push(w.startsWith('<') ? w : w.replace(' ', SPACE))
  }
  return { words, dropped }
}

export interface Merge {
  a: string
  b: string
  count: number
}

export interface Tokenizer {
  vocab: string[]
  merges: Merge[]
  ids: Map<string, number>
}

/** Learn `numMerges` merges from the training text. Deterministic. */
export function trainBPE(texts: string[], numMerges: number): Tokenizer {
  // Count every unique pre-tokenized word (skipping special tokens, which never merge).
  const wordCounts = new Map<string, number>()
  for (const t of texts)
    for (const w of preTokenize(t).words)
      if (!w.startsWith('<')) wordCounts.set(w, (wordCounts.get(w) ?? 0) + 1)
  // Start with every word split into single characters.
  let words = [...wordCounts].map(([w, n]) => ({ pieces: [...w], n }))
  const merges: Merge[] = []
  for (let m = 0; m < numMerges; m++) {
    // Count every adjacent pair of pieces across the corpus, weighted by word frequency.
    const pairs = new Map<string, number>()
    for (const { pieces, n } of words)
      for (let i = 0; i + 1 < pieces.length; i++) {
        const k = pieces[i] + '\u0000' + pieces[i + 1]
        pairs.set(k, (pairs.get(k) ?? 0) + n)
      }
    if (!pairs.size) break
    // Pick the most frequent pair (alphabetical tie-break for determinism) and glue it everywhere.
    const [best, count] = [...pairs].sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1))[0]
    const [a, b] = best.split('\u0000')
    merges.push({ a, b, count })
    words = words.map(({ pieces, n }) => ({ pieces: applyMerge(pieces, a, b), n }))
  }
  const vocab = [...SPECIAL_TOKENS, ...ALPHABET, ...merges.map((m) => m.a + m.b)]
  return { vocab, merges, ids: new Map(vocab.map((t, i) => [t, i])) }
}

function applyMerge(pieces: string[], a: string, b: string): string[] {
  const out: string[] = []
  for (let i = 0; i < pieces.length; i++) {
    if (i + 1 < pieces.length && pieces[i] === a && pieces[i + 1] === b) {
      out.push(a + b)
      i++
    } else out.push(pieces[i])
  }
  return out
}

/** Every intermediate split of one word, for the "watch BPE work" animation. */
export function bpeSteps(tok: Tokenizer, word: string): { pieces: string[]; merge?: Merge }[] {
  let pieces = [...word]
  const steps: { pieces: string[]; merge?: Merge }[] = [{ pieces }]
  for (const m of tok.merges) {
    const next = applyMerge(pieces, m.a, m.b)
    if (next.length !== pieces.length) {
      pieces = next
      steps.push({ pieces, merge: m })
    }
  }
  return steps
}

export interface Token {
  id: number
  text: string
  word: number // which pre-token word it came from
}

export function encode(tok: Tokenizer, text: string): { tokens: Token[]; dropped: string[] } {
  const { words, dropped } = preTokenize(text)
  const tokens: Token[] = []
  words.forEach((w, wi) => {
    const pieces = w.startsWith('<') ? [w] : bpeSteps(tok, w).at(-1)!.pieces
    for (const p of pieces) tokens.push({ id: tok.ids.get(p)!, text: p, word: wi })
  })
  return { tokens, dropped }
}

export const encodeIds = (tok: Tokenizer, text: string) => encode(tok, text).tokens.map((t) => t.id)

export function decode(tok: Tokenizer, ids: number[]): string {
  return ids
    .map((i) => tok.vocab[i])
    .join('')
    .replaceAll(SPACE, ' ')
}

/** Human-friendly label for a token (shows the word-start marker as a space dot). */
export const showToken = (t: string) => t.replaceAll(SPACE, '·')

export const NUM_MERGES = 120 // stops early (at 103) once every training word is a single piece
export const TOKENIZER = trainBPE([...STORIES, ...CHATS.map((c) => c.prompt + c.answer)], NUM_MERGES)
