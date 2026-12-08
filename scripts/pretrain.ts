// Pre-trains the two models shipped with the app so the page starts instantly.
//   npm run pretrain
// base.json – trained on stories only (a "base" / pre-trained model)
// chat.json – the base model fine-tuned on chat conversations (SFT)
import { writeFileSync } from 'node:fs'
import { CHATS, chatTemplate, SYSTEM_PROMPTS } from '../src/model/corpus'
import { Generator, samplingProbs } from '../src/model/generate'
import { CONFIG, countParams, serialize, type Params } from '../src/model/model'
import { decode, encodeIds, TOKENIZER } from '../src/model/tokenizer'
import { Trainer } from '../src/model/training'

const cfg = { ...CONFIG, vocab: TOKENIZER.vocab.length }
const END = TOKENIZER.ids.get('<end>')!

function greedy(p: Params, prompt: string, max = 14) {
  const g = new Generator(p, cfg)
  let { logits } = g.prefill(encodeIds(TOKENIZER, prompt))
  const out: number[] = []
  for (let i = 0; i < max; i++) {
    const { probs } = samplingProbs(logits, { temperature: 0, topK: 0, topP: 1 })
    const id = probs.indexOf(1)
    out.push(id)
    if (id === END) break
    logits = g.decode(id).logits
  }
  return decode(TOKENIZER, out)
}

function train(t: Trainer, label: string) {
  const t0 = Date.now()
  while (!t.done) {
    t.step()
    if (t.losses.length % 200 === 0) console.log(label, t.losses.length, t.losses.at(-1)!.toFixed(3))
  }
  console.log(label, 'done in', ((Date.now() - t0) / 1000).toFixed(1), 's')
  return t
}

const STEPS = Number(process.env.STEPS ?? 1200)
const base = train(new Trainer({ cfg, stage: 'pretrain', steps: STEPS, lr: 0.01, seed: 1 }), 'pretrain')
const chat = train(new Trainer({ cfg, stage: 'sft', steps: STEPS, lr: 0.005, seed: 2, start: base.params }), 'sft')
console.log('params', countParams(base.params))

const prompts = [
  ' the dog ate the',
  ' the bird',
  chatTemplate(SYSTEM_PROMPTS.full, 'what did the fish eat?'),
  chatTemplate(SYSTEM_PROMPTS.short, 'what did the fish eat?'),
  chatTemplate(SYSTEM_PROMPTS.full, 'where did the dog sleep?'),
  chatTemplate(SYSTEM_PROMPTS.short, 'where did the bird sit?'),
]
for (const p of prompts) console.log(JSON.stringify(p), '\n  BASE →', greedy(base.params, p), '\n  CHAT →', greedy(chat.params, p))
let ok = 0
for (const c of CHATS) if (greedy(chat.params, c.prompt) === c.answer) ok++
console.log(`chat accuracy ${ok}/${CHATS.length}`)

const meta = { vocab: TOKENIZER.vocab, config: cfg }
writeFileSync('src/model/pretrained/base.json', JSON.stringify({ ...meta, losses: base.losses.filter((_, i) => i % 5 === 0).map((l) => +l.toFixed(3)), params: serialize(base.params) }))
writeFileSync('src/model/pretrained/chat.json', JSON.stringify({ ...meta, losses: chat.losses.filter((_, i) => i % 5 === 0).map((l) => +l.toFixed(3)), params: serialize(chat.params) }))
