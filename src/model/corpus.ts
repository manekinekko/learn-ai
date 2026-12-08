// The whole "internet" our tiny models learn from: a toy dataset of short
// sentences about pets. Real LLMs read trillions of words; ours reads these.
//
// The sentences are written so the right next word often depends on a word
// several positions back ("the bird ate the ..." → seed, "the dog ate the ..."
// → bone). That forces the model to use attention to look back.

const ANIMALS = {
  cat: { food: 'mouse', bed: 'on the bed', sit: 'on the mat', chase: 'mouse', move: 'ran in the house' },
  dog: { food: 'bone', bed: 'on the rug', sit: 'on the rug', chase: 'cat', move: 'ran in the park' },
  bird: { food: 'seed', bed: 'in the nest', sit: 'in the tree', chase: 'worm', move: 'flew in the sky' },
  fish: { food: 'worm', bed: 'in the water', sit: 'in the water', chase: 'fish', move: 'swam in the water' },
} as const

export type Animal = keyof typeof ANIMALS
export const ANIMAL_NAMES = Object.keys(ANIMALS) as Animal[]

/** Pre-training text: plain sentences, like web pages and books for a real LLM. */
export const STORIES: string[] = ANIMAL_NAMES.flatMap((a) => {
  const f = ANIMALS[a]
  return ['the', 'a'].flatMap((det) => [
    `${det} ${a} ate the ${f.food}.`,
    `${det} ${a} slept ${f.bed}.`,
    `${det} ${a} sat ${f.sit}.`,
    `${det} ${a} chased the ${f.chase}.`,
    `${det} ${a} ${f.move}.`,
  ])
})

const QUESTIONS: { q: (a: Animal) => string; full: (a: Animal) => string; short: (a: Animal) => string }[] = [
  { q: (a) => `what did the ${a} eat?`, full: (a) => `the ${a} ate the ${ANIMALS[a].food}.`, short: (a) => `the ${ANIMALS[a].food}.` },
  { q: (a) => `where did the ${a} sleep?`, full: (a) => `the ${a} slept ${ANIMALS[a].bed}.`, short: (a) => `${ANIMALS[a].bed}.` },
  { q: (a) => `where did the ${a} sit?`, full: (a) => `the ${a} sat ${ANIMALS[a].sit}.`, short: (a) => `${ANIMALS[a].sit}.` },
  { q: (a) => `what did the ${a} chase?`, full: (a) => `the ${a} chased the ${ANIMALS[a].chase}.`, short: (a) => `the ${ANIMALS[a].chase}.` },
]

export const SYSTEM_PROMPTS = {
  full: 'answer in full.',
  short: 'answer briefly.',
} as const
export type SystemStyle = keyof typeof SYSTEM_PROMPTS

/**
 * The chat template: how a conversation is flattened into ONE stream of text.
 * Every chat model has one (with its own special token names).
 */
export function chatTemplate(system: string, user: string, assistant = ''): string {
  return `<sys> ${system}<user> ${user}<bot>${assistant ? ' ' + assistant : ''}`
}

/** Instruction-tuning examples: conversations showing the "assistant" behaviour. */
export const CHATS: { prompt: string; answer: string }[] = ANIMAL_NAMES.flatMap((a) =>
  QUESTIONS.flatMap((qa) =>
    (Object.keys(SYSTEM_PROMPTS) as SystemStyle[]).map((style) => ({
      prompt: chatTemplate(SYSTEM_PROMPTS[style], qa.q(a)),
      answer: ` ${style === 'full' ? qa.full(a) : qa.short(a)}<end>`,
    })),
  ),
)

export const SAMPLE_QUESTIONS = ANIMAL_NAMES.flatMap((a) => QUESTIONS.map((qa) => qa.q(a)))

/** Prompts watched while training, to see predictions improve. */
export const PREVIEW_PROMPTS = ['the dog ate the', 'the bird', 'a fish swam in the', 'the cat sat on the']

/** Every word that appears in the stories (used to draw the meaning maps). */
export const STORY_WORDS = [...new Set(STORIES.join(' ').replace(/\./g, '').split(' '))]
