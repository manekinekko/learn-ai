import { ArrowRight, RotateCcw, Shuffle, StepForward, Zap } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { goTo } from '../App'
import { Term } from '../components/Term'
import { fmtNum, useI18n } from '../i18n'
import { Bars, LineChart, pct } from '../components/viz'
import { softmax } from '../model/generate'
import { topN } from '../model/inspect'
import { forward } from '../model/model'
import { encodeIds, showToken, SPACE, TOKENIZER } from '../model/tokenizer'
import { CFG, PARAM_COUNT, useModels } from '../store'
import './basics.css'

export function Basics() {
  const { t } = useI18n()
  return (
    <div className="page basics">
      <section className="b-hero">
        <div className="b-hero-copy">
          <h1>{t.basics.heroTitle()}</h1>
          <p className="lede">{t.basics.heroLede()}</p>
        </div>
        <Autocomplete />
      </section>

      <section className="b-section">
        <div className="b-intro">
          <h2>{t.basics.dialsTitle}</h2>
          <p>{t.basics.dialsIntro()}</p>
        </div>
        <ThreeDials />
      </section>

      <section className="b-section">
        <div className="b-intro">
          <h2>{t.basics.scaleTitle}</h2>
          <p>{t.basics.scaleIntro()}</p>
        </div>
        <ScaleChart />
      </section>

      <section className="b-section">
        <div className="b-intro">
          <h2>{t.basics.rulesTitle}</h2>
          <p>{t.basics.rulesIntro}</p>
        </div>
        <ol className="rules">
          {t.basics.rules.map((rule, i) => (
            <li key={i}>
              <span className="rule-num">{i + 1}</span>
              <div>
                <h3>{rule.title}</h3>
                <p>{rule.body()}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="b-next">
          <button className="btn primary" onClick={() => goTo('play')}>
            {t.basics.nextPlay} <ArrowRight />
          </button>
          <button className="btn" onClick={() => goTo('chat')}>
            {t.basics.nextChat}
          </button>
        </div>
      </section>
    </div>
  )
}

// ---------------------------------------------------------------- autocomplete
function Autocomplete() {
  const { lang, t } = useI18n()
  const { models } = useModels()
  const base = models.base!
  const [text, setText] = useState('the cat')
  const guesses = useMemo(() => {
    const ids = encodeIds(TOKENIZER, text)
    if (!ids.length) return []
    const { logits } = forward(base.params, CFG, ids.slice(-CFG.context))
    return topN(softmax(logits.row(logits.rows - 1)), 4)
  }, [text, base])
  return (
    <div className="autocomplete card">
      <label htmlFor="ac" className="label">
        {lang === 'en' ? t.basics.acLabel : t.common.englishOnly}
      </label>
      <input id="ac" type="text" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} autoComplete="off" />
      <div className="ac-guesses" aria-live="polite">
        <span className="label">{t.basics.acGuesses}</span>
        {guesses.map((g) => (
          <button
            key={g.i}
            className="ac-chip"
            onClick={() => setText((t) => t.replace(/\s+$/, '') + TOKENIZER.vocab[g.i].replace(SPACE, ' '))}
          >
            <b>{showToken(TOKENIZER.vocab[g.i])}</b>
            <span className="num">{pct(g.p)}</span>
            <span className="ac-bar" style={{ transform: `scaleX(${g.p})` }} />
          </button>
        ))}
      </div>
      <p className="muted small">{t.basics.acHint()}</p>
    </div>
  )
}

// ---------------------------------------------------------------- three dials
const WORDS = ['sat', 'ate', 'ran'] as const
const DATA = ['sat', 'sat', 'sat', 'sat', 'ate', 'ate', 'ran'] as const
const FREQ = WORDS.map((w) => DATA.filter((d) => d === w).length / DATA.length)
const lossOf = (p: number[]) => -DATA.reduce((s, d) => s + Math.log(p[WORDS.indexOf(d)] + 1e-12), 0) / DATA.length
const BEST = lossOf(FREQ)
const LR = 0.6

function ThreeDials() {
  const { t } = useI18n()
  const [dials, setDials] = useState([0, 0, 0])
  const [history, setHistory] = useState<number[]>([])
  const [running, setRunning] = useState(false)
  const probs = softmax(dials)
  const loss = lossOf(probs)
  const grads = probs.map((p, i) => p - FREQ[i]) // how the loss changes if this dial goes up

  const step = () =>
    setDials((d) => {
      const p = softmax(d)
      const next = d.map((v, i) => v - LR * (p[i] - FREQ[i]))
      setHistory((h) => [...h, lossOf(softmax(next))].slice(-120))
      return next
    })

  const timer = useRef(0)
  useEffect(() => {
    if (!running) return
    let n = 0
    const tick = () => {
      step()
      if (++n < 60) timer.current = window.setTimeout(tick, 60)
      else setRunning(false)
    }
    tick()
    return () => clearTimeout(timer.current)
  }, [running])

  return (
    <div className="dials-lab">
      <div className="dials-data card">
        <p className="label">{t.basics.dialsExamples()}</p>
        <div className="dials-sentences">
          {DATA.map((w, i) => (
            <span key={i} className="sentence">
              the cat <b className={`w-${w}`}>{w}</b>
            </span>
          ))}
        </div>
        <p className="muted small">{t.basics.dialsPerfect}</p>
      </div>

      <div className="dials-machine card">
        <p className="label">{t.basics.dialsMachine()}</p>
        <div className="dials">
          {WORDS.map((w, i) => (
            <div key={w} className={`dial w-${w}`}>
              <Knob
                value={dials[i]}
                onChange={(v) => setDials((d) => d.map((x, j) => (j === i ? v : x)))}
                label={t.basics.dialAria(w)}
              />
              <span className="dial-word">{w}</span>
              <span className="num dial-val">{dials[i].toFixed(2)}</span>
              <span className={`nudge ${Math.abs(grads[i]) < 0.01 ? 'ok' : ''}`}>
                {Math.abs(grads[i]) < 0.01 ? t.basics.justRight : grads[i] > 0 ? t.basics.turnDown : t.basics.turnUp}
              </span>
            </div>
          ))}
        </div>
        <p className="muted small">{t.basics.dragHint}</p>
        <Bars
          items={WORDS.map((w, i) => ({ key: w, label: `the cat ${w}`, value: probs[i], note: t.basics.target(pct(FREQ[i])) }))}
          max={1}
        />
      </div>

      <div className="dials-train card">
        <div className="loss-meter">
          <span className="label">
            <Term id="loss">{t.basics.lossLabel}</Term>
          </span>
          <span className="loss-value num">{loss.toFixed(3)}</span>
          <span className="muted small">{t.basics.lowest(BEST.toFixed(3))}</span>
          <div className="loss-track">
            <span className="loss-fill" style={{ transform: `scaleX(${Math.min(1, (loss - BEST) / 2.5)})` }} />
          </div>
        </div>
        <p className="small">{t.basics.trainHint()}</p>
        <div className="dials-buttons">
          <button className="btn" onClick={step}>
            <StepForward /> {t.basics.oneNudge}
          </button>
          <button className="btn read" onClick={() => setRunning(true)} disabled={running}>
            <Zap /> {t.basics.train60}
          </button>
          <button
            className="btn"
            onClick={() => {
              setDials(WORDS.map(() => Math.round((Math.random() * 6 - 3) * 10) / 10))
              setHistory([])
            }}
          >
            <Shuffle /> {t.basics.scramble}
          </button>
          <button
            className="btn"
            onClick={() => {
              setDials([0, 0, 0])
              setHistory([])
            }}
          >
            <RotateCcw /> {t.basics.reset}
          </button>
        </div>
        {history.length > 1 && (
          <LineChart
            series={[{ values: history, color: 'var(--read)', label: 'loss' }]}
            height={120}
            yLabel={t.basics.chartY}
            xLabel={t.basics.chartX}
          />
        )}
        <p className="muted small">{t.basics.dialsOutro}</p>
      </div>
    </div>
  )
}

/** A rotary knob: drag up/down or use arrow keys. Range −4…4. */
function Knob({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  const clamp = (v: number) => Math.max(-4, Math.min(4, Math.round(v * 100) / 100))
  const angle = (value / 4) * 135
  const drag = useRef<{ y: number; v: number } | null>(null)
  return (
    <div
      className="knob"
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={-4}
      aria-valuemax={4}
      aria-valuenow={+value.toFixed(2)}
      onPointerDown={(e) => {
        e.preventDefault() // no text selection while dragging
        e.currentTarget.focus()
        e.currentTarget.setPointerCapture(e.pointerId)
        drag.current = { y: e.clientY, v: value }
      }}
      onPointerMove={(e) => {
        if (drag.current) onChange(clamp(drag.current.v + (drag.current.y - e.clientY) / 30))
      }}
      onPointerUp={() => (drag.current = null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
          e.preventDefault()
          onChange(clamp(value + 0.2))
        }
        if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
          e.preventDefault()
          onChange(clamp(value - 0.2))
        }
      }}
    >
      <svg viewBox="0 0 80 80" aria-hidden>
        <path d="M 14 62 A 34 34 0 1 1 66 62" className="knob-arc" />
        <g transform={`rotate(${angle} 40 40)`}>
          <circle cx="40" cy="40" r="24" className="knob-body" />
          <line x1="40" y1="40" x2="40" y2="20" className="knob-tick" />
        </g>
      </svg>
    </div>
  )
}

// ---------------------------------------------------------------- scale
const SCALE = [
  { id: 'three', params: 3 },
  { id: 'ours', params: PARAM_COUNT },
  { id: 'GPT-2 XL (2019)', params: 1.5e9 },
  { id: 'GPT-3 (2020)', params: 175e9 },
  // total parameters of a mixture-of-experts model (49B used per token): arXiv 2606.19348
  { id: 'DeepSeek-V4-Pro (2026)', params: 1.6e12 },
]

function ScaleChart() {
  const { lang, t } = useI18n()
  const name = (id: string) => (id === 'three' ? t.basics.scaleThree : id === 'ours' ? t.basics.scaleOurs : id)
  const max = Math.log10(SCALE.at(-1)!.params)
  return (
    <div className="scale card">
      <p className="label">{t.basics.scaleLabel}</p>
      <ul className="scale-bars">
        {SCALE.map((s) => (
          <li key={s.id}>
            <span className="scale-name">{name(s.id)}</span>
            <span className="scale-track">
              {Array.from({ length: Math.ceil(max) }).map((_, i) => (
                <span key={i} className="scale-grid" style={{ left: `${((i + 1) / max) * 100}%` }} />
              ))}
              <span className="scale-fill" style={{ width: `${Math.max(1.5, (Math.log10(s.params) / max) * 100)}%` }} />
            </span>
            <span className="scale-num num">{fmtNum(s.params, lang)}</span>
          </li>
        ))}
      </ul>
      <p className="muted small">{t.basics.scaleOutro()}</p>
    </div>
  )
}
