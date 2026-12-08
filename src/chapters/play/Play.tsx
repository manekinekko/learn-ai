import { ChevronDown, ChevronLeft, ChevronRight, FastForward, Play as PlayIcon, RotateCcw, Square } from 'lucide-react'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Term } from '../../components/Term'
import { Tile } from '../../components/viz'
import { DEFAULT_SAMPLING, Generator, pick, samplingProbs, type SampleSettings } from '../../model/generate'
import { traceToRecords, type PosRecord } from '../../model/inspect'
import { encode, TOKENIZER } from '../../model/tokenizer'
import { chatTemplate, SYSTEM_PROMPTS } from '../../model/corpus'
import { CFG, PARAM_COUNT, useModels, type ModelId } from '../../store'
import { STAGES, StagePanel, type Lap } from './stages'
import './play.css'

const END = TOKENIZER.ids.get('<end>')!
const PERIOD = TOKENIZER.ids.get('.')!

const EXAMPLES: Record<ModelId, string[]> = {
  base: ['the dog', 'the bird ate the', 'a fish swam in the', 'the cat chased the'],
  chat: [
    chatTemplate(SYSTEM_PROMPTS.full, 'what did the dog eat?'),
    chatTemplate(SYSTEM_PROMPTS.short, 'where did the bird sit?'),
  ],
  yours: ['the dog', 'the bird ate the'],
}

/** Sorted slices so the spinner and the picker agree on where each token sits. */
export function wheelOrder(probs: number[]) {
  return probs
    .map((p, i) => ({ p, i }))
    .filter((s) => s.p > 0)
    .sort((a, b) => b.p - a.p)
}

