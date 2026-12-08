import { ArrowRight, Pause, Play, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { goTo } from '../App'
import { Term } from '../components/Term'
import { LineChart, pct } from '../components/viz'
import { fmtNum, useI18n } from '../i18n'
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
  const { lang, t } = useI18n()
  const tt = t.train
  const params = fmtNum(PARAM_COUNT, lang)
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
        <h1>{tt.title}</h1>
        <p className="lede">{tt.lede(params, STORIES.length)}</p>
      </section>

      <div className="t-grid">
        <aside className="t-side">
          <div className="t-controls card">
            <h2>{tt.settings}</h2>
            <div className="t-field">
              <span className="label">
                <Term id="batch">{tt.steps}</Term>
              </span>
              <div className="segmented" role="group" aria-label={tt.steps}>
                {STEP_OPTIONS.map((s) => (
                  <button key={s} aria-pressed={steps === s} onClick={() => setSteps(s)} disabled={busy}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <label className="t-field">
              <span className="slider-head">
                <Term id="learningRate">{tt.stepSize}</Term>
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
                <span>{tt.lrLow}</span>
                <span>{tt.lrHigh}</span>
              </span>
            </label>
            <label className="t-field">
              <span className="slider-head">
                <span>{tt.seed}</span>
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
                  <Pause /> {tt.pause}
                </button>
              ) : status === 'paused' ? (
                <button
                  className="btn read"
                  onClick={() => {
                    send({ type: 'resume' })
                    setStatus('running')
                  }}
                >
                  <Play /> {tt.resume}
                </button>
              ) : (
                <button className="btn read" onClick={start}>
                  <Play /> {status === 'done' ? tt.trainNew : tt.start}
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
                  <RotateCcw /> {tt.stop}
                </button>
              )}
            </div>
            <div className="t-progress" aria-label={tt.progressAria}>
              <span style={{ transform: `scaleX(${progress})` }} />
            </div>
            <p className="small num">{tt.step(last?.step ?? 0, last?.total ?? steps)}</p>
            {status === 'done' && (
              <div className="t-done">
                <p>{tt.done()}</p>
                <button className="btn primary" onClick={() => goTo('play')}>
                  {tt.playCta} <ArrowRight />
                </button>
              </div>
            )}
          </div>

          <ol className="t-cycle card">{tt.cycle(params)}</ol>
        </aside>

        <div className="t-main">
          <div className="t-chart card">
            <div className="t-chart-head">
              <h3>{tt.chartTitle()}</h3>
              <span className="legend">{tt.legend()}</span>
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
              yLabel={tt.chartY}
              xLabel={tt.chartX}
            />
            <p className="muted small">{tt.blind(TOKENIZER.vocab.length, Math.log(TOKENIZER.vocab.length).toFixed(1))}</p>
          </div>

          <div className="t-watch card">
            <h3>{tt.watchTitle}</h3>
            {!last && <p className="muted">{tt.watchEmpty}</p>}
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
              <h3>{tt.mapTitle()}</h3>
              <EmbeddingMap points={last?.map ?? []} />
              <p className="muted small">{tt.mapLegend()}</p>
            </div>
            <div className="t-lr card">
              <h3>{tt.lrTitle()}</h3>
              <LineChart
                series={[{ values: lrs, color: 'var(--think)', label: 'learning rate' }]}
                height={160}
                yMax={LR_OPTIONS[lrIndex]}
                xLabel={tt.lrX}
              />
              <p className="muted small">{tt.lrNote(last ? last.gradNorm.toFixed(2) : '—')}</p>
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
  const { t } = useI18n()
  if (!points.length) return <div className="map-empty muted">{t.train.mapEmpty}</div>
  const xs = points.map((p) => p.x)
  const ys = points.map((p) => p.y)
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  return (
    <svg className="emap" viewBox="0 0 400 260" role="img" aria-label={t.train.mapAria}>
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
