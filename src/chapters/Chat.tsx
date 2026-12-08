import { ArrowRight, MessageSquare, RotateCcw, Sparkles, ThumbsUp } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { goTo } from '../App'
import { Term } from '../components/Term'
import { Bars, Tile } from '../components/viz'
import { useI18n } from '../i18n'
import { ANIMAL_NAMES, CHATS, chatTemplate, SAMPLE_QUESTIONS, STORIES, SYSTEM_PROMPTS, type SystemStyle } from '../model/corpus'
import { generate } from '../model/generate'
import type { Params } from '../model/model'
import { decode, encode, encodeIds, showToken, TOKENIZER } from '../model/tokenizer'
import { answerLogProb, chatExample, PreferenceTrainer } from '../model/training'
import { CFG, useModels } from '../store'
import { ContextWindowLab, HallucinationLab, RagLab, ToolCallingLab } from './ChatLabs'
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
  const { t } = useI18n()
  const [style, setStyle] = useState<SystemStyle>('full')
  const [question, setQuestion] = useState(SAMPLE_QUESTIONS[0])
  const prompt = chatTemplate(SYSTEM_PROMPTS[style], question)

  return (
    <div className="page chat">
      <section className="c-hero">
        <h1>{t.chat.title}</h1>
        <p className="lede">{t.chat.lede()}</p>
      </section>

      <section className="c-section">
        <header className="c-head">
          <div>
            <h2>{t.chat.templateTitle}</h2>
            <p className="muted">{t.chat.templateIntro()}</p>
          </div>
        </header>
        <QuestionPicker style={style} setStyle={setStyle} question={question} setQuestion={setQuestion} />
        <TemplateView prompt={prompt} style={style} question={question} />
      </section>

      <section className="c-section">
        <header className="c-head">
          <div>
            <h2>{t.chat.versusTitle}</h2>
            <p className="muted">{t.chat.versusIntro(CHATS.length)}</p>
          </div>
        </header>
        <BaseVsChat prompt={prompt} />
      </section>

      <section className="c-section">
        <header className="c-head">
          <div>
            <h2>{t.chat.stagesTitle}</h2>
            <p className="muted">{t.chat.stagesIntro}</p>
          </div>
        </header>
        <Stages />
      </section>

      <section className="c-section">
        <header className="c-head">
          <div>
            <h2>{t.chat.prefTitle}</h2>
            <p className="muted">{t.chat.prefIntro()}</p>
          </div>
        </header>
        <PreferenceLab />
      </section>

      <section className="c-section">
        <header className="c-head">
          <div>
            <h2>{t.chat.hallucTitle}</h2>
            <p className="muted">{t.chat.hallucIntro()}</p>
          </div>
        </header>
        <HallucinationLab />
      </section>

      <section className="c-section">
        <header className="c-head">
          <div>
            <h2>{t.chat.ctxTitle}</h2>
            <p className="muted">{t.chat.ctxIntro(CFG.context)}</p>
          </div>
        </header>
        <ContextWindowLab />
      </section>

      <section className="c-section">
        <header className="c-head">
          <div>
            <h2>{t.chat.ragTitle}</h2>
            <p className="muted">{t.chat.ragIntro()}</p>
          </div>
        </header>
        <RagLab />
      </section>

      <section className="c-section">
        <header className="c-head">
          <div>
            <h2>{t.chat.toolTitle}</h2>
            <p className="muted">{t.chat.toolIntro()}</p>
          </div>
        </header>
        <ToolCallingLab />
      </section>

      <section className="c-section">
        <header className="c-head">
          <div>
            <h2>{t.chat.extrasTitle}</h2>
            <p className="muted">{t.chat.extrasIntro}</p>
          </div>
        </header>
        <ul className="extras">
          <li>
            <h3>{t.chat.extras.scale.title}</h3>
            <p>{t.chat.extras.scale.body(STORIES.length)}</p>
          </li>
          <li>
            <h3>{t.chat.extras.moe.title}</h3>
            <p>{t.chat.extras.moe.body()}</p>
          </li>
          <li>
            <h3>{t.chat.extras.reasoning.title}</h3>
            <p>{t.chat.extras.reasoning.body()}</p>
          </li>
          <li>
            <h3>{t.chat.extras.tools.title}</h3>
            <p>{t.chat.extras.tools.body()}</p>
          </li>
          <li>
            <h3>{t.chat.extras.media.title}</h3>
            <p>{t.chat.extras.media.body()}</p>
          </li>
          <li>
            <h3>{t.chat.extras.safety.title}</h3>
            <p>{t.chat.extras.safety.body()}</p>
          </li>
        </ul>
        <div className="b-next">
          <button className="btn primary" onClick={() => goTo('train')}>
            {t.chat.trainCta} <ArrowRight />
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
  const { lang, t } = useI18n()
  return (
    <div className="picker card">
      <div className="picker-field">
        <span className="label">{t.chat.sysLabel()}</span>
        <div className="segmented" role="group" aria-label={t.chat.sysAria}>
          {(Object.keys(SYSTEM_PROMPTS) as SystemStyle[]).map((s) => (
            <button key={s} type="button" aria-pressed={style === s} onClick={() => setStyle(s)}>
              “{SYSTEM_PROMPTS[s]}”
            </button>
          ))}
        </div>
      </div>
      <label className="picker-field">
        <span className="label">{t.chat.yourQuestion}</span>
        <select value={question} onChange={(e) => setQuestion(e.target.value)}>
          {ANIMAL_NAMES.map((a) => (
            <optgroup key={a} label={t.chat.animals[a]}>
              {SAMPLE_QUESTIONS.filter((q) => q.includes(` ${a} `)).map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      {lang !== 'en' && <p className="muted small picker-note">{t.common.englishOnly}</p>}
    </div>
  )
}

function TemplateView({ prompt, style, question }: { prompt: string; style: SystemStyle; question: string }) {
  const { t } = useI18n()
  const { tokens } = encode(TOKENIZER, prompt)
  return (
    <div className="template">
      <div className="bubbles card">
        <p className="label">{t.chat.whatYouSee}</p>
        <div className="bubble-sys">
          <MessageSquare /> {t.chat.appInstructions(SYSTEM_PROMPTS[style])}
        </div>
        <div className="bubble-user">{question}</div>
        <div className="bubble-bot typing" aria-label={t.chat.typingAria}>
          <span />
          <span />
          <span />
        </div>
      </div>
      <ArrowRight className="template-arrow" aria-hidden />
      <div className="flat card">
        <p className="label">{t.chat.modelSees(tokens.length)}</p>
        <div className="flat-tiles">
          {tokens.map((t, i) => (
            <Tile key={i} text={t.text} id={t.id} />
          ))}
          <span className="flat-q">?</span>
        </div>
        <p className="muted small">{t.chat.continueNote()}</p>
      </div>
    </div>
  )
}

function BaseVsChat({ prompt }: { prompt: string }) {
  const { t } = useI18n()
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
        <Reply key={`${r.id}-${run}-${prompt}`} label={t.common.models[r.id]} ids={r.out} kind={r.id} />
      ))}
      <button className="btn" onClick={() => setRun((x) => x + 1)}>
        <RotateCcw /> {t.chat.replay}
      </button>
    </div>
  )
}

