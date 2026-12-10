// English dictionary: the source of truth for every user-facing string.
//
// Conventions (mirror them in fr.tsx, es.tsx, de.tsx):
// - Plain text is a string.
// - Rich text (with <Term>, <b>, <em>, <code>, several paragraphs or dynamic values)
//   is a FUNCTION returning JSX. Never a top-level JSX constant: this file and
//   components/Term.tsx import each other, so JSX must only be built at render time.
// - Model data stays English everywhere (prompts, tokens, story words, system prompts),
//   because the tiny model only knows English. `tech` names in the glossary and on the
//   board squares also stay English.
import { MathLink, Term } from '../components/Term'
import type { Term as GlossaryEntry, TermId } from '../glossary'
import type { MathCtx } from '../mathFns'

const glossary: Record<TermId, GlossaryEntry> = {
  llm: {
    plain: 'Text-predicting program',
    tech: 'LLM (Large Language Model)',
    short: 'A program that has learned, from huge amounts of text, to guess which piece of text comes next. Repeating that guess is how it writes.',
    analogy: 'Your phone keyboard’s next-word suggestions, scaled up enormously.',
    real: 'GPT, Claude, Gemini and Llama are all LLMs. Open ones like Llama publish a much bigger version of the transformer recipe shown here; GPT, Claude and Gemini don’t disclose all their details.',
  },
  transformer: {
    plain: 'The model’s blueprint',
    tech: 'Transformer (decoder-only)',
    short: 'The design behind most well-known LLMs: tokens become numbers, pass through a stack of blocks with the same design (attention + feed-forward), and come out as next-token scores.',
    real: 'Introduced in 2017 in the paper “Attention Is All You Need”. “Decoder-only” means each token can only look at earlier tokens. Training and prompt reading still process many tokens in parallel; writing adds one token at a time.',
  },
  token: {
    plain: 'Text piece',
    tech: 'Token',
    short: 'The unit an LLM reads and writes. Often a whole word, sometimes part of a word or a punctuation mark.',
    analogy: 'Like LEGO bricks of text: common words are one brick, rare words are built from several.',
    real: 'With OpenAI’s tokenizers, one token is roughly ¾ of an English word on average. Other languages and tokenizers differ.',
  },
  tokenizer: {
    plain: 'Text splitter',
    tech: 'Tokenizer',
    short: 'The step that cuts your text into tokens and swaps each one for its ID number. The model only receives these ID numbers, not letters. An ID is just a label, not a meaning.',
  },
  bpe: {
    plain: 'Glue-the-common-pairs method',
    tech: 'BPE (Byte-Pair Encoding)',
    short: 'How the tokenizer learns its pieces: start from single characters and repeatedly glue together the pair that appears most often in the training text.',
    real: 'GPT models and Llama 3 use byte-level BPE, which starts from bytes so any text (emoji, code, Chinese) can be encoded. Others, like Gemma, use SentencePiece. Ours is BPE too, but starts from letters instead of bytes, so it simply drops characters it doesn’t know.',
  },
  vocabulary: {
    plain: 'Dictionary of pieces',
    tech: 'Vocabulary',
    short: 'The fixed list of every token the model knows. Each one has an ID number.',
    real: 'Ours has 136 tokens. GPT-2 (2019): 50,257. Qwen3 (2025): 151,669. DeepSeek-V4 (2026): 129,280.',
  },
  specialToken: {
    plain: 'Stage directions',
    tech: 'Special tokens',
    short: 'Reserved tokens that are not words, like “a new speaker starts here” or “stop”. They give text a structure the model can learn.',
    real: 'Real examples: <|im_start|> (Qwen), <start_of_turn> (Gemma), <|eot_id|> (Llama 3). Ours are <sys>, <user>, <bot> and <end>.',
  },
  embedding: {
    plain: 'Meaning numbers',
    tech: 'Embedding',
    short: 'A list of learned numbers stored for every token. Tokens used in similar ways tend to end up with similar numbers, so “cat” often lands near “dog”. Later layers mix in context, so the same word can carry different numbers in different sentences.',
    analogy: 'Like coordinates on a map of how words are used: nearby often means similar. Only an analogy: there are many more than 2 directions.',
    real: 'Ours uses 16 numbers per token; DeepSeek-V4-Pro (2026) uses 7,168.',
  },
  vector: {
    plain: 'List of numbers',
    tech: 'Vector',
    short: 'Just an ordered list of numbers. Every token travels through the model as one of these lists.',
  },
  parameter: {
    plain: 'Learned numbers (dials)',
    tech: 'Parameters / weights',
    short: 'The numbers inside the model that training adjusts. Everything the model learned in training is stored in them. To run, it also needs its code and tokenizer, and a prompt can add new information without changing them.',
    analogy: 'Thousands of tiny dials. Training turns each dial a little at a time until the guesses get good.',
    real: 'Ours has 9,552. GPT-3 (2020) had 175 billion. DeepSeek-V4-Pro (2026), one of the largest open models, has 1.6 trillion, of which 49 billion are used for each token. Most frontier labs don’t publish their sizes.',
  },
  position: {
    plain: 'Word-order signal',
    tech: 'Positional encoding (RoPE)',
    short: 'Attention on its own cannot tell “dog bites man” from “man bites dog”, so models add a position signal. RoPE, the method used here, rotates each token’s query and key numbers by an angle based on its position. Other models use other methods.',
    analogy: 'Like the hands of a clock: each position turns the hand a bit more.',
    real: 'RoPE (Rotary Position Embedding) is used by Llama, Gemma, Mistral, Qwen and many others.',
  },
  attention: {
    plain: 'Looking back at earlier words',
    tech: 'Self-attention',
    short: 'Each token weighs itself and the earlier tokens by how relevant they look, and mixes in their information. This is how “ate the …” can take into account that it was the bird that was eating.',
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
    real: 'Ours: 2 heads per layer. DeepSeek-V4-Pro (2026): 128 heads per layer. Many newer models let several heads share keys and values to save memory (grouped-query attention).',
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
    short: 'After looking around, each token goes through a small network of “neurons” on its own. Research suggests a lot of learned knowledge is stored here.',
    real: 'SwiGLU (a gated version) is used by Llama, Mistral, Qwen3 and DeepSeek-V4; Gemma uses its close cousin GeGLU. In large dense models this part typically holds about two thirds of each layer’s parameters.',
  },
  moe: {
    plain: 'Team of specialists',
    tech: 'Mixture of Experts (MoE)',
    short: 'Instead of one big thinking step, each layer keeps several “expert” sub-networks and a router that sends each token through only a few of them. Attention and other shared parts still run for every token.',
    analogy: 'A hospital with many departments: each patient only visits a couple of them. Unlike real doctors, the experts don’t usually have neat, human-readable specialities.',
    real: 'Used by models such as Mixtral, Qwen3 (235B total, 22B used per token) and DeepSeek-V4-Pro (1.6 trillion total, 49 billion used per token), so they can hold many parameters while doing less work per token.',
  },
  neuron: {
    plain: 'Feature detector',
    tech: 'Neuron / activation',
    short: 'One number in the feed-forward layer. It becomes large when the input matches something it has learned to respond to. In practice, many neurons respond to a mix of patterns.',
  },
  layer: {
    plain: 'Floor of the building',
    tech: 'Layer / transformer block',
    short: 'One attention step followed by one feed-forward step. Models stack many layers with the same design, but each has its own dials and refines the result of the previous one.',
    real: 'Ours: 2 layers. GPT-3 (2020): 96. Qwen3-235B (2025): 94. DeepSeek-V4-Pro (2026): 61.',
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
    plain: 'Randomness knob',
    tech: 'Temperature',
    short: 'Divides the scores before softmax. Low = sharper chances, so the top choice wins more often (predictable). High = flatter chances, so unlikely pieces get picked more often (more varied, more odd picks). It doesn’t make answers more or less true.',
  },
  topK: {
    plain: 'Shortlist size',
    tech: 'Top-k sampling',
    short: 'Only the k most likely tokens are allowed; the rest get 0% and the survivors are rescaled to add up to 100%.',
  },
  topP: {
    plain: 'Shortlist by total chance',
    tech: 'Top-p (nucleus) sampling',
    short: 'Keep the most likely tokens until their chances add up to p (e.g. 90%), drop the long tail of unlikely ones, and rescale the rest to 100%.',
  },
  sampling: {
    plain: 'Picking the next piece',
    tech: 'Sampling / decoding',
    short: 'Decoding is choosing the next token from the chances. Sampling does it like spinning a wheel where likelier tokens get bigger slices, which is why the same question can get different answers. Greedy decoding is another way.',
  },
  greedy: {
    plain: 'Always the favourite',
    tech: 'Greedy decoding (temperature 0)',
    short: 'Skip the wheel and always take the single most likely token. Repeatable for the same scores (as in this app), but can sound dull or loop. Large servers can still vary slightly because of tiny numerical differences.',
  },
  autoregressive: {
    plain: 'One piece at a time, on repeat',
    tech: 'Autoregressive generation',
    short: 'The chosen token is added to the text and fed back in to pick the next one. A reply of 100 tokens means 100 laps.',
  },
  kvCache: {
    plain: 'Memory of earlier work',
    tech: 'KV cache',
    short: 'While the earlier text and the weights stay the same, the keys and values of earlier tokens don’t change, so they are saved and reused. Each new lap computes only the newest token, which still looks back at the saved ones.',
    real: 'Widely used by LLM serving systems: it avoids recomputing the whole text at every step.',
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
    real: 'Ours: 32 tokens. Qwen3 (2025): 128,000. DeepSeek-V4 (2026): about 1,000,000.',
  },
  stopToken: {
    plain: '“I’m done” signal',
    tech: 'End-of-sequence / stop token',
    short: 'A special token the model learns to produce when the answer is complete. The app stops when it appears, or earlier if it hits a length limit.',
  },
  inference: {
    plain: 'Using the model',
    tech: 'Inference',
    short: 'Running a trained model to get answers. The numbers are frozen; nothing is learned.',
  },
  training: {
    plain: 'Learning from examples',
    tech: 'Training',
    short: 'Show the model text, let it guess each next token, measure how wrong it was, and nudge the parameters to be a little less wrong. Repeat many times.',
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
    short: 'The rule that turns gradients into nudges. AdamW keeps running averages of each dial’s past gradients and of their squares, so every dial gets its own smooth step size, and it gently shrinks large weights (weight decay).',
    real: 'AdamW is the most widely used optimizer for training LLMs.',
  },
  learningRate: {
    plain: 'Step size',
    tech: 'Learning rate (+ schedule)',
    short: 'How big each nudge is. Many training runs “warm up” by raising it over the first steps, then lower it gradually, often along a cosine curve.',
  },
  batch: {
    plain: 'Practice set',
    tech: 'Batch / training step',
    short: 'A batch is a handful of text snippets graded together. One training step = one update of the dials using one batch.',
  },
  pretraining: {
    plain: 'Reading everything',
    tech: 'Pre-training',
    short: 'Usually the first stage: predict the next token on a huge pile of ordinary text. The model picks up language patterns and many facts (not always correctly), but not how to behave as an assistant.',
    real: 'For example, DeepSeek-V4-Pro (2026) was pre-trained on 33 trillion tokens.',
  },
  baseModel: {
    plain: 'Raw text-continuer',
    tech: 'Base (pre-trained) model',
    short: 'The model after pre-training. It continues text in the style of its training data, but was not specifically trained to answer questions.',
  },
  sft: {
    plain: 'Learning to be an assistant',
    tech: 'Instruction tuning / SFT (supervised fine-tuning)',
    short: 'Usually the next stage: keep training the base model on example conversations so it learns the chat format and to reply helpfully.',
  },
  lossMask: {
    plain: 'Only grade the answer',
    tech: 'Loss masking',
    short: 'In many chat-training recipes, including this app’s, only the assistant’s reply is graded; the user’s question is context, not something to imitate.',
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
    short: 'Often the next stage: show two answers, a person (or sometimes an AI judge) picks the better one, and the model is nudged to make the chosen kind more likely and the rejected kind less likely.',
    real: 'Classic RLHF (Reinforcement Learning from Human Feedback) first trains a reward model, then uses reinforcement learning; InstructGPT used it. DPO (Direct Preference Optimization) learns straight from the pairs without that extra loop; Llama 3 used it.',
  },
  referenceModel: {
    plain: 'Frozen “before” copy',
    tech: 'Reference model',
    short: 'A copy of the model before preference tuning. Changes are measured against it, which discourages the model from drifting too far (it doesn’t guarantee small changes).',
  },
  hallucination: {
    plain: 'Confident nonsense',
    tech: 'Hallucination',
    short: 'The model is trained to produce likely continuations, not to check facts, so it can state unsupported things fluently. Models can learn to say “I don’t know”, but not reliably. Likely-sounding is not the same as true.',
  },
  quantization: {
    plain: 'Rounding the dials to save memory',
    tech: 'Quantization (FP32 → INT8 / INT4)',
    short: 'Storing parameters with fewer bits (less precision). Compared with 32-bit, 8-bit weights are about 4× smaller and 4-bit about 8× (plus a little extra for scale factors), so a big model fits on smaller hardware. How much quality is lost depends on the model and the method.',
    analogy: 'Saving a photo as a compressed JPEG instead of a huge raw file: often hard to tell apart, much smaller file, but squeeze too hard and it gets blocky.',
    real: '8-bit and 4-bit versions of many open models run on laptops and desktop GPUs. Going down to 2-bit often hurts quality noticeably without special techniques.',
  },
  rag: {
    plain: 'Look it up, then answer',
    tech: 'RAG (Retrieval-Augmented Generation)',
    short: 'Search an external pile of notes (by keywords, by embedding similarity, or both), paste the best matches into the prompt, and let the model answer using that fresh context.',
    analogy: 'An open-book exam: instead of memorizing every document, you look up the right page and read it before answering.',
    real: 'Widely used in enterprise search, support bots and coding assistants so models can use private or up-to-date facts without retraining. It can still go wrong if the search finds the wrong note or the model ignores it.',
  },
  toolCalling: {
    plain: 'Letting the model use apps',
    tech: 'Tool calling / AI agents',
    short: 'The model outputs a structured request (a tool name plus arguments, often as JSON). The app, or the provider’s servers, runs that tool and sends the result back, and the model continues.',
    analogy: 'A smart colleague who can’t touch the keyboard, so they write “please run 17 × 24”, you paste “408”, and they finish the email.',
    real: 'Coding and web-browsing agents run this loop—think, call a tool, read the result, repeat—until the task is done or a limit stops them.',
  },
  probability: {
    plain: 'Chance',
    tech: 'Probability',
    short: 'A number from 0% (never) to 100% (certain).',
  },
}

