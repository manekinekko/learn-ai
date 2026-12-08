import { ArrowRight, Pause, Play, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { goTo } from '../App'
import { Term } from '../components/Term'
import { LineChart, pct } from '../components/viz'
import { STORIES } from '../model/corpus'
import { deserialize } from '../model/model'
import { showToken, TOKENIZER } from '../model/tokenizer'
import { PARAM_COUNT, useModels } from '../store'
import type { WorkerIn, WorkerOut } from '../train.worker'
import './train.css'

type Progress = Extract<WorkerOut, { type: 'progress' }>
type Status = 'idle' | 'running' | 'paused' | 'done'

const STEP_OPTIONS = [300, 800, 1500]
const LR_OPTIONS = [0.001, 0.003, 0.01, 0.03, 0.1]

export function TrainLab() {
  const { models, setYours } = useModels()
  const worker = useRef<Worker | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [steps, setSteps] = useState(800)
  const [lrIndex, setLrIndex] = useState(2)
  const [seed, setSeed] = useState(7)
  const [losses, setLosses] = useState<number[]>([])
  const [lrs, setLrs] = useState<number[]>([])
  const [last, setLast] = useState<Progress | null>(null)

  useEffect(() => () => worker.current?.terminate(), [])

  const send = (m: WorkerIn) => worker.current?.postMessage(m)

  const start = () => {
    worker.current?.terminate()
    const w = new Worker(new URL('../train.worker.ts', import.meta.url), { type: 'module' })
    worker.current = w
    setLosses([])
    setLrs([])
    setLast(null)
    w.onmessage = (e: MessageEvent<WorkerOut>) => {
      const m = e.data
      if (m.type === 'progress') {
        setLosses((l) => [...l, ...m.losses])
        setLrs((l) => [...l, ...m.lrs])
        setLast(m)
      } else {
        setStatus('done')
        setYours({ params: deserialize(m.params), losses: m.losses })
      }
    }
    w.postMessage({ type: 'start', steps, lr: LR_OPTIONS[lrIndex], seed } satisfies WorkerIn)
    setStatus('running')
  }

  const reference = models.base!.losses // the shipped base model's loss, recorded every 5 steps
  const refSeries = reference.flatMap((l) => [l, l, l, l, l]).slice(0, Math.max(losses.length, 2))
  const smooth = losses.map((_, i) => {
    const w = losses.slice(Math.max(0, i - 9), i + 1)
    return w.reduce((a, b) => a + b, 0) / w.length
  })
  const progress = last ? last.step / last.total : 0
  const busy = status === 'running' || status === 'paused'

  return (
    <div className="page train">
      <section className="t-hero">
        <h1>Training lab: grow a model from nothing</h1>
        <p className="lede">
          Start with {PARAM_COUNT.toLocaleString('en')} random <Term id="parameter">dials</Term> that know nothing, show
          them {STORIES.length} pet sentences over and over, and watch them become a model that writes. This is real{' '}
          <Term id="training">training</Term>, happening right now in your browser.
        </p>
      </section>

      <div className="t-grid">
        <aside className="t-side">
          <div className="t-controls card">
            <h2>Settings</h2>
            <div className="t-field">
              <span className="label">
                <Term id="batch">Training steps</Term>
              </span>
              <div className="segmented" role="group" aria-label="Training steps">
                {STEP_OPTIONS.map((s) => (
                  <button key={s} aria-pressed={steps === s} onClick={() => setSteps(s)} disabled={busy}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <label className="t-field">
              <span className="slider-head">
                <Term id="learningRate">Step size</Term>
                <b className="num">{LR_OPTIONS[lrIndex]}</b>
              </span>
              <input
                type="range"
                min={0}
                max={LR_OPTIONS.length - 1}
                step={1}
                value={lrIndex}
                disabled={busy}
                onChange={(e) => setLrIndex(+e.target.value)}
              />
              <span className="slider-ends muted small">
                <span>tiny: slow</span>
                <span>huge: chaotic</span>
              </span>
            </label>
            <label className="t-field">
              <span className="slider-head">
                <span>Random starting dials (seed)</span>
                <b className="num">{seed}</b>
              </span>
              <input type="range" min={1} max={50} value={seed} disabled={busy} onChange={(e) => setSeed(+e.target.value)} />
            </label>
            <div className="t-buttons">
              {status === 'running' ? (
                <button
                  className="btn"
                  onClick={() => {
                    send({ type: 'pause' })
                    setStatus('paused')
                  }}
                >
                  <Pause /> Pause
                </button>
              ) : status === 'paused' ? (
                <button
                  className="btn read"
                  onClick={() => {
                    send({ type: 'resume' })
                    setStatus('running')
                  }}
                >
                  <Play /> Resume
                </button>
              ) : (
                <button className="btn read" onClick={start}>
                  <Play /> {status === 'done' ? 'Train a new one' : 'Start training'}
                </button>
              )}
              {busy && (
                <button
                  className="btn"
                  onClick={() => {
                    worker.current?.terminate()
                    setStatus('idle')
                  }}
                >
                  <RotateCcw /> Stop
                </button>
              )}
            </div>
            <div className="t-progress" aria-label="training progress">
              <span style={{ transform: `scaleX(${progress})` }} />
            </div>
            <p className="small num">
              step {last?.step ?? 0} / {last?.total ?? steps}
            </p>
            {status === 'done' && (
              <div className="t-done">
                <p>
                  Done! Your model is now available as <b>“Your model”</b> on the board.
                </p>
                <button className="btn primary" onClick={() => goTo('play')}>
                  Play with your model <ArrowRight />
                </button>
              </div>
            )}
          </div>

          <ol className="t-cycle card">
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
              <b>Nudge all {PARAM_COUNT.toLocaleString('en')} dials</b> a little (<Term id="optimizer">AdamW</Term>). Repeat.
            </li>
          </ol>
        </aside>

        <div className="t-main">
          <div className="t-chart card">
            <div className="t-chart-head">
              <h3>
                <Term id="loss">Wrongness</Term> going down
              </h3>
              <span className="legend">
                <i style={{ background: 'var(--read)' }} /> your model <i style={{ background: 'var(--board-line)' }} /> the
                shipped base model
              </span>
            </div>
            <LineChart
              series={
                losses.length > 1
                  ? [
                      { values: refSeries, color: 'var(--board-line)', label: 'reference' },
                      { values: smooth, color: 'var(--read)', label: 'loss' },
                    ]
                  : []
              }
              height={220}
              yMax={Math.ceil(Math.max(5, ...smooth.slice(0, 5)))}
              yLabel="loss"
              xLabel="training steps →"
            />
            <p className="muted small">
              Blind guessing among {TOKENIZER.vocab.length} pieces would score about{' '}
              {Math.log(TOKENIZER.vocab.length).toFixed(1)}; random dials start even worse. It never reaches 0, because
              many sentences really do have several possible next words.
            </p>
          </div>

          <div className="t-watch card">
            <h3>Watch it learn: its top guesses right now</h3>
            {!last && <p className="muted">Press “Start training”. Before any step, the guesses are random noise.</p>}
            {last && (
              <table className="watch">
                <tbody>
                  {last.previews.map((pv) => (
                    <tr key={pv.prompt}>
                      <th scope="row">{pv.prompt} …</th>
                      {pv.top.map((t) => (
                        <td key={t.id}>
                          <span className="guess-chip">
                            {showToken(TOKENIZER.vocab[t.id])} <span className="num">{pct(t.p)}</span>
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="t-two">
            <div className="t-map card">
              <h3>
                The <Term id="embedding">meaning map</Term> organising itself
              </h3>
              <EmbeddingMap points={last?.map ?? []} />
              <p className="muted small">
                <span className="key-dot g-a" /> animals <span className="key-dot g-f" /> food{' '}
                <span className="key-dot g-v" /> actions <span className="key-dot g-p" /> places. Similar words drift
                together as training goes on, though nobody told the model they were similar.
              </p>
            </div>
            <div className="t-lr card">
              <h3>
                The <Term id="learningRate">step size schedule</Term>
              </h3>
              <LineChart
                series={[{ values: lrs, color: 'var(--think)', label: 'learning rate' }]}
                height={160}
                yMax={LR_OPTIONS[lrIndex]}
                xLabel="steps →"
              />
              <p className="muted small">
                Real LLM training does this too: small steps while warming up, big steps, then gradually smaller steps to
                settle in. Gradient size right now: <span className="num">{last ? last.gradNorm.toFixed(2) : '—'}</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const GROUPS: Record<string, string> = {
  cat: 'a', dog: 'a', bird: 'a', fish: 'a', mouse: 'f', bone: 'f', seed: 'f', worm: 'f',
  sat: 'v', slept: 'v', chased: 'v', ate: 'v', ran: 'v', flew: 'v', swam: 'v',
  mat: 'p', rug: 'p', bed: 'p', nest: 'p', tree: 'p', water: 'p', sky: 'p', house: 'p', park: 'p',
}

function EmbeddingMap({ points }: { points: { id: number; x: number; y: number }[] }) {
  if (!points.length) return <div className="map-empty muted">The map appears when training starts.</div>
  const xs = points.map((p) => p.x)
  const ys = points.map((p) => p.y)
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  return (
    <svg className="emap" viewBox="0 0 400 260" role="img" aria-label="embedding map">
      {points.map((p) => {
        const word = TOKENIZER.vocab[p.id].slice(1)
        const x = ((p.x - x0) / (x1 - x0 || 1)) * 340 + 20
        const y = ((p.y - y0) / (y1 - y0 || 1)) * 220 + 20
        return (
          <g key={p.id} className={`emap-pt g-${GROUPS[word] ?? 'o'}`} style={{ transform: `translate(${x}px, ${y}px)` }}>
            <circle r={5} />
            <text x={8} y={4}>
              {word}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
