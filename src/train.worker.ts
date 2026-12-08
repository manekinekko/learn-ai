/// <reference lib="webworker" />
// Trains a brand-new model in the background so the page stays responsive.
import { softmax } from './model/generate'
import { CONFIG, forward, serialize } from './model/model'
import { pca2 } from './model/pca'
import { encodeIds, SPACE, TOKENIZER } from './model/tokenizer'
import { Trainer } from './model/training'
import { PREVIEW_PROMPTS, STORY_WORDS } from './model/corpus'

const cfg = { ...CONFIG, vocab: TOKENIZER.vocab.length }
const WORD_IDS = STORY_WORDS.filter((w) => w.length > 1).map((w) => TOKENIZER.ids.get(SPACE + w)!).filter((i) => i !== undefined)

export type WorkerIn =
  | { type: 'start'; steps: number; lr: number; seed: number }
  | { type: 'pause' }
  | { type: 'resume' }
  | { type: 'stop' }

export type WorkerOut =
  | {
      type: 'progress'
      step: number
      total: number
      losses: number[]
      lrs: number[]
      gradNorm: number
      previews: { prompt: string; top: { id: number; p: number }[] }[]
      map: { id: number; x: number; y: number }[]
    }
  | { type: 'done'; params: Record<string, number[][]>; losses: number[] }

let trainer: Trainer | null = null
let paused = false
let sent = 0

function snapshot(): WorkerOut {
  const t = trainer!
  const previews = PREVIEW_PROMPTS.map((prompt) => {
    const { logits } = forward(t.params, cfg, encodeIds(TOKENIZER, prompt))
    const p = softmax(logits.row(logits.rows - 1))
    const top = p
      .map((v, id) => ({ id, p: v }))
      .sort((a, b) => b.p - a.p)
      .slice(0, 3)
    return { prompt, top }
  })
  const xy = pca2(WORD_IDS.map((i) => t.params.tok_emb.row(i)))
  const out: WorkerOut = {
    type: 'progress',
    step: t.losses.length,
    total: t.o.steps,
    losses: t.losses.slice(sent),
    lrs: t.lrs.slice(sent),
    gradNorm: t.opt.lastNorm,
    previews,
    map: WORD_IDS.map((id, k) => ({ id, x: xy[k][0], y: xy[k][1] })),
  }
  sent = t.losses.length
  return out
}

function loop() {
  if (!trainer || paused) return
  const end = Date.now() + 40
  while (!trainer.done && Date.now() < end) trainer.step()
  postMessage(snapshot())
  if (trainer.done) {
    postMessage({ type: 'done', params: serialize(trainer.params), losses: trainer.losses } satisfies WorkerOut)
    return
  }
  setTimeout(loop, 0)
}

onmessage = (e: MessageEvent<WorkerIn>) => {
  const m = e.data
  if (m.type === 'start') {
    trainer = new Trainer({ cfg, stage: 'pretrain', steps: m.steps, lr: m.lr, seed: m.seed })
    paused = false
    sent = 0
    postMessage(snapshot())
    setTimeout(loop, 0)
  } else if (m.type === 'pause') paused = true
  else if (m.type === 'resume') {
    paused = false
    loop()
  } else if (m.type === 'stop') trainer = null
}
