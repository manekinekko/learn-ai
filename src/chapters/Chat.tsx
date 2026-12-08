import { ArrowRight, MessageSquare, RotateCcw, Sparkles, ThumbsUp } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { goTo } from '../App'
import { Term } from '../components/Term'
import { Bars, Tile } from '../components/viz'
import { ANIMAL_NAMES, CHATS, chatTemplate, SAMPLE_QUESTIONS, STORIES, SYSTEM_PROMPTS, type SystemStyle } from '../model/corpus'
import { generate } from '../model/generate'
import type { Params } from '../model/model'
import { decode, encode, encodeIds, showToken, TOKENIZER } from '../model/tokenizer'
import { answerLogProb, chatExample, PreferenceTrainer } from '../model/training'
import { CFG, useModels } from '../store'
import './chat.css'

const END = TOKENIZER.ids.get('<end>')!

/** Reveal a list of tokens one by one, like a chat app streaming its reply. */
function useStream(ids: number[], speed = 140) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setN((x) => (x >= ids.length ? x : x + 1)), speed)
    return () => clearInterval(t)
  }, [ids, speed])
  return ids.slice(0, n)
}

const answerText = (ids: number[]) =>
  decode(
    TOKENIZER,
    ids.filter((i) => i !== END),
  ).trim()

export function ChatChapter() {
  const [style, setStyle] = useState<SystemStyle>('full')
  const [question, setQuestion] = useState(SAMPLE_QUESTIONS[0])
  const prompt = chatTemplate(SYSTEM_PROMPTS[style], question)

  return (
    <div className="page chat">
      <section className="c-hero">
        <h1>How chat assistants are made</h1>
        <p className="lede">
          ChatGPT, Claude, Gemini and Copilot are the same next-piece guesser you met on the board, plus two
          ingredients: the conversation is <b>formatted as one long text</b>, and the model gets <b>extra training</b> to
          play the assistant’s part. Here is each ingredient, live.
        </p>
      </section>

      <section className="c-section">
        <header className="c-head">
          <div>
            <h2>The chat is secretly one long text</h2>
            <p className="muted">
              Bubbles are for humans. Before the model sees anything, the app glues the conversation into a single text
              using a <Term id="chatTemplate">script format</Term> with <Term id="specialToken">stage directions</Term>.
            </p>
          </div>
        </header>
        <QuestionPicker style={style} setStyle={setStyle} question={question} setQuestion={setQuestion} />
        <TemplateView prompt={prompt} style={style} question={question} />
      </section>

      <section className="c-section">
        <header className="c-head">
          <div>
            <h2>Same brain, different upbringing</h2>
            <p className="muted">
              Both models share the same blueprint. The <Term id="baseModel">raw text-continuer</Term> only read
              stories. The chat model then studied {CHATS.length} example conversations (
              <Term id="sft">learning to be an assistant</Term>). Both get the exact text above. Change the question or
              the instructions and watch the replies change.
            </p>
          </div>
        </header>
        <BaseVsChat prompt={prompt} />
      </section>

      <section className="c-section">
        <header className="c-head">
          <div>
            <h2>Three stages of training</h2>
            <p className="muted">Every modern chat assistant is trained in roughly these three stages.</p>
          </div>
        </header>
        <Stages />
      </section>

      <section className="c-section">
        <header className="c-head">
          <div>
            <h2>Teach it your taste: preference tuning, live</h2>
            <p className="muted">
              Stage 3 in action. The model shows two answers, you pick the one you prefer, and the model is nudged
              towards it with <Term id="preference">DPO</Term>, a method used on real chat models.
            </p>
          </div>
        </header>
        <PreferenceLab />
      </section>

      <section className="c-section">
        <header className="c-head">
          <div>
            <h2>What big assistants add on top</h2>
            <p className="muted">
              Everything above works the same way at scale. Frontier assistants add a few more layers, all built from
              the same next-piece game.
            </p>
          </div>
        </header>
        <ul className="extras">
          <li>
            <h3>Far more of everything</h3>
            <p>
              Trillions of training pieces instead of {STORIES.length} sentences, many more <Term id="layer">floors</Term>,
              and a <Term id="context">short-term memory</Term> of hundreds of thousands of pieces, so whole books fit in
              one conversation.
            </p>
          </li>
          <li>
            <h3>Thinking before answering</h3>
            <p>
              “Reasoning” models first write scratch notes, then the answer. The notes are ordinary pieces, generated lap
              by lap; they simply give the model more laps to work things out.
            </p>
          </li>
          <li>
            <h3>Using tools</h3>
            <p>
              To search the web or run code, the model writes a specially formatted request in its reply. The app runs
              it, pastes the result back into the text, and the model continues from there.
            </p>
          </li>
          <li>
            <h3>Pictures and sound</h3>
            <p>
              Images and audio are cut into patches, turned into <Term id="embedding">meaning numbers</Term> too, and
              placed in the same stream as the text pieces.
            </p>
          </li>
          <li>
            <h3>Safety training</h3>
            <p>
              More <Term id="preference">preference tuning</Term> and rules in the{' '}
              <Term id="systemPrompt">behind-the-scenes instructions</Term> teach the model to refuse harmful requests
              and admit uncertainty. It is still only shifting chances, which is why{' '}
              <Term id="hallucination">confident nonsense</Term> can still happen.
            </p>
          </li>
        </ul>
        <div className="b-next">
          <button className="btn primary" onClick={() => goTo('train')}>
            Train a model yourself <ArrowRight />
          </button>
        </div>
      </section>
    </div>
  )
}

