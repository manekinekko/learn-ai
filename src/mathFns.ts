// The math functions explained in the Math playground (#math/<id>).
// Explanations live in the i18n dictionaries (key `math.fns`); the English
// technical names and code references stay here because they are language-neutral.
import type { TermId } from './glossary'

export const MATH_IDS = [
  'dot',
  'matmul',
  'softmax',
  'attention',
  'rope',
  'rmsnorm',
  'sigmoid',
  'silu',
  'crossEntropy',
  'gradient',
  'schedule',
  'quantize',
] as const

export type MathId = (typeof MATH_IDS)[number]

export const isMathId = (x: unknown): x is MathId => MATH_IDS.includes(x as MathId)

export const MATH_GROUPS = [
  { id: 'vectors', fns: ['dot', 'matmul', 'softmax'] },
  { id: 'attention', fns: ['attention', 'rope'] },
  { id: 'layer', fns: ['rmsnorm', 'sigmoid', 'silu'] },
  { id: 'training', fns: ['crossEntropy', 'gradient', 'schedule'] },
  { id: 'smaller', fns: ['quantize'] },
] as const satisfies readonly { id: string; fns: readonly MathId[] }[]

/** English technical names (kept in English in every language, like glossary `tech`). */
export const MATH_TECH: Record<MathId, string> = {
  dot: 'Dot product · cosine similarity',
  matmul: 'Matrix multiplication (linear layer)',
  softmax: 'Softmax (with temperature)',
  attention: 'Scaled dot-product attention',
  rope: 'RoPE (rotary position embedding)',
  rmsnorm: 'RMSNorm',
  sigmoid: 'Sigmoid · log-sigmoid',
  silu: 'SiLU · SwiGLU',
  crossEntropy: 'Cross-entropy loss',
  gradient: 'Gradient descent',
  schedule: 'Warm-up + cosine LR schedule',
  quantize: 'Symmetric quantization',
}

/** The model code each panel runs. */
export const MATH_CODE: Record<MathId, { fn: string; file: string }[]> = {
  dot: [{ fn: 'cosineSimilarity()', file: 'src/model/labs.ts' }],
  matmul: [{ fn: 'matmul()', file: 'src/model/autograd.ts' }],
  softmax: [{ fn: 'softmax()', file: 'src/model/generate.ts' }],
  attention: [
    { fn: 'causalSoftmax()', file: 'src/model/autograd.ts' },
    { fn: 'forward()', file: 'src/model/model.ts' },
  ],
  rope: [{ fn: 'rope()', file: 'src/model/autograd.ts' }],
  rmsnorm: [{ fn: 'rmsnorm()', file: 'src/model/autograd.ts' }],
  sigmoid: [{ fn: 'logSigmoid()', file: 'src/model/autograd.ts' }],
  silu: [{ fn: 'silu()', file: 'src/model/autograd.ts' }],
  crossEntropy: [{ fn: 'targetLogProbs()', file: 'src/model/autograd.ts' }],
  gradient: [{ fn: 'Tensor.backward()', file: 'src/model/autograd.ts' }],
  schedule: [{ fn: 'learningRate()', file: 'src/model/training.ts' }],
  quantize: [{ fn: 'quantizeParams()', file: 'src/model/labs.ts' }],
}

/** Glossary terms that name (or are defined by) a math function get a playground link. */
export const TERM_MATH: Partial<Record<TermId, MathId>> = {
  vector: 'dot',
  embedding: 'dot',
  rag: 'dot',
  logits: 'softmax',
  softmax: 'softmax',
  temperature: 'softmax',
  greedy: 'softmax',
  attention: 'attention',
  qkv: 'attention',
  causalMask: 'attention',
  position: 'rope',
  norm: 'rmsnorm',
  ffn: 'silu',
  neuron: 'silu',
  preference: 'sigmoid',
  loss: 'crossEntropy',
  gradient: 'gradient',
  gradientDescent: 'gradient',
  backprop: 'gradient',
  learningRate: 'schedule',
  quantization: 'quantize',
}

export const mathHref = (id: MathId) => `#math/${id}`

/** Real model figures passed to the explanations (so they never drift from CONFIG). */
export interface MathCtx {
  d: number // numbers per token
  hidden: number // feed-forward width
  vocab: number
  layers: number
  heads: number
  headDim: number
  params: string // formatted parameter count
}
