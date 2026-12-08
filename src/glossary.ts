// Every technical term used in the app. The explanations themselves live in the
// per-language dictionaries (src/i18n/*.tsx, key `glossary`). UI shows the plain
// name first and the technical term beside it; clicking opens the explanation.

export interface Term {
  plain: string // what we call it in everyday words
  tech: string // what engineers call it (kept in English in every language)
  short: string // one-sentence explanation
  analogy?: string
  real?: string // how the big models do it
}

export const TERM_IDS = [
  'llm',
  'transformer',
  'token',
  'tokenizer',
  'bpe',
  'vocabulary',
  'specialToken',
  'embedding',
  'vector',
  'parameter',
  'position',
  'attention',
  'qkv',
  'head',
  'causalMask',
  'norm',
  'residual',
  'ffn',
  'moe',
  'neuron',
  'layer',
  'logits',
  'softmax',
  'temperature',
  'topK',
  'topP',
  'sampling',
  'greedy',
  'autoregressive',
  'kvCache',
  'prefill',
  'context',
  'stopToken',
  'inference',
  'training',
  'loss',
  'gradient',
  'backprop',
  'gradientDescent',
  'optimizer',
  'learningRate',
  'batch',
  'pretraining',
  'baseModel',
  'sft',
  'lossMask',
  'chatTemplate',
  'systemPrompt',
  'preference',
  'referenceModel',
  'hallucination',
  'quantization',
  'rag',
  'toolCalling',
  'probability',
] as const

export type TermId = (typeof TERM_IDS)[number]