export const en = {
  common: {
    englishOnly: 'The tiny model only knows English pet sentences, so prompts stay in English.',
    /** Short model names (buttons, reply headers). */
    models: { base: 'Base model', chat: 'Chat model', yours: 'Your model' },
    /** Same names as used inside a sentence (“What the base model receives”). */
    modelsInSentence: { base: 'the base model', chat: 'the chat model', yours: 'your model' },
    floor: (n: number) => `Floor ${n}`,
    thinkOfIt: 'Think of it as:',
    inRealLLMs: 'In real LLMs:',
  },

  app: {
    skip: 'Skip to content',
    brandAria: 'Learn AI, home',
    brandName: 'Learn AI',
    chaptersAria: 'Chapters',
    chapters: {
      basics: { label: 'Basics', hint: 'start here' },
      play: { label: 'The board', hint: 'one lap per token' },
      chat: { label: 'Chat models', hint: 'like ChatGPT, Claude' },
      train: { label: 'Training lab', hint: 'teach it yourself' },
      inside: { label: 'Inside the box', hint: 'every dial' },
      math: { label: 'Math playground', hint: 'the functions, hands-on' },
      glossary: { label: 'Glossary', hint: 'all the words' },
    },
    /** `chapter` is the chapter label above. */
    docTitle: (chapter: string) => `${chapter} · Learn AI`,
    langAria: 'Language',
    /** `params` is the formatted parameter count, e.g. “9,552”. */
    footPitch: (params: string) => <>A real {params}-parameter language model, running in your browser. Built like open models such as Llama, just tiny: DeepSeek-V4-Pro, one of the largest open models of 2026, has about 170 million times more parameters.</>,
    footCode: 'What’s live, what isn’t, and our sources',
    footChapters: 'Chapters',
    footProject: 'Project',
    footIssue: 'Report a mistake',
    footLicense: 'MIT license',
    footBuild: 'Build',
    fix: {
      label: 'Suggest a fix',
      title: 'Spotted a mistake? Edit this page’s text on GitHub: it opens in your own copy of the project (a fork), and you can propose the change as a pull request.',
    },
    footMeta: () => (
      <>
        Made by{' '}
        <a href="https://wassim.dev" target="_blank" rel="noopener noreferrer">
          Wassim Chegham
        </a>
      </>
    ),
    sourceCode: 'Source code on GitHub',
  },

  basics: {
    heroTitle: () => (
      <>
        LLMs explained <span className="hl-word">visually</span>.
      </>
    ),
    heroLede: () => (
      <>
        ChatGPT, Claude, Gemini and Copilot are apps built on <Term id="llm">text-predicting programs</Term>. Strip away
        the chat window and one core skill remains: given some text, guess what comes next.
        <span className="lede-cta">
          Try it. <a href="/code">This is a real model, running in your browser</a>.
        </span>
      </>
    ),
    dialsTitle: 'A tiny language model: three dials',
    dialsIntro: () => (
      <>
        Before the big machine, let’s build a very simple one. It has exactly three{' '}
        <Term id="parameter">learned numbers (dials)</Term>, one score for each word that might follow “the cat”.
        Learning means turning the dials until the model’s guesses match the examples it was shown.
      </>
    ),
    scaleTitle: 'From 3 dials to billions',
    scaleIntro: () => (
      <>
        The three-dial model has one fatal flaw: it can only ever answer “what comes after <em>the cat</em>?”. A real
        LLM must handle <em>any</em> text. So instead of storing one score per word, it <b>computes</b> the scores from
        the text, with a chain of steps called a <Term id="transformer">transformer</Term>. Those steps are full of dials
        too: lots of them.
      </>
    ),
    rulesTitle: 'Five rules of the game',
    rulesIntro:
      'These five ideas describe this app’s model, and the core of how text LLMs like GPT, Claude or Gemini write. Big systems add much more around them.',
    rules: [
      {
        title: 'Text becomes numbers',
        body: () => (
          <>
            The text is cut into <Term id="token">text pieces</Term>, and every piece is swapped for a list of{' '}
            <Term id="embedding">meaning numbers</Term>. The model only receives numbers, never letters.
          </>
        ),
      },
      {
        title: 'The model is one big calculation full of dials',
        body: () => (
          <>
            Multiply, add, compare, repeat: <Term id="layer">floors</Term> of <Term id="attention">looking back</Term>{' '}
            and <Term id="ffn">thinking</Term>, every step using learned dials. Its behaviour comes from those dials, not
            from hand-written rules or a database of facts.
          </>
        ),
      },
      {
        title: 'Out comes a chance for every possible next piece',
        body: () => (
          <>
            Not one answer: a <Term id="probability">chance</Term> for every piece in its{' '}
            <Term id="vocabulary">dictionary</Term>. Then one piece is <Term id="sampling">picked</Term>.
          </>
        ),
      },
      {
        title: 'Writing is guessing on repeat',
        body: () => (
          <>
            The picked piece is added to the text and the whole game runs again,{' '}
            <Term id="autoregressive">one piece at a time</Term>, until a <Term id="stopToken">“done” signal</Term> or a
            length limit.
          </>
        ),
      },
      {
        title: 'Learning is nudging dials, over and over',
        body: () => (
          <>
            <Term id="training">Training</Term> shows the model real text, measures how <Term id="loss">wrong</Term>{' '}
            each guess was, and nudges the dials to be a little less wrong. Using the model afterwards (
            <Term id="inference">inference</Term>) doesn’t change the dials.
          </>
        ),
      },
    ],
    nextPlay: 'Watch a real one play, step by step',
    nextChat: 'Or jump to how chat assistants work',
    acLabel: 'Type anything. It only ever read short sentences about pets, so it knows pet words best.',
    acGuesses: 'Its guesses for the next piece:',
    acHint: () => (
      <>
        Click a guess to accept it and look at the new guesses. That loop, guess and append, is how text LLMs write. The{' '}
        <b>·</b> means “starts a new word”.
      </>
    ),
    dialsExamples: () => (
      <>
        The <Term id="training" tech={false}>training</Term> examples: 7 sentences
      </>
    ),
    /** Keep the model words “sat”, “ate”, “ran” in English. */
    dialsPerfect: 'The best this model can do: give “sat” a 4-in-7 chance, “ate” 2 in 7 and “ran” 1 in 7, the same shares as in the examples.',
    dialsMachine: () => (
      <>
        The model: 3 dials → <Term id="softmax">scores → percentages</Term>
      </>
    ),
    /** `word` is the English model word (sat / ate / ran). */
    dialAria: (word: string) => `dial for “${word}”`,
    justRight: 'just right',
    turnDown: 'turn down',
    turnUp: 'turn up',
    dragHint: 'Drag a knob up or down (or focus it and use the arrow keys).',
    /** `p` is a formatted percentage. */
    target: (p: string) => `target ${p}`,
    lossLabel: 'Wrongness score',
    /** `value` is the formatted lowest loss. */
    lowest: (value: string) => `lowest possible: ${value}`,
    trainHint: () => (
      <>
        Turn the dials yourself, or let <Term id="gradientDescent">walking downhill</Term> do it: each nudge reads the{' '}
        <Term id="gradient">which-way hint</Term> under every dial and turns it a little that way.
      </>
    ),
    oneNudge: 'One nudge',
    train60: 'Train (60 nudges)',
    scramble: 'Scramble',
    reset: 'Reset',
    chartY: 'wrongness over nudges',
    chartX: 'nudges →',
    dialsOutro:
      'That is the whole idea of training. Training a real LLM follows the same principle, with billions of dials and trillions of example pieces.',
    scaleLabel: 'Number of dials (parameters). Each grid line is 10× more than the one before.',
    scaleThree: 'Three-dial model',
    scaleOurs: 'Our tiny LLM',
    scaleOutro: () => (
      <>
        GPT-4 and later, Claude and Gemini don’t publish their sizes, so any figure you see for them is an outside
        estimate. Open models give a sense of scale: DeepSeek-V4-Pro (2026) has 1.6 trillion dials, of which 49 billion are used for each piece. The core idea is the one
        you can play with here:{' '}
        <Term id="token" tech={false}>
          pieces
        </Term>{' '}
        → <Term id="embedding" tech={false}>meaning numbers</Term> → <Term id="layer" tech={false}>floors</Term> →{' '}
        <Term id="logits" tech={false}>scores</Term> → <Term id="sampling" tech={false}>pick</Term>.
      </>
    ),
  },

  play: {
    /** Plain names of the 10 board squares (the English `tech` sub-labels stay in code). */
    stageNames: {
      prompt: 'Your text',
      tokens: 'Cut into pieces',
      embed: 'Pieces → numbers',
      attention: 'Look back',
      ffn: 'Think',
      layers: 'Repeat floors',
      logits: 'Score every piece',
      softmax: 'Scores → chances',
      sample: 'Spin & pick',
      append: 'Add it, go again',
    },
    title: 'One lap per token',
    /** `params` is the formatted parameter count. */
    sub: (params: string) => (
      <>
        Each lap around this board writes one new <Term id="token">text piece</Term>, computed live by a real {params}-
        <Term id="parameter" tech={false}>
          dial
        </Term>{' '}
        <Term id="llm">language model</Term> in your browser.
      </>
    ),
    modelAria: 'Which model plays',
    promptLabel: () => (
      <>
        Your text (<Term id="llm" tech={false}>prompt</Term>)
      </>
    ),
    start: 'Start',
    tryLabel: 'Try',
    back: 'Back',
    prevAria: 'Previous square',
    nextLap: 'Next lap',
    nextSquare: 'Next square',
    playLap: 'Play lap',
    playLapTitle: 'Walk the pawn round this lap',
    writeAll: 'Write it all',
    writeAllTitle: 'Keep lapping until the text is finished',
    pause: 'Pause',
    restart: 'Restart from the prompt',
    textSoFar: 'Text so far',
    pickedNotAdded: 'picked, not added yet',
    /** `n` tokens currently visible out of `max` (the context size). */
    inView: (n: number, max: number) => `${n}/${max} tokens in view`,
    startBadge: 'start',
    nextLapArrow: 'next lap',
    moreBelow: 'More below',
    lap: 'Lap',
    lapReading: 'reading your text',
    /** `count` (≥ 1) pieces generated so far. */
    piecesWritten: (count: number) => `${count} piece${count === 1 ? '' : 's'} written`,
  },

  stages: {
    inReal: 'In large LLMs:',
    /** `n` is the square number (1–10), `name` its plain name. */
    squareAria: (n: number, name: string) => `Square ${n}: ${name}`,
    /** `lap` is the current lap number (≥ 2). */
    decodeNote: (lap: number) => (
      <>
        Lap {lap}: only the <b>newest</b> piece gets fresh work. Earlier pieces’ keys and values were already worked out
        in previous laps and are reused from the <Term id="kvCache">memory of earlier work</Term>. Faded rows are reused.
      </>
    ),
    prompt: {
      title: 'Your text goes in',
      real: 'the core step is the same: the model receives tokens and returns scores for the next one. Some models also take images or audio, and the app around them adds much more.',
      body: () => (
        <>
          <p>
            A language model only ever does <b>one</b> thing: look at some text and guess which piece comes next.
          </p>
          <p>
            To write a whole reply it plays this board once per piece, adding each guess to the text and starting over.
            That loop is called <Term id="autoregressive">one piece at a time, on repeat</Term>.
          </p>
        </>
      ),
      /** `model` is from common.modelsInSentence, `lap` the lap number. */
      receives: (model: string, lap: number) => `What ${model} receives · lap ${lap}`,
      chatNote: () => (
        <>
          This is a chat: the app flattened it into one text using a <Term id="chatTemplate">script format</Term>. The
          dark tiles are <Term id="specialToken">stage directions</Term>. The model simply continues the text after{' '}
          <code>&lt;bot&gt;</code>.
        </>
      ),
      loop: ['text', 'guess next piece', 'add it', 'repeat'],
      /** `chars` lists the characters that were removed. */
      dropped: (chars: string) => (
        <>
          Removed characters this tiny tokenizer cannot read: <b>{chars}</b>. Byte-level tokenizers (like GPT’s) can
          encode any text.
        </>
      ),
    },
    tokens: {
      title: 'Cut the text into pieces',
      real: 'subword tokenizers (often BPE-style) with far bigger dictionaries (GPT-2: 50,257 pieces; DeepSeek-V4: 129,280). Byte-level ones can encode any language, emoji or code.',
      body: () => (
        <>
          <p>
            The model cannot read letters. A <Term id="tokenizer">text splitter</Term> cuts the text into{' '}
            <Term id="token">pieces</Term> and replaces each one with its ID number in the{' '}
            <Term id="vocabulary">dictionary of pieces</Term>. The ID is just a label.
          </p>
          <p>
            The dictionary was built with <Term id="bpe">glue-the-common-pairs</Term>: start from single letters, glue the
            most frequent pair, repeat. Common words end up as one piece; rare words get spelled out.
          </p>
        </>
      ),
      label: 'Pieces and their ID numbers · click one to see how it was glued together',
      /** `word` is the (English) word being rebuilt. */
      built: (word: string) => `How “${word}” is built, merge by merge`,
      /** `a` + `b` are the glued pieces, `count` how often the pair was seen. */
      glued: (a: string, b: string, count: number) => `glued “${a}”+“${b}” (seen ${count}× in training text)`,
      /** Keep “hamster” in English: it is a word to type into the model. */
      hint: () => (
        <>
          The <b>·</b> marks “a new word starts here” (the space is part of the piece). Try a word the model never saw,
          like “hamster”, in the prompt box: it gets split into smaller pieces.
        </>
      ),
      /** `n` is the vocabulary size. */
      shelf: (n: number) => (
        <>
          The whole dictionary: <b className="num">{n}</b> pieces (highlighted = in your text)
        </>
      ),
    },
    embed: {
      title: 'Swap each piece for its meaning numbers',
      /** `d` is the number of meaning numbers per piece in our model. */
      real: (d: number) => `the same lookup, but with thousands of numbers per piece (DeepSeek-V4-Pro: 7,168). Ours uses ${d}.`,
      body: (d: number) => (
        <>
          <p>
            Every piece in the dictionary owns a row of {d} learned numbers, its{' '}
            <Term id="embedding">meaning numbers</Term>. The model simply looks up the row for each piece.
          </p>
          <p>
            Nobody wrote these numbers by hand. Training nudged them, and pieces used the same way tend to end up with
            similar rows. That is why animals mostly land near each other on the map (squashing {d} numbers into 2 for
            drawing distorts some distances).
          </p>
        </>
      ),
      label: (d: number) => (
        <>
          Each piece becomes a <Term id="vector">list of {d} numbers</Term> · magenta = positive, teal = negative
        </>
      ),
      mapLabel: (d: number) => `The meaning map: every story word, squashed from ${d} numbers down to 2 for drawing`,
      mapAria: '2D map of word embeddings',
    },
    attention: {
      title: 'Look back at the important pieces',
      real: 'the same steps, with many more parallel lookers and floors (DeepSeek-V4-Pro: 128 lookers on each of 61 floors). Many newer models let lookers share keys and values to save memory.',
      body: () => (
        <>
          <p>
            Each piece asks: “which pieces so far matter for me?” It sends out a{' '}
            <Term id="qkv">question (query)</Term>, compares it with the label (key) of every earlier piece and its own,
            and mixes in the content (value) of the best matches.
          </p>
          <ol className="substeps">
            <li>
              <Term id="norm">Level the numbers</Term> first.
            </li>
            <li>
              <Term id="position">Add word order</Term> by rotating query and key.
            </li>
            <li>
              Score each pair, <Term id="causalMask">never peeking ahead</Term>.
            </li>
            <li>
              <Term id="softmax">Turn scores into shares</Term> that add up to 100%.
            </li>
            <li>
              Mix the contents and <Term id="residual">add them to the running notes</Term>.
            </li>
          </ol>
        </>
      ),
      layerAria: 'Layer',
      headAria: 'Head',
      looker: (n: number) => `Looker ${n}`,
      headsTerm: 'parallel lookers',
      /** `word` is the focused (English) token. */
      where: (word: string) => `Where “${word}” looks · click any piece to change who is looking`,
      arcsAria: 'attention arcs',
      futureTitle: 'future piece: hidden by the causal mask',
      /** “`from`” gives `p` (formatted %) of its attention to “`to`”. */
      insight: (from: string, p: string, to: string) => (
        <>
          “{from}” gives <b>{p}</b> of its attention to “{to}”.
        </>
      ),
      /** Appended after `insight`; keep the leading space. */
      noPeek: ' Pieces to the right are hidden: no peeking ahead.',
      fullTable: (floor: number, looker: number) =>
        `See the full table: every piece × every piece (floor ${floor}, looker ${looker})`,
      tableNote: () => (
        <>
          Rows = who is looking, columns = who is looked at, numbers = % of attention. Striped cells are the future,
          blocked by the <Term id="causalMask">no peeking ahead</Term> rule.
        </>
      ),
      rawScores: (word: string) => (
        <>
          See the raw match scores for “{word}” (<Term id="qkv" tech={false}>query · key</Term>)
        </>
      ),
      /** `p` is a formatted percentage. */
      afterSoftmax: (p: string) => `→ ${p} after softmax`,
    },
    ffn: {
      title: 'Think it over',
      real: 'in large dense models this step typically holds about two thirds of each floor’s dials. GPT-3 (2020) has 49,152 neurons per floor; ours has 32.',
      /** `hidden` is the number of neurons. */
      body: (hidden: number) => (
        <>
          <p>
            Now each piece is processed on its own by a small network of {hidden}{' '}
            <Term id="neuron">feature detectors</Term>. Each one responds to patterns it picked up in training, though
            single neurons are often hard to name.
          </p>
          <p>
            The lit-up neurons write their findings back onto the <Term id="residual">running notes</Term>. A{' '}
            <em>gate</em> decides how much of each neuron gets through (that is the “GLU” in <MathLink fn="silu">SwiGLU</MathLink>).
          </p>
        </>
      ),
      showingLast: (word: string) => `Showing the last piece, “${word}”, the one whose notes predict the next piece.`,
      neuronsLabel: (n: number) => `${n} neurons · size = how strongly each one fires`,
      /** `i` is the 1-based neuron number, `value` its formatted activation. */
      neuronTitle: (i: number, value: string) => `neuron ${i}: ${value}`,
      before: 'notes before',
      findings: '+ findings',
      after: '= notes after',
    },
    layers: {
      title: 'Repeat on every floor',
      real: 'GPT-3 (2020) stacks 96 floors; DeepSeek-V4-Pro (2026) has 61. Each floor has its own dials.',
      /** `layers` is the number of floors in our model. */
      body: (layers: number) => (
        <>
          <p>
            “Look back” + “think” together make one <Term id="layer">floor of the building</Term>. Models stack floors with
            the same design but their own dials; each one reads the notes left by the floor below and adds more. Ours has{' '}
            {layers}.
          </p>
          <p>
            Peek at the notes after each step: if we forced a guess right there, what would it be? Watch the guess sharpen
            as it climbs.
          </p>
        </>
      ),
      rowStart: 'Start: meaning numbers',
      rowAfterAttn: (floor: number) => `Floor ${floor} · after looking back`,
      rowAfterFfn: (floor: number) => `Floor ${floor} · after thinking`,
      label: (word: string) => (
        <>
          The <Term id="residual">running notes</Term> for “{word}”, floor by floor, with the guess they would give
        </>
      ),
      lensNote:
        'This peeking trick is called the “logit lens”; researchers use it to study what real models predict part-way through.',
    },
    logits: {
      title: 'Score every possible next piece',
      real: 'the same, but for every piece of a much bigger dictionary (DeepSeek-V4: 129,280), at every step.',
      /** `vocab` is the vocabulary size. */
      body: (vocab: number) => (
        <>
          <p>
            The final notes go through one last <Term id="norm">levelling</Term> and are compared with a learned row for
            each of the {vocab} pieces in the dictionary. Each comparison gives a <Term id="logits">raw score</Term>.
          </p>
          <p>Higher = “more likely to come next”. Scores can be negative; they are not percentages yet.</p>
        </>
      ),
      top: (vocab: number) => `Top 12 of ${vocab} raw scores`,
      /** `rest` pieces not shown; `lowest` is the lowest-scoring token, `score` its formatted score. */
      more: (rest: number, lowest: string, score: string) => (
        <>
          …plus {rest} more pieces with lower scores. The lowest is “{lowest}” at <span className="num">{score}</span>.
        </>
      ),
    },
    softmax: {
      title: 'Turn scores into chances',
      real: 'the same maths. Many apps and APIs let the temperature be adjusted; defaults vary.',
      body: () => (
        <>
          <p>
            <Term id="softmax">Scores → percentages</Term> makes every score positive and makes them add up to exactly
            100%. Bigger scores get a <em>much</em> bigger share.
          </p>
          <p>
            The <Term id="temperature">randomness knob</Term> divides the scores first. Slide it and watch the chances
            sharpen (low) or flatten (high).
          </p>
        </>
      ),
      /** `vocab` is the vocabulary size, `top10` the formatted share of the top 10. */
      total: (vocab: number, top10: string) => (
        <>
          All {vocab} chances add up to <b>100%</b>. Top-10 shown here hold <b className="num">{top10}</b>.
        </>
      ),
      knob: 'Randomness knob',
      low: '0 · always the favourite',
      high: '2 · wild',
      diagram: {
        aria: 'Softmax, step by step, on the model’s real scores',
        curveAria: 'The top five pieces placed on the curve of e to the power x',
        xAxis: '(score − top score) ÷ knob',
        yAxis: 'eˣ',
        offChart: 'further left',
        curveCaption: () => (
          <>
            Each piece sits on the curve <b>eˣ</b>, placed by how far its score is behind the favourite (after the
            knob’s division). The favourite always lands at 0, height 1. Small gaps become big differences in height:
            that is why bigger scores get a <em>much</em> bigger share. Hover or tap a piece to follow its numbers.
          </>
        ),
        tableAria: 'Softmax steps for the top five pieces',
        colPiece: 'Piece',
        colScore: 'Score',
        colScaled: '− top, ÷ knob',
        colExp: 'eˣ',
        colShare: 'Share',
        /** `n` is the number of pieces not shown. */
        others: (n: number) => `+ ${n} other pieces`,
        total: 'Total',
        worked: (v: {
          piece: string
          score: string
          top: string
          temp: string
          scaled: string
          exp: string
          total: string
          share: string
        }) => (
          <>
            “{v.piece}”: (<span className="num">{v.score}</span> − <span className="num">{v.top}</span>) ÷{' '}
            <span className="num">{v.temp}</span> = <span className="num">{v.scaled}</span>, then e
            <sup className="num">{v.scaled}</sup> = <span className="num">{v.exp}</span>, then{' '}
            <span className="num">{v.exp}</span> ÷ <span className="num">{v.total}</span> ={' '}
            <b className="num">{v.share}</b>. Subtracting the top score first only keeps the numbers small; the shares
            come out the same.
          </>
        ),
        /** `piece` is the favourite. */
        greedy: (piece: string) => (
          <>
            Knob at 0: there is nothing to divide by, so the model skips the maths and gives the favourite, “{piece}”,{' '}
            <b>100%</b>. Every other piece gets 0%.
          </>
        ),
      },
    },
    sample: {
      title: 'Spin the wheel, pick one piece',
      real: 'when sampling is on, the same kind of weighted pick is why asking twice can give two different answers.',
      body: () => (
        <>
          <p>
            Every piece gets a slice of the wheel as big as its chance. A random spin picks one: likely pieces win often,
            unlikely ones sometimes. This is <Term id="sampling">picking the next piece</Term>.
          </p>
          <p>
            Two shortlists cut off the long tail first: <Term id="topK">top-k</Term> keeps the k favourites,{' '}
            <Term id="topP">top-p</Term> keeps favourites until their chances add up to p; the survivors are rescaled to
            100%. Set the knob to 0 for <Term id="greedy">always the favourite</Term>.
          </p>
        </>
      ),
      wheelAria: 'sampling wheel',
      spin: 'Spin',
      spinAgain: 'Spin again',
      picked: 'Picked',
      /** `p` is a formatted percentage. */
      chance: (p: string) => `${p} chance`,
      spinPrompt: 'Spin the wheel (or press Next square) to pick.',
      topK: 'Shortlist size',
      topP: 'Shortlist by total chance',
      off: 'off',
      greedy: 'Knob at 0: the wheel has one slice. Same text in → same text out, every time.',
      /** `visible` pieces have a visible slice, `thin` more have tiny slivers. */
      slices: (visible: number, thin: number) =>
        `${visible} pieces have a visible slice; the other ${thin} get slivers too thin to see (but could still win).`,
    },
    append: {
      title: 'Add the piece and go again',
      real: 'a 500-word English answer is roughly 650–700 laps. The KV cache saves redoing earlier pieces at every lap.',
      /** `context` is the context-window size in pieces. */
      body: (context: number) => (
        <>
          <p>
            The picked piece is glued onto the text and the pawn goes back to square 2. Only the new piece needs fresh
            work: the <Term id="kvCache">memory of earlier work</Term> keeps every earlier piece’s key and value.
          </p>
          <p>
            The first lap read the whole prompt at once (<Term id="prefill">prefill</Term>); every later lap handles one
            piece (decode). The game ends when the model picks a <Term id="stopToken">“done” signal</Term> or hits a
            length limit. Once the <Term id="context">short-term memory</Term> ({context} pieces here) is full, this app
            drops the oldest pieces and rebuilds the cache.
          </p>
        </>
      ),
      added: 'Added to the text',
      endInsight: 'That is the “done” signal: the app stops and shows the reply.',
      nothing: 'Nothing picked yet: go back to square 9 and spin.',
      kvLabel: () => (
        <>
          The <Term id="kvCache">KV cache</Term> after this lap: one row per piece, saved keys (K) and values (V) for each
          floor
        </>
      ),
      kvK: (floor: number) => `floor ${floor} K`,
      kvV: (floor: number) => `floor ${floor} V`,
      startLap: (n: number) => `Start lap ${n}`,
    },
  },

  chat: {
    title: 'How chat assistants are made',
    lede: () => (
      <>
        ChatGPT, Claude, Gemini and Copilot are apps built around LLMs: much bigger next-piece guessers of the same basic
        kind you met on the board. Two key ingredients turn that guesser into an assistant: the conversation is{' '}
        <b>formatted as one long text</b>, and the model gets <b>extra training</b> to play the assistant’s part. Here
        is each ingredient, live.
      </>
    ),
    templateTitle: 'The chat is secretly one long text',
    templateIntro: () => (
      <>
        Bubbles are for humans. Before the model sees anything, the app glues the conversation into a single text using
        a <Term id="chatTemplate">script format</Term> with <Term id="specialToken">stage directions</Term>.
      </>
    ),
    versusTitle: 'Same brain, different upbringing',
    /** `chats` is the number of example conversations. */
    versusIntro: (chats: number) => (
      <>
        Both models share the same blueprint. The <Term id="baseModel">raw text-continuer</Term> only read stories. The
        chat model then studied {chats} example conversations (<Term id="sft">learning to be an assistant</Term>). Both
        get the exact text above. Change the question or the instructions and watch the replies change.
      </>
    ),
    stagesTitle: 'Three stages of training',
    stagesIntro:
      'A common recipe for chat assistants has these three stages. Details vary between labs, and many aren’t public.',
    prefTitle: 'Teach it your taste: preference tuning, live',
    prefIntro: () => (
      <>
        Stage 3 in action. The model shows two answers, you pick the one you prefer, and the model is nudged towards it
        with <Term id="preference">DPO</Term>, a method used to train open chat models such as Llama 3. Answer A is the
        model’s own reply; B is its reply about another animal, with the animal swapped in.
      </>
    ),
    extrasTitle: 'What big assistants add on top',
    extrasIntro:
      'The ideas above carry over to big systems, which add more on top. Many details aren’t public, so these are common, documented examples.',
    extras: {
      scale: {
        title: 'Far more of everything',
        /** `stories` is the number of training sentences in our toy dataset. */
        body: (stories: number) => (
          <>
            Trillions of training pieces (DeepSeek-V4-Pro: 33 trillion) instead of {stories} sentences, many more{' '}
            <Term id="layer">floors</Term>, and a <Term id="context">short-term memory</Term> of 128,000 pieces or more,
            enough for a long book.
          </>
        ),
      },
      moe: {
        title: 'Only waking up the experts needed',
        body: () => (
          <>
            Some models, such as Mixtral, Qwen3 and DeepSeek-V4, use a <Term id="moe">team of specialists</Term>: a
            router sends each piece through only a few expert sub-networks per floor, so only part of the dials work on
            any one piece. That saves computation per piece.
          </>
        ),
      },
      reasoning: {
        title: 'Thinking before answering',
        body: () => (
          <>
            “Reasoning” models are trained to work through a problem in extra pieces before answering. These are
            generated lap by lap like any other piece, giving the model more laps to work things out. Some apps show
            them, others hide or summarise them, and they aren’t a complete record of the model’s calculation.
          </>
        ),
      },
      tools: {
        title: 'Using tools',
        body: () => (
          <>
            To search the web or run code, the model outputs a structured request (a tool name plus arguments) instead
            of a normal reply. The app, or the provider’s servers, runs it and sends the result back, and the model
            continues from there.
          </>
        ),
      },
      media: {
        title: 'Pictures and sound',
        body: () => (
          <>
            Multimodal models turn images or audio into lists of numbers too, often with a separate encoder (for
            example, cutting an image into small patches), so the model can attend to them alongside the text. The exact
            method varies between models.
          </>
        ),
      },
      safety: {
        title: 'Safety measures',
        body: () => (
          <>
            Labs combine extra training such as <Term id="preference">preference tuning</Term>,{' '}
            <Term id="systemPrompt">behind-the-scenes instructions</Term>, separate safety filters and limits on what
            tools may do. These help models refuse harmful requests and admit uncertainty, but don’t make mistakes
            impossible, so <Term id="hallucination">confident nonsense</Term> can still happen.
          </>
        ),
      },
    },
    trainCta: 'Train a model yourself',
    sysLabel: () => (
      <>
        <Term id="systemPrompt">Behind-the-scenes instructions</Term>, written by the app maker
      </>
    ),
    sysAria: 'System prompt',
    yourQuestion: 'Your question',
    /** Labels of the question groups; the questions themselves stay English. */
    animals: { cat: 'cat', dog: 'dog', bird: 'bird', fish: 'fish' },
    whatYouSee: 'What you see',
    /** `system` is the English system prompt. */
    appInstructions: (system: string) => `App instructions: “${system}”`,
    typingAria: 'assistant is typing',
    modelSees: (n: number) => `What the model sees: ${n} pieces`,
    continueNote: () => (
      <>
        The model’s only job: continue this text. Whatever it writes after <code>&lt;bot&gt;</code> becomes the reply,
        and the app stops as soon as it writes <code>&lt;end&gt;</code>.
      </>
    ),
    replay: 'Replay',
    baseSub: 'pre-trained on stories only',
    chatSub: 'pre-trained, then fine-tuned on chats',
    answered: () => (
      <>
        Answered, then wrote <code>&lt;end&gt;</code>, so the app stopped.
      </>
    ),
    /** `n` is the number of pieces after which the reply was cut. */
    cutOff: (n: number) =>
      `It never learned the chat format, so it continues the text like a story and never says it is done. The app cut it off after ${n} pieces.`,
    stages: {
      preTerm: 'Reading everything',
      preBody: 'Guess the next piece of ordinary text, over and over. The model picks up words, grammar and many facts.',
      /** `n` is the number of sentences, `example` an English example sentence. */
      preOurs: (n: number, example: string) => (
        <>
          <b>Ours:</b> {n} pet sentences, like “{example}”
        </>
      ),
      preReal: () => (
        <>
          <b>Real:</b> for example, DeepSeek-V4-Pro (2026) read 33 trillion pieces of text.
        </>
      ),
      sftTerm: 'Learning to be an assistant',
      sftBody: () => (
        <>
          Same training, but on example conversations, and <Term id="lossMask">only the answer is graded</Term>{' '}
          (highlighted):
        </>
      ),
      /** `n` is the number of example conversations. */
      sftData: (n: number) => (
        <>
          <b>Ours:</b> {n} conversations. <b>Real:</b> usually far more, mixing examples written or checked by people
          with examples generated by other models.
        </>
      ),
      prefTerm: 'Learning what people prefer',
      prefBody: () => (
        <>
          People compare two answers and pick the better one. The model is nudged toward the winners, measured against a{' '}
          <Term id="referenceModel">frozen “before” copy</Term> that discourages drifting too far.
        </>
      ),
      prefData: () => (
        <>
          <b>Ours:</b> your clicks, just below. <b>Real:</b> many comparisons from people or AI judges, used with RLHF
          (a reward model plus reinforcement learning), DPO or similar methods.
        </>
      ),
    },
    pref: {
      question: 'Question',
      which: 'Which answer do you prefer? Try picking the “wrong” one to see how far people can steer a model.',
      /** `step` is the current nudge (0–16). */
      nudging: (step: number) => (
        <>
          Nudging: step <b className="num">{step}</b> of 16. Each step pushes your pick up and the other down, compared
          with the frozen copy.
        </>
      ),
      undo: 'Undo tuning',
      chanceLabel: 'Chance the model writes each exact answer, then stops',
      aBefore: 'A before',
      aNow: 'A now',
      bBefore: 'B before',
      bNow: 'B now',
      askNow: 'Ask it now and it answers:',
      realNote:
        'In real models, preference tuning uses many comparisons and mainly targets style, helpfulness and safety, though it can also change which facts a model states.',
    },
    hallucTitle: 'Why LLMs hallucinate, live',
    hallucIntro: () => (
      <>
        Ask the chat model about something it never saw in training. It was only trained to continue text plausibly, and
        none of its examples ever said “I don’t know”, so it answers anyway with a pet it does know:{' '}
        <Term id="hallucination">confident nonsense</Term>.
      </>
    ),
    halluc: {
      pickLabel: 'Ask about an animal it never trained on',
      inputAria: 'Unknown question',
      splitLabel: (n: number) => `How the tokenizer splits your question (${n} pieces · yellow = shattered into single letters)`,
      splitNote:
        'Here, words outside its pet stories are chopped into tiny pieces it never learned to connect. Big models also split rare words but can often still handle them.',
      replyLabel: 'What the real chat model answers anyway',
      probsLabel: 'Its real top-5 chances for the very first token of the reply',
      whyNote: () => (
        <>
          <MathLink fn="softmax">Softmax</MathLink> only makes the chances add up to 100%; it doesn’t stop a model from saying “I don’t know”. Bigger
          models can learn to say it, though not reliably. A high chance means “most likely given my training”, never
          “verified fact”.
        </>
      ),
    },
    ctxTitle: 'The context window: why long chats “forget”',
    ctxIntro: (max: number) => (
      <>
        A model can only look at its <Term id="context">short-term memory</Term> ({max} pieces here). Add turns to this
        conversation: once there are more than {max} pieces, this demo cuts the oldest ones off the left edge, and the
        model can no longer see them. Real apps may instead refuse, trim, summarise or search old messages, and even
        inside the window a model doesn’t always use every detail.
      </>
    ),
    ctxLab: {
      fewer: 'Fewer turns',
      addTurn: 'Add a turn',
      count: (total: number, max: number, dropped: number) =>
        `${total} / ${max} tokens${dropped > 0 ? ` · ${dropped} dropped` : ' · all in view'}`,
      droppedTitle: 'outside the context window: invisible to the model',
      overflowNote: (dropped: number) =>
        `The first ${dropped} pieces (crossed out) fell out of the 32-token window, including the system prompt and early turns.`,
      fitsNote: (max: number) => `Everything fits inside the ${max}-token window, so the model sees the full history.`,
      replyLabel: 'Model’s live reply (seeing only the visible tiles):',
    },
    ragTitle: 'External memory: search first, then answer',
    ragIntro: () => (
      <>
        You don’t need to retrain a model to give it new notes. <Term id="rag">RAG</Term> searches a pile of notes,
        pastes the best match into the prompt, and lets the model continue. This demo searches by averaging the{' '}
        <Term id="embedding">meaning numbers</Term> of each word and comparing their direction, so it mostly matches
        shared words; real systems use dedicated embedding models, keyword search, or both.
      </>
    ),
    ragLab: {
      queryLabel: 'Search query (embedded with the real model weights)',
      scoresLabel: () => <>Real <MathLink fn="dot">cosine similarity</MathLink> between your query and each note</>,
      topMatch: 'top match → pasted into prompt',
      injectedLabel: 'The augmented prompt (blue = retrieved note, yellow = the base model’s live continuation)',
      howNote: () => (
        <>
          Because the matching note now sits inside the <Term id="context">context window</Term>, attention can use it,
          with no weights changed. A similar note isn’t necessarily a true or relevant one, and a model can still ignore
          it.
        </>
      ),
    },
    toolTitle: 'Tool calling: how AI agents act',
    toolIntro: () => (
      <>
        An LLM can’t run code or search the web by itself. With <Term id="toolCalling">tool calling</Term>, the model
        outputs a structured request, the app runs the tool, and the result is added to the conversation so the model
        can continue. This walkthrough is scripted, since our tiny model was never trained to use tools.
      </>
    ),
    toolLab: {
      scenarioAria: 'Agent scenario',
      scenarios: { pet: 'Look up a pet fact', calc: 'Use a calculator' },
      nextStep: 'Next step',
      steps: ['User asks', 'Model calls tool', 'App runs tool', 'Model answers'],
      stepNotes: [
        () => <>The user asks something the model shouldn’t guess from memory.</>,
        () => (
          <>
            Instead of guessing, the model outputs a structured tool request. It is still generated as tokens, but the
            app receives it as a tool call rather than as reply text.
          </>
        ),
        () => <>The app spots <code>&lt;tool_call&gt;</code>, runs the tool, and adds the result to the stream.</>,
        () => <>Now the answer is in the context window, so the model can read it and write a reply based on it.</>,
      ],
      streamTokens: (n: number) => `${n} pieces in the flattened stream so far`,
      note: 'Agents repeat this loop—call a tool, read the result, decide the next step—until the task is done or a limit stops them.',
    },
  },

  train: {
    title: 'Training lab: grow a model from nothing',
    /** `params` is the formatted parameter count, `stories` the number of sentences. */
    lede: (params: string, stories: number) => (
      <>
        Start with {params} random <Term id="parameter">dials</Term> that know nothing, show them {stories} pet sentences
        over and over, and watch them become a model that writes. This is real <Term id="training">training</Term>,
        happening right now in your browser.
      </>
    ),
    settings: 'Settings',
    steps: 'Training steps',
    stepSize: 'Step size',
    lrLow: 'tiny: slow',
    lrHigh: 'huge: chaotic',
    seed: 'Random starting dials (seed)',
    pause: 'Pause',
    resume: 'Resume',
    trainNew: 'Train a new one',
    start: 'Start training',
    stop: 'Stop',
    progressAria: 'training progress',
    step: (step: number, total: number) => `step ${step} / ${total}`,
    done: () => (
      <>
        Done! Your model is now available as <b>“Your model”</b> on the board.
      </>
    ),
    playCta: 'Play with your model',
    /** The five list items of the training cycle; `params` is the formatted parameter count. */
    cycle: (params: string) => (
      <>
        <li>
          <b>Grab a handful</b> of 8 snippets from the sentences (<Term id="batch">a batch</Term>).
        </li>
        <li>
          <b>Guess</b> every next piece in them, exactly like on the board.
        </li>
        <li>
          <b>Score the wrongness</b> of each guess (<Term id="loss">loss</Term>).
        </li>
        <li>
          <b>Pass the blame back</b> through every step to find which way to turn each dial (
          <Term id="backprop">backpropagation</Term>).
        </li>
        <li>
          <b>Nudge the {params} dials</b> a little (<Term id="optimizer">AdamW</Term>): that is one training step.
          Repeat.
        </li>
      </>
    ),
    chartTitle: () => (
      <>
        <Term id="loss">Wrongness</Term> going down
      </>
    ),
    legend: () => (
      <>
        <i style={{ background: 'var(--read)' }} /> your model <i style={{ background: 'var(--board-line)' }} /> the
        shipped base model
      </>
    ),
    chartY: 'loss',
    chartX: 'training steps →',
    /** `vocab` is the vocabulary size, `value` the formatted blind-guess loss. */
    blind: (vocab: number, value: string) =>
      `Blind guessing among ${vocab} pieces would score about ${value}; random dials start even worse. It can’t reach 0 on these sentences, because the same words are often followed by different next words.`,
    watchTitle: 'Watch it learn: its top guesses right now',
    watchEmpty: 'Press “Start training”. Before any step, the guesses are random noise.',
    mapTitle: () => (
      <>
        The <Term id="embedding">meaning map</Term> organising itself
      </>
    ),
    mapLegend: () => (
      <>
        <span className="key-dot g-a" /> animals <span className="key-dot g-f" /> food <span className="key-dot g-v" />{' '}
        actions <span className="key-dot g-p" /> places. Words used in similar ways tend to drift together as training
        goes on, though nobody told the model they were similar. Squashing to 2D distorts some distances.
      </>
    ),
    mapEmpty: 'The map appears when training starts.',
    mapAria: 'embedding map',
    lrTitle: () => (
      <>
        The <Term id="learningRate">step size schedule</Term>
      </>
    ),
    lrX: 'steps →',
    /** `grad` is the formatted gradient size (or “—”). */
    lrNote: (grad: string) => (
      <>
        Many real LLM training runs do something similar: smaller steps while warming up, the biggest steps, then
        gradually smaller steps to settle in. Gradient size right now: <span className="num">{grad}</span>.
      </>
    ),
  },

  inside: {
    title: 'Inside the box: every single dial',
    /** `total` is the formatted parameter count. */
    lede: (total: string) => (
      <>
        These are all {total} learned numbers of the model. To run, they also need the tokenizer’s dictionary of pieces
        and the code for each step, but there is no hand-written rule list and no database of facts. Each square below
        is one <Term id="parameter">learned number</Term>; magenta is positive, teal is negative. Everything the model
        learned in training is in these patterns.
      </>
    ),
    modelAria: 'Model',
    whereTitle: 'Where the dials live',
    stackAria: 'share of parameters per part',
    groups: { emb: 'Meaning numbers', attn: 'Looking back', ffn: 'Thinking', norm: 'Levellers', head: 'Scorer' },
    legendNote:
      'In a tiny model the dictionary tables (meaning numbers and scorer) take a big share. In large models it flips: the thinking and looking-back parts hold the vast majority of the dials.',
    quantTitle: 'Shrink the model: quantization, live',
    quantIntro: () => (
      <>
        Try <Term id="quantization">rounding the dials</Term> to fewer bits. This demo rounds each table to a few levels
        and runs the usual maths on the rounded values: a simulation, since real low-bit formats also pack the bits and
        use special code. Watch the smooth shades snap into chunky stripes, and see whether the prediction survives.
      </>
    ),
    quantAria: 'Weight precision',
    quantBits: (b: number) => (b === 32 ? '32-bit (full)' : `${b}-bit`),
    quantMemLabel: 'Weight storage if packed (theoretical)',
    quant70b: (gb: string) => `A 70B-parameter model’s weights: ~${gb} GB, plus scale factors and runtime memory`,
    quantTestLabel: (prompt: string) => `Live test: “${prompt} …” (expected: bone)`,
    quantOk: 'This probe still predicts the same word.',
    quantBroken: 'Too coarse for this tiny model: the prediction changed. Real results depend on the model and the method.',
    sectionIn: 'Reading in: the dictionary of meaning numbers',
    sectionFloor: (floor: number) => `Floor ${floor}: looking back, then thinking`,
    sectionOut: 'Writing out: final leveller and the scorer',
    /** Plain names of every weight table (their English `tech` names stay in code). */
    tensors: {
      tok_emb: 'Meaning numbers: one column per piece',
      attn_norm: 'Leveller before looking back',
      wq: 'Question maker',
      wk: 'Label maker',
      wv: 'Content maker',
      wo: 'Mixer after looking back',
      ffn_norm: 'Leveller before thinking',
      w_gate: 'Neuron gates',
      w_up: 'Neuron inputs',
      w_down: 'Neuron outputs',
      final_norm: 'Final leveller',
      lm_head: 'Scorer: one column per piece',
    },
    /** Appended to the shape; keep the leading space. */
    sideways: ' · shown on its side',
    /** 1-based `row`/`col`; `piece` is the token for dictionary tables (else null); `value` is formatted. */
    hover: (row: number, col: number, piece: string | null, value: string) =>
      `row ${row}, column ${col}${piece !== null ? ` · piece “${piece}”` : ''}: ${value}`,
    tensorAria: (plain: string, rows: number, cols: number) => `${plain}: ${rows} by ${cols} numbers`,
    hoverHint: 'Hover the grid to read a dial.',
  },

  math: {
    title: 'Math playground',
    lede: 'The handful of math functions an LLM is built from, one at a time. Drag, slide and watch every number change.',
    honesty: () => (
      <>
        The inputs are toy numbers you choose (the quantization weights are the exception: they come from the real model).
        The functions are the same TypeScript the model runs, imported from <code>src/model</code>. Anything shown only for
        comparison says so.
      </>
    ),
    listAria: 'Math functions',
    formula: 'The formula',
    how: 'How it works',
    where: 'Where this model uses it',
    tryIt: 'Try this',
    runs: 'Runs the model’s own code:',
    prev: 'Previous',
    next: 'Next',
    reset: 'Reset',
    copyLink: 'Copy link',
    copied: 'Link copied',
    learnMore: 'Learn more',
    learnSection: 'Section',
    learnNote: 'Free online textbook, used in hundreds of university courses. In English.',
    map: {
      title: 'Where each function runs',
      aria: 'Map of where each math function runs in the model',
      /** `n` is the number of layers. */
      note: (n: number) => `One lap through the model, then training. The attention and feed-forward steps repeat in each of the ${n} layers.`,
      rows: {
        attend: 'Attention step',
        think: 'Feed-forward step',
        choose: 'Choosing the next piece',
        train: 'Training',
        smaller: 'Making it smaller',
      },
    },
    groups: {
      vectors: 'Mixing numbers',
      attention: 'Attention',
      layer: 'Inside a layer',
      training: 'Training',
      smaller: 'Making it smaller',
    },
    link: {
      /** `name` is the function’s name, e.g. “Softmax”. */
      open: (name: string) => `Open “${name}” in the math playground`,
    },
    fns: {
      dot: {
        name: 'Dot product',
        short: 'Multiply two lists number by number and add it all up. Large when they point the same way, negative when they point opposite ways.',
        where: (c: MathCtx) => (
          <>
            Every <Term id="attention">attention</Term> match score is a dot product of a Query and a Key. Each of the {c.vocab}{' '}
            <Term id="logits">raw scores</Term> is a dot product of the final {c.d}-number vector with that piece’s own
            output weights. The RAG lab compares <Term id="embedding">meaning numbers</Term> with cosine similarity.
          </>
        ),
        how: () => (
          <>
            <p>
              Take two vectors of the same length. Multiply the first numbers together, then the second numbers, and so on,
              then add up the products. That single number is the dot product.
            </p>
            <p>
              It mixes two things: how long the arrows are, and how much they point the same way. Cosine similarity divides
              the lengths out and keeps only the direction: +1 for the same direction, 0 at a right angle, −1 for opposite.
            </p>
          </>
        ),
        tips: [
          'Point the arrows the same way, then at a right angle, then opposite. Watch the sign of the dot product.',
          'Make one arrow twice as long: the dot product doubles, the cosine similarity doesn’t move.',
        ],
        ui: {
          planeAria: 'Two draggable arrows, a and b',
          drag: 'Drag the arrow tips, or focus one and use the arrow keys.',
          dot: 'Dot product a · b',
          cos: 'Cosine similarity',
          angle: 'Angle between them',
          len: (v: string) => `Length of ${v}`,
          presets: { same: 'Same way', right: 'Right angle', opposite: 'Opposite' },
        },
      },
      matmul: {
        name: 'Matrix multiplication',
        short: 'Each output number is a weighted sum of all the input numbers. The weights are learned parameters.',
        where: (c: MathCtx) => (
          <>
            The Query, Key and Value projections ({c.d} → {c.d} numbers), the feed-forward step ({c.d} → {c.hidden} →{' '}
            {c.d}) and the final output table ({c.d} → {c.vocab} scores). Most of the model’s {c.params}{' '}
            <Term id="parameter">learned numbers</Term> are weights in tables like this one; most of the rest sit in the
            embedding table.
          </>
        ),
        how: () => (
          <>
            <p>
              Each output is a dot product between the input vector and one column of the weight table. With 3 inputs and 2
              outputs, the table holds 3 × 2 = 6 learned numbers.
            </p>
            <p>
              The output can have a different length from the input, so a matrix can widen a vector, shrink it, or just mix
              its numbers. Training only changes the weights; the multiplication itself never changes.
            </p>
          </>
        ),
        tips: [
          'Pick “Copy”: the outputs simply repeat the first two inputs.',
          'Edit one weight: only its own output changes.',
          'Set an input to 0: its whole row of weights stops mattering.',
        ],
        ui: {
          input: 'Input x',
          weights: 'Weights W (learned)',
          output: 'Output y = x · W',
          presets: { copy: 'Copy', mix: 'Mix', random: 'Random' },
          cellAria: (i: number, j: number) => `Weight from input ${i} to output ${j}`,
        },
      },
      softmax: {
        name: 'Softmax',
        short: 'Turns any list of scores into chances that are positive and add up to 100%. Temperature sets how sharp they are.',
        where: (c: MathCtx) => (
          <>
            It turns the {c.vocab} <Term id="logits">raw scores</Term> into next-piece chances on every lap. Inside{' '}
            <Term id="attention">attention</Term>, it turns match scores into attention weights that add up to 100%.
          </>
        ),
        how: () => (
          <>
            <p>
              <b>1.</b> Subtract the biggest score, so the top one becomes 0. This keeps e<sup>x</sup> from overflowing and
              doesn’t change the result. <b>2.</b> Divide by the temperature. <b>3.</b> Raise e (≈ 2.718) to each number:
              everything becomes positive, and each extra point of score multiplies the weight by about 2.7. <b>4.</b> Divide
              by the total so the shares add up to 100%.
            </p>
            <p>Only the gaps between scores matter, never their absolute values.</p>
          </>
        ),
        tips: [
          'Press “+1 to every score”: the chances don’t change at all.',
          'Slide the temperature to 0: the top score takes 100% (greedy). Slide it to 2: the chances flatten.',
          'Press “×2 every score”: the same effect as halving the temperature.',
        ],
        ui: {
          scores: 'Scores',
          scoreAria: (l: string) => `Score of ${l}`,
          temperature: 'Temperature T',
          shift: '+1 to every score',
          double: '×2 every score',
          colItem: 'Item',
          colScore: 'Score',
          colShifted: '(score − top) ÷ T',
          colExp: 'e to that power',
          colShare: 'Chance',
          total: 'Total',
          greedy: 'Temperature 0: the top score gets 100% (greedy decoding).',
        },
      },
      attention: {
        name: 'Attention weights',
        short: 'Compare one Query with every Key, scale, apply softmax, then blend the Values with those weights.',
        where: (c: MathCtx) => (
          <>
            In each of the {c.layers} layers, each of the {c.heads} <Term id="head">heads</Term> does this for every token
            with {c.headDim}-number Queries and Keys, so it divides by √{c.headDim}. This panel uses 2 numbers, so √2.
          </>
        ),
        how: () => (
          <>
            <p>
              Score = Query · Key ÷ √d. Dividing by √d keeps scores from growing just because the vectors have more numbers,
              which would make softmax too sharp.
            </p>
            <p>
              The <Term id="causalMask">causal mask</Term> skips every later token before softmax, so a token can only look at
              itself and earlier ones. The output is the weighted average of the Values.
            </p>
          </>
        ),
        tips: [
          'Turn the query towards “cat”: its weight grows and the output moves towards cat’s value.',
          'Switch the mask off to let “sat” peek at “on”, which comes later. The model is never allowed to do this.',
          'Make the query longer: the weights get sharper, like a lower temperature.',
        ],
        ui: {
          planeAria: 'A draggable query arrow and four key arrows',
          drag: 'Drag any arrow tip, or focus one and use the arrow keys.',
          query: 'query',
          mask: 'Causal mask (no peeking ahead)',
          colToken: 'Token',
          colScore: 'q · k',
          colScaled: '÷ √2',
          colWeight: 'Weight',
          colValue: 'Value',
          masked: 'hidden: comes later',
          output: 'Output = Σ weight × value',
        },
      },
      rope: {
        name: 'Rotary positions',
        short: 'Rotates each pair of numbers in a Query or Key by an angle that grows with the token’s position.',
        where: (c: MathCtx) => (
          <>
            In every layer, right before attention compares Queries and Keys. Each head’s {c.headDim} numbers form{' '}
            {c.headDim / 2} pairs, each turning at its own speed.
          </>
        ),
        how: () => (
          <>
            <p>
              Pair i turns by position ÷ 10000<sup>2i/d</sup> radians. The first pair turns fast (1 radian per position),
              later pairs slower and slower. Rotation never changes a pair’s length.
            </p>
            <p>
              Because the Query and the Key are both rotated, their dot product depends on how far apart they are (m − n), not
              on where they sit in the text. Only Queries and Keys are rotated, never the Values or the embeddings.
            </p>
          </>
        ),
        tips: [
          'Press “Move both +5”: the angles change, but the dot product stays the same because the distance didn’t change.',
          'Move only the key: the dot product changes, so attention can tell near from far.',
          'Pick the slowest pair: positions 0 to 31 barely turn it.',
        ],
        ui: {
          planeAria: 'Query and key arrows, before and after rotation',
          qPos: 'Query position m',
          kPos: 'Key position n',
          pair: 'Pair',
          speed: (r: string) => `${r} rad per position`,
          before: 'before',
          distance: 'Distance m − n',
          angle: (v: string) => `Rotation of ${v}`,
          dot: 'Rotated q · rotated k',
          shift: 'Move both +5',
        },
      },
      rmsnorm: {
        name: 'RMSNorm',
        short: 'Divides a vector by its root-mean-square size so it comes out at a steady scale, then applies learned gains.',
        where: (c: MathCtx) => (
          <>
            Before every attention step and every feed-forward step, and once more before the final scores:{' '}
            {c.layers * 2 + 1} times per token in this model.
          </>
        ),
        how: () => (
          <>
            <p>
              RMS (root mean square) = the square root of the average of the squares. Dividing by it makes the output’s RMS
              about 1, whatever the input’s size. A tiny ε = 0.00001 avoids dividing by zero.
            </p>
            <p>
              Then each number is multiplied by its own learned gain. LayerNorm, used by GPT-2, also subtracts the average
              first.
            </p>
          </>
        ),
        tips: [
          'Press “×2 everything”: the input doubles, the output doesn’t move.',
          'Make one number much bigger: the others shrink in the output, because they share the same divisor.',
          'Change the gain: it lets the model choose the final size.',
        ],
        ui: {
          input: 'Input x',
          output: 'Output',
          meanSq: 'Average of squares',
          rms: 'RMS',
          gain: 'Gain g (learned; one shared value here)',
          double: '×2 everything',
          shrink: '÷10 everything',
        },
      },
      sigmoid: {
        name: 'Sigmoid',
        short: 'Squashes any number into the range 0 to 1: large positive → near 1, large negative → near 0, and 0 → exactly 0.5.',
        where: () => (
          <>
            Inside SiLU, in every <Term id="ffn">feed-forward step</Term>. <Term id="preference">Preference tuning</Term>{' '}
            (DPO) uses its logarithm, log σ, on the gap between the chosen and the rejected answer.
          </>
        ),
        how: () => (
          <>
            <p>
              σ(x) = 1 ÷ (1 + e<sup>−x</sup>). It is symmetric: σ(−x) = 1 − σ(x). For two scores, softmax gives the first one
              exactly σ(first − second).
            </p>
            <p>
              log σ(x) is always negative and gets close to 0 as x grows. DPO training increases the gap so that this value
              climbs towards 0.
            </p>
          </>
        ),
        tips: ['Slide x to 0: exactly 0.5.', 'Compare +4 and −4: about 0.98 and 0.02, mirror images.', 'Show log σ: the curve DPO climbs.'],
        ui: {
          showLog: 'Show log σ(x), used by DPO',
          value: 'σ(x)',
          logValue: 'log σ(x)',
        },
      },
      silu: {
        name: 'SiLU & SwiGLU',
        short: 'SiLU(x) = x · σ(x) lets positive values through and mostly blocks negative ones, with a smooth bend. SwiGLU multiplies it by a second value.',
        where: (c: MathCtx) => (
          <>
            In each <Term id="ffn">feed-forward step</Term>: the {c.d} numbers become {c.hidden} “gate” and {c.hidden} “up”
            numbers, each <Term id="neuron">neuron</Term> outputs SiLU(gate) × up, and the result is mixed back down to{' '}
            {c.d}.
          </>
        ),
        how: () => (
          <>
            <p>
              Without a bend like this, stacked matrix multiplications would collapse into a single one. Activation functions
              let a network represent curved, if-then-like patterns.
            </p>
            <p>
              ReLU (cut negatives to 0) was the classic choice; GPT-2 used GELU; Llama and Mistral use SiLU inside SwiGLU. In
              SwiGLU, the gate decides how much of “up” gets through.
            </p>
          </>
        ),
        tips: [
          'Slide x to −1: SiLU gives about −0.27, a small dip below 0 that ReLU doesn’t have.',
          'Set the gate to −4: almost none of “up” gets through, whatever its value.',
          'Set the gate to 3 and flip the sign of up: the output flips too.',
        ],
        ui: {
          compare: 'Compare with',
          note: 'ReLU and GELU are only shown for comparison: this model uses SiLU.',
          neuron: 'One SwiGLU neuron',
          gate: 'Gate',
          up: 'Up',
          out: 'SiLU(gate) × up',
        },
      },
      crossEntropy: {
        name: 'Cross-entropy loss',
        short: 'The loss for one token is −log(the chance the model gave the right next piece). Certain and right → 0. Confidently wrong → large.',
        where: (c: MathCtx) => (
          <>
            It’s the number <Term id="training">training</Term> pushes down, averaged over every predicted token (only the
            answer’s tokens in chat tuning). Guessing evenly among all {c.vocab} pieces gives ln {c.vocab} ≈{' '}
            {Math.log(c.vocab).toFixed(2)}.
          </>
        ),
        how: () => (
          <>
            <p>
              The logarithm turns chances into an additive score: halving the chance always adds ln 2 ≈ 0.69, wherever you
              start. Near 100% the loss barely moves; near 0% it shoots up, so confident mistakes cost the most.
            </p>
            <p>e to the power of the loss (perplexity) reads as “as unsure as picking among this many equally likely pieces”.</p>
          </>
        ),
        tips: [
          'Set the chance to 50%: loss 0.69, like a coin flip.',
          'Drag towards 0%: the loss keeps climbing without limit.',
          'Compare with the random-guess line: a trained model should sit well below it.',
        ],
        ui: {
          p: 'Chance given to the right piece',
          loss: 'Loss',
          ppl: 'Perplexity (e^loss)',
          random: (v: number) => `random guess among ${v} pieces`,
        },
      },
      gradient: {
        name: 'Gradient descent',
        short: 'The slope says which way the loss goes up. Take a small step the other way, sized by the learning rate.',
        where: (c: MathCtx) => (
          <>
            Training computes the slope for all {c.params} parameters at once with <Term id="backprop">backpropagation</Term>,
            then the <Term id="optimizer">optimizer</Term> turns slopes into steps. Here there is a single dial, so you can
            watch every step.
          </>
        ),
        how: () => (
          <>
            <p>
              The slope at w is how fast the loss changes when w moves a tiny bit. New w = w − η × slope, where η (eta) is
              the learning rate, so a steeper slope means a bigger step.
            </p>
            <p>
              Too small a learning rate crawls. Too big a learning rate overshoots the bottom and can land further away each
              time.
            </p>
          </>
        ),
        tips: [
          'Step a few times at 0.1: the steps shrink as the slope flattens.',
          'Try 0.9: it overshoots and zig-zags, but still settles.',
          'Try more than 1: each step lands further away and the loss explodes.',
        ],
        ui: {
          toy: 'Toy loss f(w) = (w − 2)² + 0.5, not the model’s. The slope comes from the model’s real backpropagation code.',
          w: 'Dial w',
          loss: 'Loss f(w)',
          slope: 'Slope f′(w)',
          lr: 'Learning rate',
          step: 'Step',
          run: '10 steps',
          next: 'Next w',
        },
      },
      schedule: {
        name: 'Learning-rate schedule',
        short: 'Raise the step size in a straight line during warm-up, then glide down along half a cosine wave to 10% of the peak.',
        where: () => <>The Training lab uses this exact schedule, with 30 warm-up steps.</>,
        how: () => (
          <>
            <p>
              At the start the dials are random and the slopes are noisy, so small steps are safer (warm-up). Near the end,
              small steps help settle into a low spot instead of bouncing around it.
            </p>
            <p>
              In the formula, t is the step, t<sub>w</sub> the number of warm-up steps, N the total number of steps and η the
              learning rate. The cosine curve falls slowly at first, fastest in the middle, and slowly again at the end.
            </p>
          </>
        ),
        tips: [
          'Set warm-up to 0: the schedule starts at the peak.',
          'Slide the step past the warm-up: that’s where the cosine decay begins.',
          'Look at the end: it stops at 10% of the peak, not at 0.',
        ],
        ui: {
          warmup: 'Warm-up steps',
          total: 'Total steps',
          step: 'Step',
          lr: 'Learning rate',
          ofPeak: (p: string) => `${p} of the peak`,
        },
      },
      quantize: {
        name: 'Quantization',
        short: 'Store each weight as a small whole number times one shared scale: fewer bits, less memory, a little rounding error.',
        where: () => (
          <>
            The Inside the box chapter <Term id="quantization">quantizes</Term> every table of the real model this way and
            shows what happens to its predictions.
          </>
        ),
        how: () => (
          <>
            <p>
              With b bits, L = 2<sup>b − 1</sup> − 1 (127 for 8-bit, 7 for 4-bit, 1 for 2-bit), and the scale s is the
              biggest |weight| ÷ L. Each weight w is stored as round(w ÷ s), a whole number between −L and L, and read back
              as that number × s.
            </p>
            <p>Fewer bits means fewer levels, so the rounding errors get bigger.</p>
          </>
        ),
        tips: [
          'Switch to 2-bit: every weight snaps to −scale, 0 or +scale.',
          'Compare the average error at 8-bit and at 4-bit.',
          'The biggest weight is always stored exactly: it sets the scale.',
        ],
        ui: {
          source: (name: string) => `8 real weights from the base model (${name}), treated as one tiny table`,
          bits: 'Bits per weight',
          lineAria: 'Each weight and where it is rounded to',
          colW: 'Weight',
          colQ: 'Stored whole number',
          colBack: 'Read back',
          colErr: 'Error',
          scale: 'Scale',
          avgErr: 'Average error',
          memory: 'Memory',
          smaller: (x: number) => `${x}× smaller than 32-bit`,
        },
      },
    },
  },

  glossaryPage: {
    title: 'Glossary',
    lede: 'Every word used in this app, in plain language first, with the term engineers use beside it. You will meet these terms in articles about GPT, Claude, Gemini or Llama.',
    find: 'Find a word',
    placeholder: 'e.g. attention, token, temperature',
    none: (q: string) => `No word matches “${q}”. Try a shorter search.`,
  },

  viz: {
    listOf: (n: number) => `list of ${n} numbers`,
    futureCell: 'hidden: future token',
  },

  /** Full model names (tooltips). */
  store: {
    base: 'Base model (pre-trained on stories)',
    chat: 'Chat model (fine-tuned to answer)',
    yours: 'Your model (trained in this tab)',
  },

  codePage: {
    navTitle: 'Under the hood: the code',
    back: 'Back to Basics',
    title: 'The real LLM running in your browser',
    lede: (params: string) => (
      <>
        The live demos in this app are computed by a real {params}-parameter Llama-style{' '}
        <Term id="transformer">decoder-only transformer</Term> written from scratch in TypeScript—no backend, no API
        keys, no ML libraries. Here is its architecture and its actual source code.
      </>
    ),
    archTitle: 'Architecture at a glance',
    archIntro: () => (
      <>
        The same basic pipeline as open models like Llama, just shrunk so every matrix fits on screen. GPT, Claude and
        Gemini don’t publish all their details.
      </>
    ),
    steps: {
      tok: {
        title: '1. BPE Tokenizer',
        desc: (v: number, ctx: number) => `Splits text into ${v} learned pieces (max ${ctx} in context).`,
      },
      emb: {
        title: '2. Token Embeddings',
        desc: (d: number) => `Looks up a ${d}-number meaning vector for every token ID.`,
      },
      attn: {
        title: (l: number) => `3. Attention (×${l} layers)`,
        desc: (h: number, hd: number) => (
          <>Pre-norm <MathLink fn="rmsnorm">RMSNorm</MathLink>, <MathLink fn="rope">RoPE</MathLink> on Q/K, {h} causal heads (dim {hd}), KV cache + residual.</>
        ),
      },
      ffn: {
        title: '4. SwiGLU Feed-Forward',
        desc: (d: number, h: number) => (
          <>Pre-norm <MathLink fn="rmsnorm">RMSNorm</MathLink>, <MathLink fn="silu">gated MLP</MathLink> ({d} → {h} → {d}) + residual.</>
        ),
      },
      out: {
        title: '5. LM Head & Sampling',
        desc: (v: number) => (
          <>Final <MathLink fn="rmsnorm">RMSNorm</MathLink>, score all {v} pieces, <MathLink fn="softmax">softmax</MathLink> + top-k/top-p pick.</>
        ),
      },
    },
    specParams: 'Parameters',
    specVocab: 'Vocabulary',
    specLayers: 'Layers × heads',
    specDim: 'Model / FFN dim',
    specCtx: 'Context window',
    sourceTitle: 'Read the live TypeScript code',
    openGithub: 'Open on GitHub',
    filesAria: 'Model source files',
    files: {
      model: () => <>The transformer forward pass, KV cache, weight initialization and serialization.</>,
      tokenizer: () => <>Byte-Pair Encoding (BPE) tokenizer learned from the toy corpus, with special tokens.</>,
      autograd: () => <>Hand-written reverse-mode automatic differentiation engine (Tensor + backward passes).</>,
      generate: () => <>Inference: prefill, cached decode, temperature, top-k and top-p sampling.</>,
      training: () => <>AdamW optimizer, <MathLink fn="schedule">cosine LR schedule</MathLink>, pre-training, loss-masked SFT and DPO preference tuning.</>,
      labs: () => <>Simulated per-tensor <MathLink fn="quantize">symmetric quantization</MathLink> (32/8/4/2-bit) and averaged-embedding <MathLink fn="dot">cosine similarity</MathLink> for RAG.</>,
    },
    limitsTitle: 'What this demo is, and isn’t',
    limits: [
      'A tiny, text-only, Llama-style model trained on a few dozen English pet sentences. It shows widely used ideas, not a copy of any commercial system.',
      'Live from the model: the autocomplete, the board, chat replies, the hallucination, context-window and RAG continuations, training, preference tuning and quantization probe.',
      'Not from the model: the three-dial exercise (its own 3-number model), real-world figures (from published papers) and the tool-calling walkthrough (scripted).',
      'Big systems differ in size, data, training recipes, modalities and serving, and many of their details are not public.',
    ],
    sourcesTitle: 'Sources for the real-world figures',
  },

  /** `tech` stays the English technical term in every language. */
  glossary,
}

export type Messages = typeof en