function Reply({ label, ids, kind }: { label: string; ids: number[]; kind: 'base' | 'chat' }) {
  const { t } = useI18n()
  const shown = useStream(ids)
  const done = shown.length === ids.length
  const stopped = ids.at(-1) === END
  return (
    <div className={`reply card ${kind}`}>
      <p className="reply-head">
        <b>{label}</b>
        <span className="muted small">
          {kind === 'base' ? t.chat.baseSub : t.chat.chatSub}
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
              <ThumbsUp /> {t.chat.answered()}
            </>
          ) : (
            <>{t.chat.cutOff(ids.length)}</>
          )}
        </p>
      )}
    </div>
  )
}

function Stages() {
  const { t } = useI18n()
  const st = t.chat.stages
  const sft = CHATS[1]
  const ex = chatExample(sft.prompt, sft.answer)
  return (
    <ol className="tstages">
      <li className="tstage">
        <span className="tstage-num">1</span>
        <h3>
          <Term id="pretraining">{st.preTerm}</Term>
        </h3>
        <p>{st.preBody}</p>
        <p className="tstage-data">{st.preOurs(STORIES.length, STORIES[0])}</p>
        <p className="tstage-data">{st.preReal()}</p>
      </li>
      <li className="tstage">
        <span className="tstage-num">2</span>
        <h3>
          <Term id="sft">{st.sftTerm}</Term>
        </h3>
        <p>{st.sftBody()}</p>
        <div className="mask-row">
          {ex.ids.slice(1).map((id, i) => (
            <span key={i} className={`mask-tok ${ex.weights[i] ? 'graded' : ''}`}>
              {showToken(TOKENIZER.vocab[id])}
            </span>
          ))}
        </div>
        <p className="tstage-data">{st.sftData(CHATS.length)}</p>
      </li>
      <li className="tstage">
        <span className="tstage-num">3</span>
        <h3>
          <Term id="preference">{st.prefTerm}</Term>
        </h3>
        <p>{st.prefBody()}</p>
        <p className="tstage-data">{st.prefData()}</p>
      </li>
    </ol>
  )
}

function PreferenceLab() {
  const { t } = useI18n()
  const tp = t.chat.pref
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
          <span className="label">{tp.question}</span>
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
        <p className="label">{tp.which}</p>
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
            {tp.nudging(step)}
          </p>
        )}
        <button className="btn small" onClick={reset} disabled={!tuned}>
          <RotateCcw /> {tp.undo}
        </button>
      </div>
      <div className="pref-result card">
        <p className="label">{tp.chanceLabel}</p>
        <Bars
          items={[
            { key: 'a0', label: tp.aBefore, value: before[0], muted: true },
            { key: 'a1', label: tp.aNow, value: now[0], highlight: chosen === a },
            { key: 'b0', label: tp.bBefore, value: before[1], muted: true },
            { key: 'b1', label: tp.bNow, value: now[1], highlight: chosen === b },
          ]}
          max={1}
          color="var(--attend)"
        />
        <div className="pref-now">
          <span className="label">
            <Sparkles /> {tp.askNow}
          </span>
          <p className="pref-answer">{nowAnswer}</p>
        </div>
        <p className="muted small">{tp.realNote}</p>
      </div>
    </div>
  )
}
