import { ArrowRight, RotateCcw, Shuffle, StepForward, Zap } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { goTo } from '../App'
import { Term } from '../components/Term'
import { Bars, LineChart, pct } from '../components/viz'
import { softmax } from '../model/generate'
import { topN } from '../model/inspect'
import { forward } from '../model/model'
import { encodeIds, showToken, SPACE, TOKENIZER } from '../model/tokenizer'
import { CFG, PARAM_COUNT, useModels } from '../store'
import './basics.css'

export function Basics() {
  return (
    <div className="page basics">
      <section className="b-hero">
        <h1>
          An LLM is a very well-read <span className="hl-word">guesser</span>.
        </h1>
        <p className="lede">
          ChatGPT, Claude, Gemini and Copilot all run on a <Term id="llm">text-predicting program</Term>. Strip away the
          chat window and one skill remains: given some text, guess what comes next. Try it below. This is a real model,
          running in your browser.
        </p>
        <Autocomplete />
      </section>

      <section className="b-section">
        <div className="b-intro">
          <h2>The smallest language model: three dials</h2>
          <p>
            Before the big machine, let’s build the tiniest possible one. It has exactly three{' '}
            <Term id="parameter">learned numbers (dials)</Term>, one score for each word that might follow “the cat”.
            Learning means turning the dials until the model’s guesses match the examples it was shown.
          </p>
        </div>
        <ThreeDials />
      </section>

      <section className="b-section">
        <div className="b-intro">
          <h2>From 3 dials to billions</h2>
          <p>
            The three-dial model has one fatal flaw: it can only ever answer “what comes after <em>the cat</em>?”. A real
            LLM must handle <em>any</em> text. So instead of storing one score per word, it <b>computes</b> the scores
            from the text, with a chain of steps called a <Term id="transformer">transformer</Term>. Those steps are full
            of dials too: lots of them.
          </p>
        </div>
        <ScaleChart />
      </section>

      <section className="b-section">
        <div className="b-intro">
          <h2>Five rules of the game</h2>
          <p>Everything in this app, and inside GPT, Claude or Gemini, follows from these five rules.</p>
        </div>
        <ol className="rules">
          <li>
            <span className="rule-num">1</span>
            <div>
              <h3>Text becomes numbers</h3>
              <p>
                The text is cut into <Term id="token">text pieces</Term>, and every piece is swapped for a list of{' '}
                <Term id="embedding">meaning numbers</Term>. Models never see letters.
              </p>
            </div>
          </li>
          <li>
            <span className="rule-num">2</span>
            <div>
              <h3>The model is one big calculation full of dials</h3>
              <p>
                Multiply, add, compare, repeat: <Term id="layer">floors</Term> of <Term id="attention">looking back</Term>{' '}
                and <Term id="ffn">thinking</Term>, every step using learned dials. There are no hand-written rules or
                databases inside.
              </p>
            </div>
          </li>
          <li>
            <span className="rule-num">3</span>
            <div>
              <h3>Out comes a chance for every possible next piece</h3>
              <p>
                Not one answer: a <Term id="probability">chance</Term> for every piece in its{' '}
                <Term id="vocabulary">dictionary</Term>. Then one piece is <Term id="sampling">picked</Term>.
              </p>
            </div>
          </li>
          <li>
            <span className="rule-num">4</span>
            <div>
              <h3>Writing is guessing on repeat</h3>
              <p>
                The picked piece is added to the text and the whole game runs again,{' '}
                <Term id="autoregressive">one piece at a time</Term>, until a <Term id="stopToken">“done” signal</Term>.
              </p>
            </div>
          </li>
          <li>
            <span className="rule-num">5</span>
            <div>
              <h3>Learning is nudging dials, over and over</h3>
              <p>
                <Term id="training">Training</Term> shows the model real text, measures how <Term id="loss">wrong</Term>{' '}
                each guess was, and nudges every dial to be a little less wrong. Using the model afterwards (
                <Term id="inference">inference</Term>) changes nothing inside it.
              </p>
            </div>
          </li>
        </ol>
        <div className="b-next">
          <button className="btn primary" onClick={() => goTo('play')}>
            Watch a real one play, step by step <ArrowRight />
          </button>
          <button className="btn" onClick={() => goTo('chat')}>
            Or jump to how chat assistants work
          </button>
        </div>
      </section>
    </div>
  )
}