function QuestionPicker({
  style,
  setStyle,
  question,
  setQuestion,
}: {
  style: SystemStyle
  setStyle: (s: SystemStyle) => void
  question: string
  setQuestion: (q: string) => void
}) {
  return (
    <div className="picker card">
      <div className="picker-field">
        <span className="label">
          <Term id="systemPrompt">Behind-the-scenes instructions</Term>, written by the app maker
        </span>
        <div className="segmented" role="group" aria-label="System prompt">
          {(Object.keys(SYSTEM_PROMPTS) as SystemStyle[]).map((s) => (
            <button key={s} type="button" aria-pressed={style === s} onClick={() => setStyle(s)}>
              “{SYSTEM_PROMPTS[s]}”
            </button>
          ))}
        </div>
      </div>
      <label className="picker-field">
        <span className="label">Your question</span>
        <select value={question} onChange={(e) => setQuestion(e.target.value)}>
          {ANIMAL_NAMES.map((a) => (
            <optgroup key={a} label={a}>
              {SAMPLE_QUESTIONS.filter((q) => q.includes(` ${a} `)).map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
    </div>
  )
}

function TemplateView({ prompt, style, question }: { prompt: string; style: SystemStyle; question: string }) {
  const { tokens } = encode(TOKENIZER, prompt)
  return (
    <div className="template">
      <div className="bubbles card">
        <p className="label">What you see</p>
        <div className="bubble-sys">
          <MessageSquare /> App instructions: “{SYSTEM_PROMPTS[style]}”
        </div>
        <div className="bubble-user">{question}</div>
        <div className="bubble-bot typing" aria-label="assistant is typing">
          <span />
          <span />
          <span />
        </div>
      </div>
      <ArrowRight className="template-arrow" aria-hidden />
      <div className="flat card">
        <p className="label">What the model sees: {tokens.length} pieces</p>
        <div className="flat-tiles">
          {tokens.map((t, i) => (
            <Tile key={i} text={t.text} id={t.id} />
          ))}
          <span className="flat-q">?</span>
        </div>
        <p className="muted small">
          The model’s only job: continue this text. Whatever it writes after <code>&lt;bot&gt;</code> becomes the reply,
          and the app stops as soon as it writes <code>&lt;end&gt;</code>.
        </p>
      </div>
    </div>
  )
}

function BaseVsChat({ prompt }: { prompt: string }) {
  const { models } = useModels()
  const [run, setRun] = useState(0)
  const results = useMemo(() => {
    const ids = encodeIds(TOKENIZER, prompt)
    return (['base', 'chat'] as const).map((id) => ({
      id,
      out: generate(models[id]!.params, CFG, ids, { max: 14, stop: [END] }),
    }))
  }, [prompt, models])
  return (
    <div className="versus">
      {results.map((r) => (
        <Reply key={`${r.id}-${run}-${prompt}`} label={r.id === 'base' ? 'Base model' : 'Chat model'} ids={r.out} kind={r.id} />
      ))}
      <button className="btn" onClick={() => setRun((x) => x + 1)}>
        <RotateCcw /> Replay
      </button>
    </div>
  )
}

function Reply({ label, ids, kind }: { label: string; ids: number[]; kind: 'base' | 'chat' }) {
  const shown = useStream(ids)
  const done = shown.length === ids.length
  const stopped = ids.at(-1) === END
  return (
    <div className={`reply card ${kind}`}>
      <p className="reply-head">
        <b>{label}</b>
        <span className="muted small">
          {kind === 'base' ? 'pre-trained on stories only' : 'pre-trained, then fine-tuned on chats'}
        </span>
      </p>
      <div className="reply-tiles" aria-live="polite">
        {shown.map((id, i) => (
          <Tile key={i} text={TOKENIZER.vocab[id]} state={i === shown.length - 1 && !done ? 'new' : undefined} />
        ))}
        {!done && <span className="tray-caret" aria-hidden />}
      </div>
      {done && (
        <p className={`reply-verdict ${stopped ? 'ok' : ''}`}>
          {stopped ? (
            <>
              <ThumbsUp /> Answered, then wrote <code>&lt;end&gt;</code>, so the app stopped.
            </>
          ) : (
            <>
              It never learned the chat format, so it continues the text like a story and never says it is done. The app
              cut it off after {ids.length} pieces.
            </>
          )}
        </p>
      )}
    </div>
  )
}

function Stages() {
  const sft = CHATS[1]
  const ex = chatExample(sft.prompt, sft.answer)
  return (
    <ol className="tstages">
      <li className="tstage">
        <span className="tstage-num">1</span>
        <h3>
          <Term id="pretraining">Reading everything</Term>
        </h3>
        <p>Guess the next piece of ordinary text, over and over. The model learns words, grammar and facts.</p>
        <p className="tstage-data">
          <b>Ours:</b> {STORIES.length} pet sentences, like “{STORIES[0]}”
        </p>
        <p className="tstage-data">
          <b>Real:</b> trillions of pieces of web pages, books and code, for weeks on thousands of GPUs.
        </p>
      </li>
      <li className="tstage">
        <span className="tstage-num">2</span>
        <h3>
          <Term id="sft">Learning to be an assistant</Term>
        </h3>
        <p>
          Same training, but on example conversations, and <Term id="lossMask">only the answer is graded</Term>{' '}
          (highlighted):
        </p>
        <div className="mask-row">
          {ex.ids.slice(1).map((id, i) => (
            <span key={i} className={`mask-tok ${ex.weights[i] ? 'graded' : ''}`}>
              {showToken(TOKENIZER.vocab[id])}
            </span>
          ))}
        </div>
        <p className="tstage-data">
          <b>Ours:</b> {CHATS.length} conversations. <b>Real:</b> hundreds of thousands or more, many written or checked
          by people.
        </p>
      </li>
      <li className="tstage">
        <span className="tstage-num">3</span>
        <h3>
          <Term id="preference">Learning what people prefer</Term>
        </h3>
        <p>
          People compare two answers and pick the better one. The model is nudged toward the winners, measured against a{' '}
          <Term id="referenceModel">frozen “before” copy</Term> so it doesn’t drift too far.
        </p>
        <p className="tstage-data">
          <b>Ours:</b> your clicks, just below. <b>Real:</b> very large numbers of comparisons (RLHF, DPO and similar).
        </p>
      </li>
    </ol>
  )
}

function PreferenceLab() {
  const { models } = useModels()
  const chatParams = models.chat!.params
  const [question, setQuestion] = useState('where did the cat sleep?')
  const prompt = chatTemplate(SYSTEM_PROMPTS.full, question)
  const [tuned, setTuned] = useState<Params | null>(null)
  const [trainer, setTrainer] = useState<PreferenceTrainer | null>(null)
  const [step, setStep] = useState(0)
  const [chosen, setChosen] = useState<string | null>(null)
  const params = tuned ?? chatParams

  // Answer A: what the chat model says. Answer B: a plausible alternative, borrowed from
  // its answer about another animal (e.g. the dog's sleeping place, said about the cat).
  const [a, b] = useMemo(() => {
    const ask = (q: string) =>
      ' ' + answerText(generate(chatParams, CFG, encodeIds(TOKENIZER, chatTemplate(SYSTEM_PROMPTS.full, q)), { max: 12, stop: [END] }))
    const text = ask(question)
    const animal = ANIMAL_NAMES.find((n) => question.includes(` ${n} `))!
    const alt = ANIMAL_NAMES.map((other) => ask(question.replace(` ${animal} `, ` ${other} `)).replaceAll(` ${other} `, ` ${animal} `)).find(
      (t) => t !== text,
    )
    return [`${text}<end>`, `${alt ?? text.replace(/\w+\.$/, 'rug.')}<end>`]
  }, [chatParams, question])

  const chance = (p: Params, ans: string) => Math.exp(answerLogProb(p, CFG, prompt, ans).data[0])
  const before = [chance(chatParams, a), chance(chatParams, b)]
  const now = [chance(params, a), chance(params, b)]
  const nowAnswer = useMemo(
    () => answerText(generate(params, CFG, encodeIds(TOKENIZER, prompt), { max: 12, stop: [END] })),
    [params, prompt],
  )

  useEffect(() => {
    if (!trainer || !chosen || step >= 16) return
    const t = setTimeout(() => {
      trainer.step(prompt, chosen, chosen === a ? b : a, 0.0007)
      setTuned({ ...trainer.params })
      setStep((s) => s + 1)
    }, 140)
    return () => clearTimeout(t)
  }, [trainer, chosen, step, a, b, prompt])

  const reset = () => {
    setTuned(null)
    setTrainer(null)
    setChosen(null)
    setStep(0)
  }
  const pickAnswer = (ans: string) => {
    setTrainer(new PreferenceTrainer(params, CFG, 0.5))
    setChosen(ans)
    setStep(0)
  }

  return (
    <div className="pref">
      <div className="pref-pick card">
        <label className="picker-field">
          <span className="label">Question</span>
          <select
            value={question}
            onChange={(e) => {
              setQuestion(e.target.value)
              reset()
            }}
          >
            {SAMPLE_QUESTIONS.map((q) => (
              <option key={q}>{q}</option>
            ))}
          </select>
        </label>
        <p className="label">Which answer do you prefer? Try picking the “wrong” one to see how far people can steer a model.</p>
        <div className="pref-options">
          {[a, b].map((ans, i) => (
            <button key={ans} className={`pref-option ${chosen === ans ? 'chosen' : ''}`} onClick={() => pickAnswer(ans)}>
              <span className="pref-letter">{i === 0 ? 'A' : 'B'}</span>
              <span>{ans.replace('<end>', '').trim()}</span>
            </button>
          ))}
        </div>
        {chosen && (
          <p className="small" aria-live="polite">
            Nudging: step <b className="num">{step}</b> of 16. Each step makes your pick more likely and the other less
            likely, compared with the frozen copy.
          </p>
        )}
        <button className="btn small" onClick={reset} disabled={!tuned}>
          <RotateCcw /> Undo tuning
        </button>
      </div>
      <div className="pref-result card">
        <p className="label">Chance the model writes each exact answer</p>
        <Bars
          items={[
            { key: 'a0', label: 'A before', value: before[0], muted: true },
            { key: 'a1', label: 'A now', value: now[0], highlight: chosen === a },
            { key: 'b0', label: 'B before', value: before[1], muted: true },
            { key: 'b1', label: 'B now', value: now[1], highlight: chosen === b },
          ]}
          max={1}
          color="var(--attend)"
        />
        <div className="pref-now">
          <span className="label">
            <Sparkles /> Ask it now and it answers:
          </span>
          <p className="pref-answer">{nowAnswer}</p>
        </div>
      </div>
    </div>
  )
}
