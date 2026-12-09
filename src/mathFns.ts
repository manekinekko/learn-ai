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

/**
 * “Learn more” reading for every panel, all from one source so learners can keep going in one place:
 * Dive into Deep Learning (Zhang, Lipton, Li & Smola; Cambridge University Press, 2023), free online.
 * Section numbers and titles are the book's own (English); verified against d2l.ai in December 2026.
 */
export const MATH_BOOK = {
  title: 'Dive into Deep Learning',
  authors: 'Aston Zhang, Zachary C. Lipton, Mu Li & Alexander J. Smola',
  publisher: 'Cambridge University Press',
  url: 'https://d2l.ai/',
}

const D2L = 'https://d2l.ai/'
export const MATH_LEARN: Record<MathId, { section: string; title: string; url: string }> = {
  dot: { section: '1.3.3.1', title: 'Dot Products', url: `${D2L}chapter_preliminaries/linear-algebra.html#dot-products` },
  matmul: { section: '1.3.3.2', title: 'Matrix–Vector Products', url: `${D2L}chapter_preliminaries/linear-algebra.html#matrixvector-products` },
  softmax: { section: '3.1.1.3', title: 'The Softmax', url: `${D2L}chapter_linear-classification/softmax-regression.html#sec-softmax-operation` },
  attention: { section: '10.2.1', title: 'Dot-Product Attention', url: `${D2L}chapter_attention/attention-scoring.html#dot-product-attention` },
  rope: { section: '10.4.3', title: 'Rotary Position Embeddings', url: `${D2L}chapter_attention/positional-information.html#sec-pos-rope` },
  rmsnorm: { section: '11.1.2.4', title: 'RMSNorm', url: `${D2L}chapter_transformers/transformer-block.html#sec-rmsnorm` },
  sigmoid: { section: '4.1.4', title: 'Activation Functions', url: `${D2L}chapter_multilayer-perceptrons/mlp.html#sec-activation-functions` },
  silu: {
    section: '11.1.3',
    title: 'The Feed-Forward Network: From GELU to SwiGLU',
    url: `${D2L}chapter_transformers/transformer-block.html#the-feed-forward-network-from-gelu-to-swiglu`,
  },
  crossEntropy: { section: '3.1.2', title: 'The Cross-Entropy Loss', url: `${D2L}chapter_linear-classification/softmax-regression.html#sec-softmax-regression-loss-func` },
  gradient: { section: '1.4.2.3', title: 'The Gradient and Steepest Descent', url: `${D2L}chapter_preliminaries/calculus.html#the-gradient-and-steepest-descent` },
  schedule: { section: '9.7.3', title: 'Learning-Rate Warmup', url: `${D2L}chapter_optimization/lr-scheduler.html#sec-scheduler-warmup` },
  quantize: { section: '27.7.2', title: 'Local Serving (quantization)', url: `${D2L}chapter_appendix-tools-for-deep-learning/model-serving.html#sec-model-serving-local` },
}