export function Play() {
  const { models } = useModels()
  const [modelId, setModelId] = useState<ModelId>('base')
  const model = models[modelId] ?? models.base!
  const [prompt, setPrompt] = useState(EXAMPLES.base[0])
  const [draft, setDraft] = useState(EXAMPLES.base[0])
  const [stage, setStage] = useState(0)
  const [lap, setLap] = useState<Lap | null>(null)
  const [sampling, setSampling] = useState<SampleSettings>(DEFAULT_SAMPLING)
  const [auto, setAuto] = useState<'off' | 'lap' | 'all'>('off')
  const gen = useRef<Generator | null>(null)

  // (Re)read the prompt: tokenize + prefill.
  const start = useCallback(
    (text: string) => {
      const { tokens, dropped } = encode(TOKENIZER, text)
      const ids = tokens.map((t) => t.id)
      if (!ids.length) return
      const g = new Generator(model.params, CFG)
      gen.current = g
      const { trace, logits } = g.prefill(ids)
      setLap({
        number: 1,
        records: traceToRecords(trace),
        promptLength: Math.min(ids.length, CFG.context),
        generated: [],
        logits,
        spin: null,
        dropped,
        tokens,
        prefill: true,
        truncated: ids.length > CFG.context,
      })
      setStage(0)
    },
    [model],
  )

  useEffect(() => {
    start(prompt)
  }, [prompt, start])

  const probs = useMemo(() => (lap ? samplingProbs(lap.logits, sampling) : null), [lap, sampling])

  const spin = useCallback(() => {
    if (!lap || !probs) return lap?.spin ?? null
    const r = Math.random()
    const order = wheelOrder(probs.probs)
    const k = pick(
      order.map((o) => o.p),
      r,
    )
    const s = { r, id: order[k].i }
    setLap({ ...lap, spin: s })
    return s
  }, [lap, probs])

  const finished = !!lap?.generated.length && [END].includes(lap.generated.at(-1)!)
  const contextFull = !!lap && lap.records.length >= CFG.context

  const nextLap = useCallback(() => {
    if (!lap || !gen.current) return
    const chosen = lap.spin?.id
    if (chosen === undefined) return
    const { trace, logits } = gen.current.decode(chosen)
    const fresh = traceToRecords(trace)
    const rebuilt = trace.startPos === 0 // context was full: the window slid
    setLap({
      ...lap,
      number: lap.number + 1,
      records: rebuilt ? fresh : [...lap.records, ...fresh],
      generated: [...lap.generated, chosen],
      logits,
      spin: null,
      prefill: false,
    })
    setStage(1)
  }, [lap])

  const go = useCallback(
    (dir: 1 | -1) => {
      if (!lap) return
      if (dir === -1) return setStage((s) => Math.max(0, s - 1))
      if (stage === 8 && !lap.spin) spin()
      if (stage === STAGES.length - 1) {
        if (!finished) nextLap()
        return
      }
      setStage((s) => Math.min(STAGES.length - 1, s + 1))
    },
    [lap, stage, spin, nextLap, finished],
  )

  // Auto-play: walk the squares on a timer.
  useEffect(() => {
    if (auto === 'off' || !lap) return
    if (finished || (auto === 'lap' && stage === STAGES.length - 1)) {
      setAuto('off')
      return
    }
    const sentenceDone = modelId !== 'chat' && lap.generated.at(-1) === PERIOD
    if (auto === 'all' && (sentenceDone || (stage === STAGES.length - 1 && lap.generated.length >= 24))) {
      setAuto('off')
      return
    }
    const fast = auto === 'all'
    const delay = stage === 8 ? (fast ? 900 : 2600) : fast ? 260 : 1300
    const t = setTimeout(() => go(1), delay)
    return () => clearTimeout(t)
  }, [auto, stage, lap, go, finished, modelId])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (el instanceof Element && el.closest('input, textarea, select, [role=dialog]')) return
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  const switchModel = (id: ModelId) => {
    setModelId(id)
    const ex = EXAMPLES[id][0]
    setDraft(ex)
    setPrompt(ex)
  }

  const promptForm = (
    <form
      className="promptbar"
      onSubmit={(e) => {
        e.preventDefault()
        setAuto('off')
        if (draft === prompt) start(draft)
        else setPrompt(draft)
      }}
    >
      <label htmlFor="prompt" className="promptbar-label">
        Your text (<Term id="llm" tech={false}>prompt</Term>)
      </label>
      <input id="prompt" type="text" value={draft} onChange={(e) => setDraft(e.target.value)} autoComplete="off" spellCheck={false} />
      <button className="btn primary" type="submit">
        Start
      </button>
      <div className="examples">
        <span className="label">Try</span>
        {EXAMPLES[modelId].map((ex) => (
          <button
            key={ex}
            type="button"
            className="chip"
            onClick={() => {
              setDraft(ex)
              setPrompt(ex)
            }}
          >
            {ex.replace(/<sys>.*<user>/, '').replace('<bot>', ' →')}
          </button>
        ))}
      </div>
    </form>
  )

  return (
    <div className="page play">
      <header className="play-head">
        <h1>One lap per token</h1>
        <p className="play-sub">
          Each lap around this board writes one new <Term id="token">text piece</Term>, computed live by a real{' '}
          {PARAM_COUNT.toLocaleString('en')}-<Term id="parameter" tech={false}>
            dial
          </Term>{' '}
          <Term id="llm">LLM</Term> in your browser.
        </p>
        <div className="segmented" role="group" aria-label="Which model plays">
          {(['base', 'chat', 'yours'] as ModelId[]).map((id) =>
            models[id] ? (
              <button key={id} aria-pressed={modelId === id} onClick={() => switchModel(id)} title={models[id]!.name}>
                {id === 'base' ? 'Base model' : id === 'chat' ? 'Chat model' : 'Your model'}
              </button>
            ) : null,
          )}
        </div>
      </header>

      {lap && (
        <Board
          stage={stage}
          setStage={(s) => {
            if (s === 8 + 1 && !lap.spin) spin()
            setStage(s)
          }}
          lapNumber={lap.number}
          rim={promptForm}
        >
          <div className="center-top">
            <div className="controls">
              <button className="btn" onClick={() => go(-1)} disabled={stage === 0} aria-label="Previous square">
                <ChevronLeft /> Back
              </button>
              <button className="btn read" onClick={() => go(1)} disabled={finished && stage === STAGES.length - 1}>
                {stage === STAGES.length - 1 ? 'Next lap' : 'Next square'} <ChevronRight />
              </button>
              {auto === 'off' ? (
                <>
                  <button className="btn" onClick={() => setAuto('lap')} disabled={finished} title="Walk the pawn round this lap">
                    <PlayIcon /> Play lap
                  </button>
                  <button className="btn" onClick={() => setAuto('all')} disabled={finished || contextFull} title="Keep lapping until the text is finished">
                    <FastForward /> Write it all
                  </button>
                </>
              ) : (
                <button className="btn primary" onClick={() => setAuto('off')}>
                  <Square /> Pause
                </button>
              )}
              <button className="btn icon" onClick={() => start(prompt)} aria-label="Restart from the prompt" title="Restart from the prompt">
                <RotateCcw />
              </button>
            </div>
            <OutputTray lap={lap} />
          </div>
          <ScrollArea resetKey={`${stage}-${lap.number}`}>
            <StagePanel
              stage={stage}
              lap={lap}
              model={model}
              sampling={sampling}
              setSampling={setSampling}
              probs={probs!}
              onSpin={spin}
              onNextLap={nextLap}
              finished={finished}
            />
          </ScrollArea>
        </Board>
      )}
    </div>
  )
}

function OutputTray({ lap }: { lap: Lap }) {
  const prompt = lap.tokens.slice(-CFG.context)
  return (
    <div className="tray" aria-live="polite">
      <span className="label">Text so far</span>
      <div className="tray-tiles">
        {prompt.map((t, i) => (
          <Tile key={`p${i}`} text={t.text} />
        ))}
        {lap.generated.map((id, i) => (
          <Tile key={`g${i}`} text={TOKENIZER.vocab[id]} state={i === lap.generated.length - 1 ? 'new' : undefined} />
        ))}
        {lap.spin && <Tile text={TOKENIZER.vocab[lap.spin.id]} state="focus" title="picked, not added yet" />}
        <span className="tray-caret" aria-hidden />
      </div>
      <span className="label tray-count num">
        {lap.records.length}/{CFG.context} tokens in view
      </span>
    </div>
  )
}

