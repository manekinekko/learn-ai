// Every technical term used in the app, explained in plain language.
// UI shows the plain name first and the technical term beside it; clicking
// opens this explanation.

export interface Term {
  plain: string // what we call it in everyday words
  tech: string // what engineers call it
  short: string // one-sentence explanation
  analogy?: string
  real?: string // how the big models do it
}

export const GLOSSARY = {
  llm: {
    plain: 'Text-predicting program',
    tech: 'LLM (Large Language Model)',
    short: 'A program that has learned, from huge amounts of text, to guess which piece of text comes next. Repeating that guess is how it writes.',
    analogy: 'Your phone keyboard’s next-word suggestions, scaled up enormously.',
    real: 'GPT, Claude, Gemini and Llama are all LLMs built on the same recipe as the tiny one in this app.',
  },
  transformer: {
    plain: 'The model’s blueprint',
    tech: 'Transformer (decoder-only)',
    short: 'The design almost every modern LLM uses: tokens become numbers, pass through a stack of identical blocks (attention + feed-forward), and come out as next-token scores.',
    real: 'Introduced in 2017 in the paper “Attention Is All You Need”. “Decoder-only” means it only ever predicts forward, one token at a time.',
  },
  token: {
    plain: 'Text piece',
    tech: 'Token',
    short: 'The unit an LLM reads and writes. Often a whole word, sometimes part of a word or a punctuation mark.',
    analogy: 'Like LEGO bricks of text: common words are one brick, rare words are built from several.',
    real: 'In English, one token is roughly ¾ of a word on average.',
  },
  tokenizer: {
    plain: 'Text splitter',
    tech: 'Tokenizer',
    short: 'The step that cuts your text into tokens and swaps each one for its ID number. The model never sees letters, only these numbers.',
  },
  bpe: {
    plain: 'Glue-the-common-pairs method',
    tech: 'BPE (Byte-Pair Encoding)',
    short: 'How the tokenizer learns its pieces: start from single letters and repeatedly glue together the pair that appears most often in the training text.',
    real: 'GPT, Llama, Claude and Gemini all use BPE-style tokenizers, starting from bytes instead of letters so any text (emoji, code, Chinese) works.',
  },
  vocabulary: {
    plain: 'Dictionary of pieces',
    tech: 'Vocabulary',
    short: 'The fixed list of every token the model knows. Each one has an ID number.',
    real: 'Ours has 136 tokens. Big models have 50,000 to 250,000.',
  },
  specialToken: {
    plain: 'Stage directions',
    tech: 'Special tokens',
    short: 'Reserved tokens that are not words, like “a new speaker starts here” or “stop”. They give text a structure the model can learn.',
    real: 'Real names look like <|im_start|>, <start_of_turn> or <|eot_id|>; ours are <sys>, <user>, <bot> and <end>.',
  },
  embedding: {
    plain: 'Meaning numbers',
    tech: 'Embedding',
    short: 'A list of numbers stored for every token. Tokens used in similar ways end up with similar numbers, so “cat” lands near “dog”.',
    analogy: 'GPS coordinates for words in a “meaning map”: nearby means similar.',
    real: 'Ours uses 16 numbers per token; GPT-3 used 12,288.',
  },
  vector: {
    plain: 'List of numbers',
    tech: 'Vector',
    short: 'Just an ordered list of numbers. Every token travels through the model as one of these lists.',
  },
  parameter: {
    plain: 'Learned numbers (dials)',
    tech: 'Parameters / weights',
    short: 'The numbers inside the model that training adjusts. All of the model’s “knowledge” is stored in them, nothing else.',
    analogy: 'Thousands of tiny dials. Training turns each dial a little at a time until the guesses get good.',
    real: 'Ours has 9,552. GPT-3 has 175 billion. Today’s frontier models likely have hundreds of billions to trillions.',
  },
  position: {
    plain: 'Word-order signal',
    tech: 'Positional encoding (RoPE)',
    short: 'Attention on its own cannot tell “dog bites man” from “man bites dog”. RoPE rotates each token’s numbers by an angle based on its position, so order matters.',
    analogy: 'Like the hands of a clock: each position turns the hand a bit more.',
    real: 'RoPE (Rotary Position Embedding) is used by Llama, Gemma, Mistral, Qwen and many others.',
  },
  attention: {
    plain: 'Looking back at earlier words',
    tech: 'Self-attention',
    short: 'Each token decides which earlier tokens matter for it and mixes in their information. This is how “ate the …” can remember it was the bird that was eating.',
    analogy: 'Reading a sentence and glancing back at the important words.',
  },
  qkv: {
    plain: 'Question, label, content',
    tech: 'Query, Key, Value',
    short: 'Each token makes three lists of numbers: a Query (“what am I looking for?”), a Key (“what do I contain?”) and a Value (“what I’ll share”). Query·Key gives a match score.',
    analogy: 'Searching a library: your question (query) is compared with book labels (keys), and you read the best-matching books (values).',
  },
  head: {
    plain: 'Parallel lookers',
    tech: 'Attention heads (multi-head)',
    short: 'Attention runs several times side by side, each “head” free to focus on something different (e.g. the subject vs. the previous word).',
    real: 'Ours: 2 heads per layer. GPT-3: 96 heads per layer.',
  },
  causalMask: {
    plain: 'No peeking ahead',
    tech: 'Causal mask',
    short: 'A token may only look at itself and the tokens before it, never the future. That is what lets the model write left to right.',
  },
  norm: {
    plain: 'Volume leveller',
    tech: 'Normalization (RMSNorm)',
    short: 'Rescales each list of numbers to a steady size before each step, so values don’t explode or vanish as they pass through many layers.',
    real: 'RMSNorm is used by Llama, Gemma and Mistral; GPT-2 used LayerNorm, a close cousin.',
  },
  residual: {
    plain: 'Running notes',
    tech: 'Residual stream / connection',
    short: 'Each block adds its findings onto the token’s list of numbers instead of replacing it. The list is like a notepad every layer writes onto.',
  },
  ffn: {
    plain: 'Thinking step',
    tech: 'Feed-forward network (SwiGLU MLP)',
    short: 'After looking around, each token goes through a small network of “neurons” on its own. Much of the model’s stored knowledge lives here.',
    real: 'SwiGLU (a gated version) is used by Llama, Gemma, Mistral and PaLM. In big models this part holds about two thirds of all parameters.',
  },
  neuron: {
    plain: 'Feature detector',
    tech: 'Neuron / activation',
    short: 'One number in the feed-forward layer. It “lights up” (becomes large) when the input matches a pattern it has learned.',
  },
  layer: {
    plain: 'Floor of the building',
    tech: 'Layer / transformer block',
    short: 'One attention step followed by one feed-forward step. Models stack many identical layers, each refining the result of the previous one.',
    real: 'Ours: 2 layers. GPT-3: 96. Large modern models: around 60–130.',
  },
  logits: {
    plain: 'Raw scores',
    tech: 'Logits (LM head output)',
    short: 'One score for every token in the vocabulary: higher means “more likely next”. They can be any number, even negative.',
  },
  softmax: {
    plain: 'Scores → percentages',
    tech: 'Softmax',
    short: 'Turns raw scores into chances that are all positive and add up to 100%. Bigger scores get a much bigger share.',
  },
  temperature: {
    plain: 'Creativity knob',
    tech: 'Temperature',
    short: 'Divides the scores before softmax. Low = the top choice wins almost always (predictable). High = chances even out (surprising, more mistakes).',
  },
  topK: {
    plain: 'Shortlist size',
    tech: 'Top-k sampling',
    short: 'Only the k most likely tokens are allowed; the rest get 0%.',
  },
  topP: {
    plain: 'Shortlist by total chance',
    tech: 'Top-p (nucleus) sampling',
    short: 'Keep the most likely tokens until their chances add up to p (e.g. 90%); drop the long tail of unlikely ones.',
  },
  sampling: {
    plain: 'Picking the next piece',
    tech: 'Sampling / decoding',
    short: 'Choosing one token using the chances, like spinning a wheel where likelier tokens get bigger slices. That is why the same question can get different answers.',
  },
  greedy: {
    plain: 'Always the favourite',
    tech: 'Greedy decoding (temperature 0)',
    short: 'Skip the wheel and always take the single most likely token. Fully repeatable, but can sound dull or loop.',
  },
  autoregressive: {
    plain: 'One piece at a time, on repeat',
    tech: 'Autoregressive generation',
    short: 'The chosen token is added to the text and the whole thing is fed back in to pick the next one. A reply of 100 tokens means 100 laps.',
  },
  kvCache: {
    plain: 'Memory of earlier work',
    tech: 'KV cache',
    short: 'Keys and Values of earlier tokens never change, so they are saved and reused. Each new lap only computes the newest token.',
    real: 'Every production LLM server uses a KV cache; it is why replies stream quickly after the first token.',
  },
  prefill: {
    plain: 'Reading the prompt',
    tech: 'Prefill vs. decode',
    short: 'Prefill: the whole prompt is processed in one go (and the KV cache filled). Decode: then one new token per step.',
  },
  context: {
    plain: 'Short-term memory size',
    tech: 'Context window',
    short: 'The maximum number of tokens the model can look at at once. Anything beyond it is simply not visible.',
    real: 'Ours: 32 tokens. Modern models: 128,000 to over 1,000,000.',
  },
  stopToken: {
    plain: '“I’m done” signal',
    tech: 'End-of-sequence / stop token',
    short: 'A special token the model learns to produce when the answer is complete. Generation stops when it appears.',
  },
  inference: {
    plain: 'Using the model',
    tech: 'Inference',
    short: 'Running a trained model to get answers. The numbers are frozen; nothing is learned.',
  },
  training: {
    plain: 'Learning from examples',
    tech: 'Training',
    short: 'Show the model text, let it guess each next token, measure how wrong it was, and nudge every parameter to be a little less wrong. Repeat many times.',
  },
  loss: {
    plain: 'Wrongness score',
    tech: 'Loss (cross-entropy)',
    short: 'How surprised the model was by the real next token. 0 = it was certain and right. Training tries to push this down.',
  },
  gradient: {
    plain: 'Which way to turn each dial',
    tech: 'Gradient',
    short: 'For every parameter: “if you nudge this number up, does the loss go up or down, and how much?”',
  },
  backprop: {
    plain: 'Blame passing',
    tech: 'Backpropagation',
    short: 'The method that computes every gradient at once by passing “blame” backwards from the loss through each step of the model.',
  },
  gradientDescent: {
    plain: 'Walking downhill',
    tech: 'Gradient descent',
    short: 'Repeatedly nudge each parameter a small step in the direction that lowers the loss.',
    analogy: 'Finding the bottom of a valley in fog by always stepping downhill.',
  },
  optimizer: {
    plain: 'Smart nudger',
    tech: 'Optimizer (AdamW)',
    short: 'The rule that decides how big each nudge is. AdamW keeps a running average of past gradients so steps are smooth and well-sized.',
    real: 'AdamW is the standard optimizer for training LLMs.',
  },
  learningRate: {
    plain: 'Step size',
    tech: 'Learning rate (+ schedule)',
    short: 'How big each nudge is. Real training warms up from small steps, then slowly lowers the step size (a “cosine schedule”).',
  },
  batch: {
    plain: 'Practice set',
    tech: 'Batch / training step',
    short: 'A handful of text snippets graded together; one update of all parameters is one “step”.',
  },
  pretraining: {
    plain: 'Reading everything',
    tech: 'Pre-training',
    short: 'Stage 1: predict the next token on a huge pile of ordinary text. The model learns language and facts, but not how to be an assistant.',
    real: 'Frontier models pre-train on trillions of tokens over weeks on thousands of GPUs.',
  },
  baseModel: {
    plain: 'Raw text-continuer',
    tech: 'Base (pre-trained) model',
    short: 'The model after stage 1. It continues any text in the style of its training data, but does not answer questions on purpose.',
  },
  sft: {
    plain: 'Learning to be an assistant',
    tech: 'Instruction tuning / SFT (supervised fine-tuning)',
    short: 'Stage 2: keep training the base model on example conversations so it learns the chat format and to reply helpfully.',
  },
  lossMask: {
    plain: 'Only grade the answer',
    tech: 'Loss masking',
    short: 'During chat training, only the assistant’s reply is graded; the user’s question is context, not something to imitate.',
  },
  chatTemplate: {
    plain: 'Script format',
    tech: 'Chat template',
    short: 'A chat is flattened into one long text with special tokens marking who speaks. The model just continues that text, and the app stops when it says “<end>”.',
  },
  systemPrompt: {
    plain: 'Behind-the-scenes instructions',
    tech: 'System prompt',
    short: 'Text placed at the very start of the conversation by the app maker to steer style and rules. The model sees it as part of the text.',
  },
  preference: {
    plain: 'Learning what people prefer',
    tech: 'Preference tuning (RLHF / DPO)',
    short: 'Stage 3: show two answers, a person picks the better one, and the model is nudged to make the chosen kind more likely and the rejected kind less likely.',
    real: 'RLHF (Reinforcement Learning from Human Feedback) and DPO (Direct Preference Optimization) are both used for frontier chat models.',
  },
  referenceModel: {
    plain: 'Frozen “before” copy',
    tech: 'Reference model',
    short: 'A copy of the model before preference tuning. Changes are measured against it so the model shifts gently instead of forgetting everything.',
  },
  hallucination: {
    plain: 'Confident nonsense',
    tech: 'Hallucination',
    short: 'The model always produces likely-sounding tokens, even when it has no real knowledge. Likely-sounding is not the same as true.',
  },
  probability: {
    plain: 'Chance',
    tech: 'Probability',
    short: 'A number from 0% (never) to 100% (certain).',
  },
} satisfies Record<string, Term>

export type TermId = keyof typeof GLOSSARY
