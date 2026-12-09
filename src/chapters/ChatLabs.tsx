import { ChevronLeft, ChevronRight, Plus, RotateCcw, Search, Wrench } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Term } from '../components/Term'
import { Bars, Tile } from '../components/viz'
import { useI18n } from '../i18n'
import { chatTemplate, SYSTEM_PROMPTS } from '../model/corpus'
import { generate, softmax } from '../model/generate'
import { topN } from '../model/inspect'
import { cosineSimilarity, embedSentence } from '../model/labs'
import { forward } from '../model/model'
import { decode, encode, encodeIds, showToken, TOKENIZER } from '../model/tokenizer'
import { CFG, useModels } from '../store'

const END = TOKENIZER.ids.get('<end>')!

const answerText = (ids: number[]) =>
  decode(
    TOKENIZER,
    ids.filter((i) => i !== END),
  ).trim()

// ---------------------------------------------------------------- Hallucination lab
const UNKNOWN_QUESTIONS = ['what did the dragon eat?', 'where did the robot sleep?', 'what did the panda chase?']

export function HallucinationLab() {
  const { models } = useModels()
  const { lang, t } = useI18n()
  const th = t.chat.halluc
  const chatParams = models.chat!.params
  const [question, setQuestion] = useState(UNKNOWN_QUESTIONS[0])

  const prompt = chatTemplate(SYSTEM_PROMPTS.full, question)
  const { tokens } = useMemo(() => encode(TOKENIZER, prompt), [prompt])
  const promptIds = useMemo(() => tokens.map((x) => x.id), [tokens])

  const { replyIds, topProbs } = useMemo(() => {
    const out = generate(chatParams, CFG, promptIds, { max: 12, stop: [END] })
    // Inspect the real probabilities for the very first generated token.
    const { logits } = forward(chatParams, CFG, promptIds.slice(-CFG.context))
    const probs = softmax(logits.row(logits.rows - 1))
    return { replyIds: out, topProbs: topN(probs, 5) }
  }, [chatParams, promptIds])

  const questionTokens = useMemo(() => encode(TOKENIZER, question).tokens, [question])

  return (
    <div className="lab-grid">
      <div className="card lab-card">
        <div className="picker-field">
          <span className="label">{th.pickLabel}</span>
          <div className="lab-chips">
            {UNKNOWN_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                className={`btn small ${question === q ? 'primary' : ''}`}
                onClick={() => setQuestion(q)}
              >
                {q}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            aria-label={th.inputAria}
            spellCheck={false}
          />
          {lang !== 'en' && <p className="muted small">{t.common.englishOnly}</p>}
        </div>

        <p className="label">{th.splitLabel(questionTokens.length)}</p>
        <div className="flat-tiles">
          {questionTokens.map((tk, i) => (
            <Tile key={i} text={tk.text} id={tk.id} state={tk.text.length === 1 && tk.text !== '?' ? 'focus' : undefined} />
          ))}
        </div>
        <p className="muted small">{th.splitNote}</p>
      </div>

      <div className="card lab-card">
        <p className="label">{th.replyLabel}</p>
        <p className="pref-answer">{answerText(replyIds)}</p>
        <p className="label">{th.probsLabel}</p>
        <Bars
          items={topProbs.map((g, idx) => ({
            key: g.i,
            label: showToken(TOKENIZER.vocab[g.i]),
            value: g.p,
            highlight: idx === 0,
          }))}
          max={1}
          color="var(--think)"
        />
        <p className="muted small">{th.whyNote()}</p>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- Context window lab
const TURNS = [
  { q: 'what did the cat eat?', a: 'the cat ate the mouse.' },
  { q: 'where did the dog sleep?', a: 'the dog slept on the rug.' },
  { q: 'where did the bird sit?', a: 'the bird sat in the tree.' },
  { q: 'what did the fish eat?', a: 'the fish ate the worm.' },
]

export function ContextWindowLab() {
  const { models } = useModels()
  const { t } = useI18n()
  const tc = t.chat.ctxLab
  const chatParams = models.chat!.params
  const [turns, setTurns] = useState(2)

  // Flatten the selected turns into one stream, ending with the latest user question waiting for <bot>.
  const fullText = useMemo(() => {
    const parts = [`<sys> ${SYSTEM_PROMPTS.full}`]
    for (let i = 0; i < turns; i++) {
      const turn = TURNS[i]
      if (i < turns - 1) parts.push(`<user> ${turn.q}<bot> ${turn.a}<end>`)
      else parts.push(`<user> ${turn.q}<bot>`)
    }
    return parts.join('')
  }, [turns])

  const allTokens = useMemo(() => encode(TOKENIZER, fullText).tokens, [fullText])
  const droppedCount = Math.max(0, allTokens.length - CFG.context)
  const visibleIds = useMemo(() => allTokens.slice(-CFG.context).map((x) => x.id), [allTokens])
  const reply = useMemo(
    () => answerText(generate(chatParams, CFG, visibleIds, { max: 12, stop: [END] })),
    [chatParams, visibleIds],
  )

  return (
    <div className="card lab-card">
      <div className="lab-bar">
        <div className="lab-bar-actions">
          <button className="btn small" onClick={() => setTurns((n) => Math.max(1, n - 1))} disabled={turns <= 1}>
            <RotateCcw /> {tc.fewer}
          </button>
          <button className="btn small primary" onClick={() => setTurns((n) => Math.min(TURNS.length, n + 1))} disabled={turns >= TURNS.length}>
            <Plus /> {tc.addTurn}
          </button>
        </div>
        <span className="num small">
          {tc.count(allTokens.length, CFG.context, droppedCount)}
        </span>
      </div>

      <div className="flat-tiles">
        {allTokens.map((tk, i) => {
          const dropped = i < droppedCount
          return (
            <Tile
              key={i}
              text={tk.text}
              state={dropped ? 'unknown' : i === droppedCount && droppedCount > 0 ? 'focus' : undefined}
              title={dropped ? tc.droppedTitle : undefined}
            />
          )
        })}
      </div>

      <div className="ctx-footer">
        <p className="small">
          {droppedCount > 0 ? tc.overflowNote(droppedCount) : tc.fitsNote(CFG.context)}
        </p>
        <div className="ctx-reply">
          <span className="label">{tc.replyLabel}</span>
          <span className="ctx-reply-text">{reply}</span>
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- RAG & semantic search lab
const NOTES = [
  'the cat ate the mouse.',
  'the dog slept on the rug.',
  'the bird sat in the tree.',
  'the fish ate the worm.',
]

const RAG_QUERIES = ['the fish ate', 'the dog slept', 'the bird sat', 'the cat ate']

export function RagLab() {
  const { models } = useModels()
  const { lang, t } = useI18n()
  const tr = t.chat.ragLab
  const chatParams = models.chat!.params
  const [query, setQuery] = useState(RAG_QUERIES[0])

  const ranked = useMemo(() => {
    const qv = embedSentence(chatParams, query)
    return NOTES.map((note) => ({
      note,
      score: cosineSimilarity(qv, embedSentence(chatParams, note)),
    })).sort((a, b) => b.score - a.score)
  }, [chatParams, query])

  const best = ranked[0]
  const augmentedPrompt = `${best.note} ${query}`
  const continuation = useMemo(() => {
    const ids = encodeIds(TOKENIZER, augmentedPrompt)
    const out = generate(models.base!.params, CFG, ids, { max: 6, stop: [TOKENIZER.ids.get('.')!] })
    return decode(TOKENIZER, out).trim()
  }, [models.base, augmentedPrompt])

  return (
    <div className="lab-grid">
      <div className="card lab-card">
        <div className="picker-field">
          <span className="label">
            <Search size={14} style={{ verticalAlign: '-2px', marginRight: 4 }} />
            {tr.queryLabel}
          </span>
          <div className="lab-chips">
            {RAG_QUERIES.map((q) => (
              <button
                key={q}
                type="button"
                className={`btn small ${query === q ? 'primary' : ''}`}
                onClick={() => setQuery(q)}
              >
                {q}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={tr.queryLabel}
            spellCheck={false}
          />
          {lang !== 'en' && <p className="muted small">{t.common.englishOnly}</p>}
        </div>

        <p className="label">{tr.scoresLabel()}</p>
        <Bars
          mode="signed"
          items={ranked.map((r, i) => ({
            key: r.note,
            label: r.note,
            value: r.score,
            highlight: i === 0,
            note: i === 0 ? tr.topMatch : undefined,
          }))}
          max={1}
        />
      </div>

      <div className="card lab-card">
        <p className="label">{tr.injectedLabel}</p>
        <div className="rag-box">
          <span className="rag-note">{best.note}</span>{' '}
          <span className="rag-query">{query}</span>{' '}
          <span className="rag-out">{continuation}</span>
        </div>
        <p className="muted small">{tr.howNote()}</p>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- Tool calling & AI agents lab
interface ToolScenario {
  id: 'pet' | 'calc'
  user: string
  call: string
  result: string
  final: string
}

const TOOL_SCENARIOS: ToolScenario[] = [
  {
    id: 'pet',
    user: 'what does a hamster eat?',
    call: 'lookup_pet(animal="hamster")',
    result: 'hamster: seeds and carrots',
    final: 'a hamster eats seeds and carrots.',
  },
  {
    id: 'calc',
    user: 'what is 17 times 24?',
    call: 'calculator(expr="17 * 24")',
    result: '408',
    final: '17 times 24 is 408.',
  },
]

export function ToolCallingLab() {
  const { t } = useI18n()
  const tt = t.chat.toolLab
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [step, setStep] = useState(0) // 0..3
  const sc = TOOL_SCENARIOS[scenarioIdx]

  const segments = useMemo(
    () => [
      { tag: '<user>', text: sc.user, kind: 'user' as const },
      { tag: '<tool_call>', text: sc.call, kind: 'call' as const },
      { tag: '<tool_result>', text: sc.result, kind: 'result' as const },
      { tag: '<bot>', text: sc.final, kind: 'bot' as const },
    ],
    [sc],
  )

  const visibleSegments = segments.slice(0, step + 1)
  const tokenCount = useMemo(
    () => visibleSegments.reduce((n, seg) => n + encode(TOKENIZER, seg.text).tokens.length + 1, 0),
    [visibleSegments],
  )

  return (
    <div className="card lab-card">
      <div className="lab-bar">
        <div className="segmented" role="group" aria-label={tt.scenarioAria}>
          {TOOL_SCENARIOS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={scenarioIdx === i}
              onClick={() => {
                setScenarioIdx(i)
                setStep(0)
              }}
            >
              {tt.scenarios[s.id]}
            </button>
          ))}
        </div>
        <div className="lab-bar-actions">
          <button className="btn small" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
            <ChevronLeft /> {t.play.back}
          </button>
          <button className="btn small primary" onClick={() => setStep((s) => Math.min(3, s + 1))} disabled={step === 3}>
            {tt.nextStep} <ChevronRight />
          </button>
        </div>
      </div>

      <ol className="tool-steps">
        {tt.steps.map((label, i) => (
          <li key={i} className={i === step ? 'active' : i < step ? 'done' : ''}>
            <button type="button" onClick={() => setStep(i)}>
              <span className="tool-step-num">{i + 1}</span>
              <span>{label}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="tool-stream" aria-live="polite">
        {visibleSegments.map((seg, i) => (
          <div key={seg.tag} className={`tool-seg kind-${seg.kind} ${i === step ? 'now' : ''}`}>
            <span className="tool-tag">{seg.tag}</span>
            <span className="tool-text">{seg.text}</span>
          </div>
        ))}
      </div>

      <div className="tool-foot">
        <p className="small">
          <Wrench size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
          {tt.stepNotes[step]()}
        </p>
        <span className="num muted small">{tt.streamTokens(tokenCount)}</span>
      </div>
      <p className="muted small">
        <Term id="toolCalling" />: {tt.note}
      </p>
    </div>
  )
}