// ---------------------------------------------------------------- autocomplete
function Autocomplete() {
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
        Type anything. It only ever read short sentences about pets, so it knows pet words best.
      </label>
      <input id="ac" type="text" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} autoComplete="off" />
      <div className="ac-guesses" aria-live="polite">
        <span className="label">Its guesses for the next piece:</span>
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
      <p className="muted small">
        Click a guess to accept it and look at the new guesses. That loop, guess and append, is how every LLM writes.
        The <b>·</b> means “starts a new word”.
      </p>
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
        <p className="label">
          The <Term id="training" tech={false}>training</Term> examples: 7 sentences
        </p>
        <div className="dials-sentences">
          {DATA.map((w, i) => (
            <span key={i} className="sentence">
              the cat <b className={`w-${w}`}>{w}</b>
            </span>
          ))}
        </div>
        <p className="muted small">A perfect model would say: “sat” 4 times in 7, “ate” 2 in 7, “ran” 1 in 7.</p>
      </div>

      <div className="dials-machine card">
        <p className="label">
          The model: 3 dials → <Term id="softmax">scores → percentages</Term>
        </p>
        <div className="dials">
          {WORDS.map((w, i) => (
            <div key={w} className={`dial w-${w}`}>
              <Knob
                value={dials[i]}
                onChange={(v) => setDials((d) => d.map((x, j) => (j === i ? v : x)))}
                label={`dial for “${w}”`}
              />
              <span className="dial-word">{w}</span>
              <span className="num dial-val">{dials[i].toFixed(2)}</span>
              <span className={`nudge ${Math.abs(grads[i]) < 0.01 ? 'ok' : ''}`}>
                {Math.abs(grads[i]) < 0.01 ? 'just right' : grads[i] > 0 ? 'turn down' : 'turn up'}
              </span>
            </div>
          ))}
        </div>
        <p className="muted small">Drag a knob up or down (or focus it and use the arrow keys).</p>
        <Bars
          items={WORDS.map((w, i) => ({ key: w, label: `the cat ${w}`, value: probs[i], note: `target ${pct(FREQ[i])}` }))}
          max={1}
        />
      </div>

      <div className="dials-train card">
        <div className="loss-meter">
          <span className="label">
            <Term id="loss">Wrongness score</Term>
          </span>
          <span className="loss-value num">{loss.toFixed(3)}</span>
          <span className="muted small">lowest possible: {BEST.toFixed(3)}</span>
          <div className="loss-track">
            <span className="loss-fill" style={{ transform: `scaleX(${Math.min(1, (loss - BEST) / 2.5)})` }} />
          </div>
        </div>
        <p className="small">
          Turn the dials yourself, or let <Term id="gradientDescent">walking downhill</Term> do it: each nudge reads the{' '}
          <Term id="gradient">which-way hint</Term> under every dial and turns it a little that way.
        </p>
        <div className="dials-buttons">
          <button className="btn" onClick={step}>
            <StepForward /> One nudge
          </button>
          <button className="btn read" onClick={() => setRunning(true)} disabled={running}>
            <Zap /> Train (60 nudges)
          </button>
          <button
            className="btn"
            onClick={() => {
              setDials(WORDS.map(() => Math.round((Math.random() * 6 - 3) * 10) / 10))
              setHistory([])
            }}
          >
            <Shuffle /> Scramble
          </button>
          <button
            className="btn"
            onClick={() => {
              setDials([0, 0, 0])
              setHistory([])
            }}
          >
            <RotateCcw /> Reset
          </button>
        </div>
        {history.length > 1 && (
          <LineChart
            series={[{ values: history, color: 'var(--read)', label: 'loss' }]}
            height={120}
            yLabel="wrongness over nudges"
            xLabel="nudges →"
          />
        )}
        <p className="muted small">
          That is the whole idea of training. A real LLM does exactly this with billions of dials and trillions of
          examples.
        </p>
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
  { name: 'Three-dial model', params: 3 },
  { name: 'Our tiny LLM', params: PARAM_COUNT },
  { name: 'GPT-2 (2019)', params: 1.5e9 },
  { name: 'GPT-3 (2020)', params: 175e9 },
]

function ScaleChart() {
  const max = Math.log10(SCALE.at(-1)!.params)
  return (
    <div className="scale card">
      <p className="label">Number of dials (parameters). Each grid line is 10× more than the one before.</p>
      <ul className="scale-bars">
        {SCALE.map((s) => (
          <li key={s.name}>
            <span className="scale-name">{s.name}</span>
            <span className="scale-track">
              {Array.from({ length: Math.ceil(max) }).map((_, i) => (
                <span key={i} className="scale-grid" style={{ left: `${((i + 1) / max) * 100}%` }} />
              ))}
              <span className="scale-fill" style={{ width: `${Math.max(1.5, (Math.log10(s.params) / max) * 100)}%` }} />
            </span>
            <span className="scale-num num">{s.params.toLocaleString('en')}</span>
          </li>
        ))}
      </ul>
      <p className="muted small">
        Newer frontier models (GPT-4 and later, Claude, Gemini) don’t publish their sizes; public estimates run from
        hundreds of billions to trillions of dials. The recipe is the one you can play with in this app:{' '}
        <Term id="token" tech={false}>
          pieces
        </Term>{' '}
        → <Term id="embedding" tech={false}>meaning numbers</Term> → <Term id="layer" tech={false}>floors</Term> →{' '}
        <Term id="logits" tech={false}>scores</Term> → <Term id="sampling" tech={false}>pick</Term>.
      </p>
    </div>
  )
}
