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
import { Term } from '../components/Term'
import type { Term as GlossaryEntry, TermId } from '../glossary'

const glossary: Record<TermId, GlossaryEntry> = {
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
    short: 'Attention on its own cannot tell “dog bites man” from “man bites dog”. RoPE rotates each token’s query and key numbers by an angle based on its position, so order matters.',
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
  moe: {
    plain: 'Team of specialists',
    tech: 'Mixture of Experts (MoE)',
    short: 'Instead of one giant thinking step, the model keeps many smaller “expert” sub-networks and a router that wakes up only the few relevant ones for each token.',
    analogy: 'A hospital with many specialists: each patient only sees the two doctors they need, not the whole building.',
    real: 'Used by many modern frontier models to stay fast while holding hundreds of billions to trillions of total parameters.',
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
  quantization: {
    plain: 'Rounding the dials to save memory',
    tech: 'Quantization (FP32 → INT8 / INT4)',
    short: 'Storing every parameter with fewer bits (less precision) so a giant model shrinks by 4× to 8× and fits on smaller hardware with almost the same answers.',
    analogy: 'Saving a photo as a crisp JPEG instead of a huge raw file: tiny differences invisible to the eye, much smaller file.',
    real: 'Most open models run on laptops or phones at 4-bit or 8-bit quantization; going down to 2-bit usually breaks quality.',
  },
  rag: {
    plain: 'Look it up, then answer',
    tech: 'RAG (Retrieval-Augmented Generation)',
    short: 'Search an external pile of notes using embedding similarity, paste the best match into the prompt, and let the model answer using that fresh context.',
    analogy: 'An open-book exam: instead of memorizing every document, you look up the right page and read it before answering.',
    real: 'Used everywhere in enterprise search, customer support bots and coding assistants so models can use private or up-to-date facts without retraining.',
  },
  toolCalling: {
    plain: 'Letting the model use apps',
    tech: 'Tool calling / AI agents',
    short: 'The model writes a structured request (like a search or calculation) as ordinary text. The host app runs that tool, pastes the result back into the conversation, and the model continues.',
    analogy: 'A smart colleague who can’t touch the keyboard, so they write “please run 17 × 24”, you paste “408”, and they finish the email.',
    real: 'This loop—think, call a tool, read the result, repeat—is how coding agents and web-browsing assistants work.',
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
    brandAria: 'Learn AI with Wassim, home',
    brandName: 'Learn AI with Wassim',
    chaptersAria: 'Chapters',
    chapters: {
      basics: { label: 'Basics', hint: 'start here' },
      play: { label: 'The board', hint: 'one lap per token' },
      chat: { label: 'Chat models', hint: 'like ChatGPT, Claude' },
      train: { label: 'Training lab', hint: 'teach it yourself' },
      inside: { label: 'Inside the box', hint: 'every dial' },
      glossary: { label: 'Glossary', hint: 'all the words' },
    },
    /** `chapter` is the chapter label above. */
    docTitle: (chapter: string) => `${chapter} · Learn AI with Wassim`,
    langAria: 'Language',
    /** `params` is the formatted parameter count, e.g. “9,552”. */
    footer: (params: string) => (
      <>
        Every number in this app comes from a real {params}-parameter transformer running in your browser: BPE tokens,
        RoPE, multi-head attention, RMSNorm, SwiGLU, KV cache. Same recipe as GPT, Claude and Gemini; GPT-3 alone is about
        18 million times bigger.
      </>
    ),
    footMeta: 'Made by Opus 5.5, Gemini Neon and Wassim Chegham · MIT',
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
        ChatGPT, Claude, Gemini and Copilot all run on a <Term id="llm">text-predicting program</Term>. Strip away the
        chat window and one skill remains: given some text, guess what comes next.
        <span className="lede-cta">
          Try it. <a href="#code">This is a real model, running in your browser</a>.
        </span>
      </>
    ),
    dialsTitle: 'The smallest language model: three dials',
    dialsIntro: () => (
      <>
        Before the big machine, let’s build the tiniest possible one. It has exactly three{' '}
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
    rulesIntro: 'Everything in this app, and inside GPT, Claude or Gemini, follows from these five rules.',
    rules: [
      {
        title: 'Text becomes numbers',
        body: () => (
          <>
            The text is cut into <Term id="token">text pieces</Term>, and every piece is swapped for a list of{' '}
            <Term id="embedding">meaning numbers</Term>. Models never see letters.
          </>
        ),
      },
      {
        title: 'The model is one big calculation full of dials',
        body: () => (
          <>
            Multiply, add, compare, repeat: <Term id="layer">floors</Term> of <Term id="attention">looking back</Term>{' '}
            and <Term id="ffn">thinking</Term>, every step using learned dials. There are no hand-written rules or
            databases inside.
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
            <Term id="autoregressive">one piece at a time</Term>, until a <Term id="stopToken">“done” signal</Term>.
          </>
        ),
      },
      {
        title: 'Learning is nudging dials, over and over',
        body: () => (
          <>
            <Term id="training">Training</Term> shows the model real text, measures how <Term id="loss">wrong</Term>{' '}
            each guess was, and nudges every dial to be a little less wrong. Using the model afterwards (
            <Term id="inference">inference</Term>) changes nothing inside it.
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
        Click a guess to accept it and look at the new guesses. That loop, guess and append, is how every LLM writes. The{' '}
        <b>·</b> means “starts a new word”.
      </>
    ),
    dialsExamples: () => (
      <>
        The <Term id="training" tech={false}>training</Term> examples: 7 sentences
      </>
    ),
    /** Keep the model words “sat”, “ate”, “ran” in English. */
    dialsPerfect: 'A perfect model would say: “sat” 4 times in 7, “ate” 2 in 7, “ran” 1 in 7.',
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
    dialsOutro: 'That is the whole idea of training. A real LLM does exactly this with billions of dials and trillions of examples.',
    scaleLabel: 'Number of dials (parameters). Each grid line is 10× more than the one before.',
    scaleThree: 'Three-dial model',
    scaleOurs: 'Our tiny LLM',
    scaleOutro: () => (
      <>
        Newer frontier models (GPT-4 and later, Claude, Gemini) don’t publish their sizes; public estimates run from
        hundreds of billions to trillions of dials. The recipe is the one you can play with in this app:{' '}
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
        <Term id="llm">LLM</Term> in your browser.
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
    inReal: 'In GPT, Claude, Gemini…',
    /** `n` is the square number (1–10), `name` its plain name. */
    squareAria: (n: number, name: string) => `Square ${n}: ${name}`,
    /** `lap` is the current lap number (≥ 2). */
    decodeNote: (lap: number) => (
      <>
        Lap {lap}: only the <b>newest</b> piece is processed. Earlier pieces were already worked out in previous laps and
        are reused from the <Term id="kvCache">memory of earlier work</Term>. Faded rows are reused.
      </>
    ),
    prompt: {
      title: 'Your text goes in',
      real: 'exactly the same: the model receives text and returns scores for the next piece. Nothing else.',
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
          Removed characters this tiny tokenizer cannot read: <b>{chars}</b>. Real tokenizers work on raw bytes, so they
          can read anything.
        </>
      ),
    },
    tokens: {
      title: 'Cut the text into pieces',
      real: 'use the same idea (BPE) with 50,000–250,000 pieces learned from bytes, so they can read any language, emoji or code.',
      body: () => (
        <>
          <p>
            The model cannot read letters. A <Term id="tokenizer">text splitter</Term> cuts the text into{' '}
            <Term id="token">pieces</Term> and replaces each one with its number in the{' '}
            <Term id="vocabulary">dictionary of pieces</Term>.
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
      real: (d: number) => `the same lookup, but with thousands of numbers per piece (GPT-3: 12,288). Ours uses ${d}.`,
      body: (d: number) => (
        <>
          <p>
            Every piece in the dictionary owns a row of {d} learned numbers, its{' '}
            <Term id="embedding">meaning numbers</Term>. The model simply looks up the row for each piece.
          </p>
          <p>
            Nobody wrote these numbers by hand. Training nudged them until pieces used the same way got similar rows.
            That is why animals cluster together on the map.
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
      real: 'the same steps, but with dozens of parallel lookers per floor (GPT-3: 96) and 30–130 floors.',
      body: () => (
        <>
          <p>
            Each piece asks: “which earlier pieces matter for me?” It sends out a{' '}
            <Term id="qkv">question (query)</Term>, compares it with every earlier piece’s label (key), and mixes in the
            content (value) of the best matches.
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
      real: 'this step holds about two thirds of all the dials. GPT-3 has 49,152 neurons per floor; ours has 32.',
      /** `hidden` is the number of neurons. */
      body: (hidden: number) => (
        <>
          <p>
            Now each piece is processed on its own by a small network of {hidden}{' '}
            <Term id="neuron">feature detectors</Term>. Each one lights up when it recognises a pattern it learned in
            training, like “we are inside a bird sentence”.
          </p>
          <p>
            The lit-up neurons write their findings back onto the <Term id="residual">running notes</Term>. A{' '}
            <em>gate</em> decides how much of each neuron gets through (that is the “GLU” in SwiGLU).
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
      real: 'GPT-3 stacks 96 floors; today’s large models use roughly 60–130. Each floor has its own dials.',
      /** `layers` is the number of floors in our model. */
      body: (layers: number) => (
        <>
          <p>
            “Look back” + “think” together make one <Term id="layer">floor of the building</Term>. Models stack identical
            floors; each one reads the notes left by the floor below and adds more. Ours has {layers}.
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
      lensNote: 'This peeking trick is called the “logit lens”; researchers use it to study what real models think mid-way.',
    },
    logits: {
      title: 'Score every possible next piece',
      real: 'the same, but for every one of 50,000–250,000 pieces, at every single step.',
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
      real: 'identical. Chat apps usually set the creativity knob between 0.2 and 1.',
      body: () => (
        <>
          <p>
            <Term id="softmax">Scores → percentages</Term> makes every score positive and makes them add up to exactly
            100%. Bigger scores get a <em>much</em> bigger share.
          </p>
          <p>
            The <Term id="temperature">creativity knob</Term> divides the scores first. Slide it and watch the chances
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
      knob: 'Creativity knob',
      low: '0 · always the favourite',
      high: '2 · wild',
    },
    sample: {
      title: 'Spin the wheel, pick one piece',
      real: 'the same weighted pick. It is why asking twice can give two different answers.',
      body: () => (
        <>
          <p>
            Every piece gets a slice of the wheel as big as its chance. A random spin picks one: likely pieces win often,
            unlikely ones sometimes. This is <Term id="sampling">picking the next piece</Term>.
          </p>
          <p>
            Two shortlists cut off the long tail first: <Term id="topK">top-k</Term> keeps the k favourites,{' '}
            <Term id="topP">top-p</Term> keeps favourites until their chances add up to p. Set the knob to 0 for{' '}
            <Term id="greedy">always the favourite</Term>.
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
      real: 'a 500-word answer is roughly 650 laps. The KV cache is why the words then stream out quickly.',
      /** `context` is the context-window size in pieces. */
      body: (context: number) => (
        <>
          <p>
            The picked piece is glued onto the text and the pawn goes back to square 2. Only the new piece needs work: the{' '}
            <Term id="kvCache">memory of earlier work</Term> keeps every earlier piece’s key and value.
          </p>
          <p>
            The first lap read the whole prompt at once (<Term id="prefill">prefill</Term>); every later lap handles one
            piece (decode). The game ends when the model picks a <Term id="stopToken">“done” signal</Term> or runs out of{' '}
            <Term id="context">short-term memory</Term> ({context} pieces here).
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
        ChatGPT, Claude, Gemini and Copilot are apps built around an LLM: the same kind of next-piece guesser you met on
        the board. Two ingredients turn that guesser into an assistant: the conversation is{' '}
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
    stagesIntro: 'Every modern chat assistant is trained in roughly these three stages.',
    prefTitle: 'Teach it your taste: preference tuning, live',
    prefIntro: () => (
      <>
        Stage 3 in action. The model shows two answers, you pick the one you prefer, and the model is nudged towards it
        with <Term id="preference">DPO</Term>, a method used on real chat models.
      </>
    ),
    extrasTitle: 'What big assistants add on top',
    extrasIntro:
      'Everything above works the same way at scale. Frontier assistants add a few more layers, all built from the same next-piece game.',
    extras: {
      scale: {
        title: 'Far more of everything',
        /** `stories` is the number of training sentences in our toy dataset. */
        body: (stories: number) => (
          <>
            Trillions of training pieces instead of {stories} sentences, many more <Term id="layer">floors</Term>, and a{' '}
            <Term id="context">short-term memory</Term> of hundreds of thousands of pieces, so whole books fit in one
            conversation.
          </>
        ),
      },
      moe: {
        title: 'Only waking up the specialists needed',
        body: () => (
          <>
            Many frontier models use a <Term id="moe">team of specialists</Term>: a small router sends each piece to
            just a few sub-networks instead of running every dial, keeping huge models fast.
          </>
        ),
      },
      reasoning: {
        title: 'Thinking before answering',
        body: () => (
          <>
            “Reasoning” models first write scratch notes, then the answer. The notes are ordinary pieces, generated lap by
            lap; they simply give the model more laps to work things out.
          </>
        ),
      },
      tools: {
        title: 'Using tools',
        body: () => (
          <>
            To search the web or run code, the model writes a specially formatted request in its reply. The app runs it,
            pastes the result back into the text, and the model continues from there.
          </>
        ),
      },
      media: {
        title: 'Pictures and sound',
        body: () => (
          <>
            Images and audio are cut into patches, turned into <Term id="embedding">meaning numbers</Term> too, and placed
            in the same stream as the text pieces.
          </>
        ),
      },
      safety: {
        title: 'Safety training',
        body: () => (
          <>
            More <Term id="preference">preference tuning</Term> and rules in the{' '}
            <Term id="systemPrompt">behind-the-scenes instructions</Term> teach the model to refuse harmful requests and
            admit uncertainty. It is still only shifting chances, which is why{' '}
            <Term id="hallucination">confident nonsense</Term> can still happen.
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
      preBody: 'Guess the next piece of ordinary text, over and over. The model learns words, grammar and facts.',
      /** `n` is the number of sentences, `example` an English example sentence. */
      preOurs: (n: number, example: string) => (
        <>
          <b>Ours:</b> {n} pet sentences, like “{example}”
        </>
      ),
      preReal: () => (
        <>
          <b>Real:</b> trillions of pieces of web pages, books and code, for weeks on thousands of GPUs.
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
          <b>Ours:</b> {n} conversations. <b>Real:</b> hundreds of thousands or more, many written or checked by people.
        </>
      ),
      prefTerm: 'Learning what people prefer',
      prefBody: () => (
        <>
          People compare two answers and pick the better one. The model is nudged toward the winners, measured against a{' '}
          <Term id="referenceModel">frozen “before” copy</Term> so it doesn’t drift too far.
        </>
      ),
      prefData: () => (
        <>
          <b>Ours:</b> your clicks, just below. <b>Real:</b> very large numbers of comparisons (RLHF, DPO and similar).
        </>
      ),
    },
    pref: {
      question: 'Question',
      which: 'Which answer do you prefer? Try picking the “wrong” one to see how far people can steer a model.',
      /** `step` is the current nudge (0–16). */
      nudging: (step: number) => (
        <>
          Nudging: step <b className="num">{step}</b> of 16. Each step makes your pick more likely and the other less
          likely, compared with the frozen copy.
        </>
      ),
      undo: 'Undo tuning',
      chanceLabel: 'Chance the model writes each exact answer',
      aBefore: 'A before',
      aNow: 'A now',
      bBefore: 'B before',
      bNow: 'B now',
      askNow: 'Ask it now and it answers:',
      realNote:
        'In real models, preference tuning runs over thousands of comparisons to shape style, helpfulness and safety—not to edit facts.',
    },
    hallucTitle: 'Why LLMs hallucinate, live',
    hallucIntro: () => (
      <>
        Ask the chat model about something it never saw in training. Because <Term id="softmax">softmax</Term> always
        forces all chances to add up to 100%, the model has no built-in “I don’t know” button—it still picks the
        highest-scoring pieces and writes <Term id="hallucination">confident nonsense</Term>.
      </>
    ),
    halluc: {
      pickLabel: 'Ask about an animal it never trained on',
      inputAria: 'Unknown question',
      splitLabel: (n: number) => `How the tokenizer splits your question (${n} pieces · yellow = shattered into single letters)`,
      splitNote: 'Words outside its pet stories are chopped into tiny pieces it barely knows how to connect.',
      replyLabel: 'What the real chat model answers anyway',
      probsLabel: 'Its real top-5 chances for the very first token of the reply',
      whyNote: () => (
        <>
          Every lap must pick <em>some</em> piece from the dictionary. High probability means “most likely given the
          patterns I saw”, never “verified fact”.
        </>
      ),
    },
    ctxTitle: 'The context window: why long chats “forget”',
    ctxIntro: (max: number) => (
      <>
        A model can only look at its <Term id="context">short-term memory</Term> ({max} pieces here). Add turns to this
        conversation and watch the earliest messages slide off the left edge—once they fall out of view, the model
        literally cannot see them.
      </>
    ),
    ctxLab: {
      fewer: 'Fewer turns',
      addTurn: 'Add a turn',
      count: (total: number, max: number, dropped: number) =>
        `${total} / ${max} tokens${dropped > 0 ? ` · ${dropped} dropped` : ' · all in view'}`,
      droppedTitle: 'outside the context window: invisible to the model',
      overflowNote: (dropped: number) =>
        `The first ${dropped} pieces (crossed out) fell out of the 32-token window—including the system prompt and early turns.`,
      fitsNote: (max: number) => `Everything fits inside the ${max}-token window, so the model sees the full history.`,
      replyLabel: 'Model’s live reply (seeing only the visible tiles):',
    },
    ragTitle: 'External memory: search first, then answer',
    ragIntro: () => (
      <>
        You don’t need to retrain a model to give it new notes. <Term id="rag">RAG</Term> turns your query into{' '}
        <Term id="embedding">meaning numbers</Term>, finds the closest note by similarity, pastes it into the prompt,
        and lets the model continue.
      </>
    ),
    ragLab: {
      queryLabel: 'Search query (embedded with the real model weights)',
      scoresLabel: 'Real cosine similarity between your query and each note',
      topMatch: 'top match → pasted into prompt',
      injectedLabel: 'The augmented prompt (blue = retrieved note, yellow = model’s live continuation)',
      howNote: () => (
        <>
          Because the matching note is now sitting right inside the <Term id="context">context window</Term>, attention
          can read it directly—no weights changed.
        </>
      ),
    },
    toolTitle: 'Tool calling: how AI agents act',
    toolIntro: () => (
      <>
        An LLM cannot run code or search the web on its own. Instead, <Term id="toolCalling">tool calling</Term> turns
        actions into text: the model writes a request, the app runs it and pastes the result back into the same stream,
        and the model keeps writing.
      </>
    ),
    toolLab: {
      scenarioAria: 'Agent scenario',
      scenarios: { pet: 'Look up a pet fact', calc: 'Use a calculator' },
      nextStep: 'Next step',
      steps: ['User asks', 'Model calls tool', 'App runs tool', 'Model answers'],
      stepNotes: [
        () => <>The user asks something the model shouldn’t guess from memory.</>,
        () => <>Instead of guessing, the model writes a structured tool request—just ordinary tokens in the stream.</>,
        () => <>The host app spots <code>&lt;tool_call&gt;</code>, runs the real tool, and pastes the result back in.</>,
        () => <>Now the answer is in the context window, so the model reads it and writes a grounded reply.</>,
      ],
      streamTokens: (n: number) => `${n} pieces in the flattened stream so far`,
      note: 'Agents simply repeat this loop—call a tool, read the result, decide the next step—until the task is done.',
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
          <b>Grab a handful</b> of 8 snippets from the sentences (<Term id="batch">practice set</Term>).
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
          <b>Nudge all {params} dials</b> a little (<Term id="optimizer">AdamW</Term>). Repeat.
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
      `Blind guessing among ${vocab} pieces would score about ${value}; random dials start even worse. It never reaches 0, because many sentences really do have several possible next words.`,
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
        actions <span className="key-dot g-p" /> places. Similar words drift together as training goes on, though nobody
        told the model they were similar.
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
        Real LLM training does this too: small steps while warming up, big steps, then gradually smaller steps to settle
        in. Gradient size right now: <span className="num">{grad}</span>.
      </>
    ),
  },

  inside: {
    title: 'Inside the box: every single dial',
    /** `total` is the formatted parameter count. */
    lede: (total: string) => (
      <>
        This is the entire model. {total} numbers, nothing else: no word lists, no rules, no database. Each square below
        is one <Term id="parameter">learned number</Term>; magenta is positive, teal is negative. Everything the model
        “knows” is in these patterns.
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
        Try <Term id="quantization">rounding the dials</Term> to fewer bits. Every grid below updates in real time—watch
        the smooth shades snap into chunky stripes while the prediction stays intact… until 2-bit.
      </>
    ),
    quantAria: 'Weight precision',
    quantBits: (b: number) => (b === 32 ? '32-bit (full)' : `${b}-bit`),
    quantMemLabel: 'Memory for all weights',
    quant70b: (gb: string) => `At 70B scale: ~${gb} GB`,
    quantTestLabel: (prompt: string) => `Live test: “${prompt} …” (expected: bone)`,
    quantOk: 'Still predicts the right word—smaller model, same answer.',
    quantBroken: 'Too coarse: rounding destroyed the subtle patterns and broke the prediction.',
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

  glossaryPage: {
    title: 'Glossary',
    lede: 'Every word used in this app, in plain language first, with the term engineers use beside it. You will meet these exact terms in articles about GPT, Claude, Gemini or Llama.',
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
        Every number in this app is computed live by a real {params}-parameter Llama-style{' '}
        <Term id="transformer">decoder-only transformer</Term> written from scratch in TypeScript—no backend, no API
        keys, no ML libraries. Here is its architecture and its actual source code.
      </>
    ),
    archTitle: 'Architecture at a glance',
    archIntro: () => (
      <>
        Same pipeline as GPT, Claude, Gemini and Llama, just shrunk so every matrix fits on screen:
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
        desc: (h: number, hd: number) => `Pre-norm RMSNorm, RoPE on Q/K, ${h} causal heads (dim ${hd}), KV cache + residual.`,
      },
      ffn: {
        title: '4. SwiGLU Feed-Forward',
        desc: (d: number, h: number) => `Pre-norm RMSNorm, gated MLP (${d} → ${h} → ${d}) + residual.`,
      },
      out: {
        title: '5. LM Head & Sampling',
        desc: (v: number) => `Final RMSNorm, score all ${v} pieces, softmax + top-k/top-p pick.`,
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
      model: 'The transformer forward pass, KV cache, weight initialization and serialization.',
      tokenizer: 'Byte-Pair Encoding (BPE) tokenizer learned from the toy corpus, with special tokens.',
      autograd: 'Hand-written reverse-mode automatic differentiation engine (Tensor + backward passes).',
      generate: 'Inference server: prefill, cached decode, temperature, top-k and top-p sampling.',
      training: 'AdamW optimizer, cosine LR schedule, pre-training, loss-masked SFT and DPO preference tuning.',
      labs: 'Per-tensor symmetric quantization (32/8/4/2-bit) and embedding cosine similarity for RAG.',
    },
  },

  /** `tech` stays the English technical term in every language. */
  glossary,
}

export type Messages = typeof en