/** The printed board: squares 1–5 across the top, 6–10 back along the bottom. */
function Board({
  stage,
  setStage,
  lapNumber,
  rim,
  children,
}: {
  stage: number
  setStage: (s: number) => void
  lapNumber: number
  rim: React.ReactNode
  children: React.ReactNode
}) {
  const boardRef = useRef<HTMLDivElement>(null)
  const squareRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [pawn, setPawn] = useState<{ x: number; y: number } | null>(null)
  const narrow = useMedia('(max-width: 860px)')

  const place = useCallback(() => {
    const b = boardRef.current?.getBoundingClientRect()
    const s = squareRefs.current[stage]?.getBoundingClientRect()
    if (!b || !s) return
    setPawn({ x: s.left - b.left + s.width - 30, y: s.top - b.top - 14 })
    if (narrow) {
      const el = squareRefs.current[stage]
      const strip = el?.parentElement
      if (el && strip)
        strip.scrollTo({
          left: el.getBoundingClientRect().left - strip.getBoundingClientRect().left + strip.scrollLeft - strip.clientWidth / 2 + el.clientWidth / 2,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        })
    }
  }, [stage, narrow])

  useLayoutEffect(() => {
    place()
  }, [place])
  useEffect(() => {
    const ro = new ResizeObserver(place)
    if (boardRef.current) ro.observe(boardRef.current)
    return () => ro.disconnect()
  }, [place])

  const square = (i: number) => {
    const s = STAGES[i]
    return (
      <button
        key={s.id}
        ref={(el) => {
          squareRefs.current[i] = el
        }}
        className={`square phase-${s.phase} ${i === stage ? 'here' : i < stage ? 'done' : ''}`}
        style={narrow ? undefined : { gridArea: `s${i}` }}
        onClick={() => setStage(i)}
        aria-current={i === stage ? 'step' : undefined}
      >
        <span className="square-band">{i === 0 && <span className="square-go">start</span>}</span>
        <span className="square-num">{i + 1}</span>
        <span className="square-name">{s.short}</span>
        <span className="square-tech">{s.tech}</span>
      </button>
    )
  }

  if (narrow)
    return (
      <div className="board narrow" ref={boardRef}>
        <div className="rim">
          {rim}
          <LapCounter n={lapNumber} />
        </div>
        <div className="strip">{STAGES.map((_, i) => square(i))}</div>
        <div className="board-center">{children}</div>
      </div>
    )

  return (
    <div className="board" ref={boardRef}>
      <div className="rim">
        {rim}
        <LapCounter n={lapNumber} />
      </div>
      <div className="track">
        {STAGES.map((_, i) => square(i))}
        <div className="track-arrow down" aria-hidden />
        <div className="track-arrow up" aria-hidden>
          <span>next lap</span>
        </div>
        <div className="board-center">{children}</div>
      </div>
      {pawn && (
        <div className="pawn" style={{ transform: `translate(${pawn.x}px, ${pawn.y}px)` }} aria-hidden>
          <svg viewBox="0 0 32 40">
            <circle cx="16" cy="10" r="7" />
            <path d="M6 37c0-9 4-15 10-15s10 6 10 15z" />
          </svg>
        </div>
      )}
    </div>
  )
}

/** The play area scrolls on desktop; show a cue whenever more content sits below. */
function ScrollArea({ children, resetKey }: { children: React.ReactNode; resetKey: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [more, setMore] = useState(false)
  const check = useCallback(() => {
    const el = ref.current
    if (el) setMore(el.scrollHeight - el.scrollTop - el.clientHeight > 24)
  }, [])
  useEffect(() => {
    ref.current?.scrollTo({ top: 0 })
    check()
    const ro = new ResizeObserver(check)
    if (ref.current) {
      ro.observe(ref.current)
      if (ref.current.firstElementChild) ro.observe(ref.current.firstElementChild)
    }
    return () => ro.disconnect()
  }, [resetKey, check])
  return (
    <div className="scroll-wrap">
      <div className={`stage-scroll ${more ? 'has-more' : ''}`} ref={ref} onScroll={check}>
        {children}
      </div>
      {more && (
        <button
          className="more-cue"
          onClick={() => ref.current?.scrollBy({ top: ref.current.clientHeight * 0.7, behavior: 'smooth' })}
        >
          More below <ChevronDown />
        </button>
      )}
    </div>
  )
}

function LapCounter({ n }: { n: number }) {
  return (
    <div className="lap-counter" aria-live="polite">
      <span className="label">Lap</span>
      <span className="lap-n" key={n}>
        {n}
      </span>
      <span className="lap-note">{n === 1 ? 'reading your text' : `${n - 1} piece${n > 2 ? 's' : ''} written`}</span>
    </div>
  )
}

function useMedia(query: string) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

export type { PosRecord }
