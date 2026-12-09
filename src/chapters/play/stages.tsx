import { Dices } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Term } from '../../components/Term'
import { Bars, fmt, Heatmap, maxAbs, pct, Tile, valueColor, VectorStrip } from '../../components/viz'
import type { TermId } from '../../glossary'
import { useI18n, type Messages } from '../../i18n'
import type { SampleSettings } from '../../model/generate'
import { logitLens, topN, type PosRecord } from '../../model/inspect'
import { pca2 } from '../../model/pca'
import { bpeSteps, showToken, SPACE, TOKENIZER, type Token } from '../../model/tokenizer'
import { CFG, type LoadedModel } from '../../store'
import { STORY_WORDS } from '../../model/corpus'
import { wheelOrder } from './Play'
import { SoftmaxDiagram } from './SoftmaxDiagram'

export type Phase = 'read' | 'attend' | 'think' | 'choose'

export type StageId = keyof Messages['play']['stageNames']

/** The board squares. Plain names come from `t.play.stageNames[id]`; `tech` stays English. */
export const STAGES: { id: StageId; tech: string; phase: Phase }[] = [
  { id: 'prompt', tech: 'prompt', phase: 'read' },
  { id: 'tokens', tech: 'tokenizer', phase: 'read' },
  { id: 'embed', tech: 'embedding', phase: 'read' },
  { id: 'attention', tech: 'attention', phase: 'attend' },
  { id: 'ffn', tech: 'feed-forward', phase: 'think' },
  { id: 'layers', tech: 'layers', phase: 'think' },
  { id: 'logits', tech: 'logits', phase: 'choose' },
  { id: 'softmax', tech: 'softmax', phase: 'choose' },
  { id: 'sample', tech: 'sampling', phase: 'choose' },
  { id: 'append', tech: 'autoregression', phase: 'read' },
]

export interface Lap {
  number: number
  records: PosRecord[] // everything computed for each position currently in view
  promptLength: number
  generated: number[]
  logits: number[] // scores for the next token
  spin: { r: number; id: number } | null
  dropped: string[]
  tokens: Token[]
  prefill: boolean
  truncated: boolean
}

interface PanelProps {
  stage: number
  lap: Lap
  model: LoadedModel
  sampling: SampleSettings
  setSampling: (s: SampleSettings) => void
  probs: { probs: number[]; kept: boolean[] }
  onSpin: () => void
  onNextLap: () => void
  finished: boolean
}

const word = (id: number) => TOKENIZER.vocab[id]

function Card({
  n,
  title,
  term,
  children,
  real,
}: {
  n: number
  title: string
  term: TermId
  children: ReactNode
  real?: ReactNode
}) {
  const { t } = useI18n()
  return (
    <aside className="chance">
      <div className="chance-head">
        <span className="chance-num">{n}</span>
        <div>
          <h2>{title}</h2>
          <Term id={term} />
        </div>
      </div>
      <div className="chance-body">{children}</div>
      {real && (
        <p className="chance-real">
          <b>{t.stages.inReal}</b> {real}
        </p>
      )}
    </aside>
  )
}

export function StagePanel(props: PanelProps) {
  const { t } = useI18n()
  const { stage } = props
  const phase = STAGES[stage].phase
  const Panel = [PromptStage, TokenStage, EmbedStage, AttentionStage, FfnStage, LayersStage, LogitStage, SoftmaxStage, SampleStage, AppendStage][stage]
  return (
    <section className={`stage phase-${phase}`} key={stage} aria-label={t.stages.squareAria(stage + 1, t.play.stageNames[STAGES[stage].id])}>
      <Panel {...props} />
    </section>
  )
}

function DecodeNote({ lap }: { lap: Lap }) {
  const { t } = useI18n()
  return lap.prefill ? null : <p className="decode-note">{t.stages.decodeNote(lap.number)}</p>
}

// ---------------------------------------------------------------- 1 prompt
function PromptStage({ lap, model }: PanelProps) {
  const { t } = useI18n()
  const s = t.stages.prompt
  const text = lap.tokens.map((t) => t.text).join('').replaceAll(SPACE, ' ')
  const isChat = text.includes('<bot>')
  return (
    <>
      <Card n={1} title={s.title} term="llm" real={s.real}>
        {s.body()}
      </Card>
      <div className="viz">
        <p className="label">{s.receives(t.common.modelsInSentence[model.id], lap.number)}</p>
        <div className="bubble">
          {isChat
            ? text.split(/(<sys>|<user>|<bot>|<end>)/).map((part, i) =>
                /^<.*>$/.test(part) ? (
                  <Tile key={i} text={part} />
                ) : (
                  <span key={i}>{part}</span>
                ),
              )
            : text}
          {lap.generated.length > 0 && (
            <span className="bubble-gen">{lap.generated.map(word).join('').replaceAll(SPACE, ' ')}</span>
          )}
          <span className="bubble-q">?</span>
        </div>
        {isChat && (
          <p className="muted small">{s.chatNote()}</p>
        )}
        <div className="loop-diagram" aria-hidden>
          {s.loop.map((step, i) => (
            <span key={i} className="loop-step">
              <b>{i + 1}</b> {step}
            </span>
          ))}
        </div>
        {lap.dropped.length > 0 && (
          <p className="warn">{s.dropped([...new Set(lap.dropped)].join(' '))}</p>
        )}
      </div>
    </>
  )
}

// ---------------------------------------------------------------- 2 tokens
function TokenStage({ lap }: PanelProps) {
  const { t } = useI18n()
  const s = t.stages.tokens
  const [focus, setFocus] = useState<number | null>(null)
  const visible = lap.records
  const used = new Set(visible.map((r) => r.id))
  const focusWord = focus !== null ? word(visible[focus].id) : null
  // Find the whole word the focused piece came from, to replay BPE on it.
  const wordSteps = useMemo(() => {
    if (focus === null) return null
    const tok = lap.tokens[focus]
    if (!tok || tok.text.startsWith('<')) return null
    const whole = lap.tokens.filter((t) => t.word === tok.word).map((t) => t.text).join('')
    return bpeSteps(TOKENIZER, whole)
  }, [focus, lap.tokens])
  return (
    <>
      <Card n={2} title={s.title} term="tokenizer" real={s.real}>
        {s.body()}
      </Card>
      <div className="viz">
        <DecodeNote lap={lap} />
        <p className="label">{s.label}</p>
        <div className="tile-row">
          {visible.map((r, i) => (
            <Tile
              key={i}
              text={word(r.id)}
              id={r.id}
              state={focus === i ? 'focus' : !lap.prefill && i < visible.length - 1 ? 'ghost' : undefined}
              onClick={() => setFocus(focus === i ? null : i)}
            />
          ))}
        </div>
        {wordSteps && (
          <div className="bpe">
            <p className="label">{s.built(showToken(wordSteps.at(-1)!.pieces.join('')))}</p>
            <ol className="bpe-steps">
              {wordSteps.map((st, i) => (
                <li key={i}>
                  <span className="bpe-pieces">
                    {st.pieces.map((p, j) => (
                      <span key={j} className="bpe-piece">
                        {showToken(p)}
                      </span>
                    ))}
                  </span>
                  {st.merge && (
                    <span className="muted small">
                      {s.glued(showToken(st.merge.a), showToken(st.merge.b), st.merge.count)}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )}
        {focusWord === null && (
          <p className="muted small">{s.hint()}</p>
        )}
        <details className="shelf">
          <summary>
            <span>{s.shelf(TOKENIZER.vocab.length)}</span>
          </summary>
          <div className="shelf-tiles">
            {TOKENIZER.vocab.map((v, i) => (
              <span key={i} className={`mini-tile ${used.has(i) ? 'on' : ''} ${v.startsWith('<') ? 'sp' : ''}`}>
                {showToken(v)}
              </span>
            ))}
          </div>
        </details>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- 3 embedding
function EmbedStage({ lap, model }: PanelProps) {
  const { t } = useI18n()
  const s = t.stages.embed
  const table = model.params.tok_emb
  const m = maxAbs(Array.from(table.data))
  const points = useMemo(() => {
    const ids = STORY_WORDS.filter((w) => w.length > 1)
      .map((w) => TOKENIZER.ids.get(SPACE + w))
      .filter((i): i is number => i !== undefined)
    const xy = pca2(ids.map((i) => table.row(i)))
    return ids.map((id, k) => ({ id, x: xy[k][0], y: xy[k][1] }))
  }, [table])
  const used = new Set(lap.records.map((r) => r.id))
  const xs = points.map((p) => p.x)
  const ys = points.map((p) => p.y)
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  return (
    <>
      <Card n={3} title={s.title} term="embedding" real={s.real(CFG.dModel)}>
        {s.body(CFG.dModel)}
      </Card>
      <div className="viz">
        <DecodeNote lap={lap} />
        <p className="label">{s.label(CFG.dModel)}</p>
        <div className="vec-list">
          {lap.records.map((r, i) => (
            <div key={i} className={`vec-row ${!lap.prefill && i < lap.records.length - 1 ? 'ghost' : ''}`}>
              <Tile text={word(r.id)} id={r.id} />
              <VectorStrip values={r.embed} max={m} />
            </div>
          ))}
        </div>
        <div className="meaning-map">
          <p className="label">{s.mapLabel(CFG.dModel)}</p>
          <svg viewBox="-10 -10 620 300" role="img" aria-label={s.mapAria}>
            {points.map((p) => {
              const x = ((p.x - x0) / (x1 - x0 || 1)) * 560 + 20
              const y = ((p.y - y0) / (y1 - y0 || 1)) * 250 + 15
              const on = used.has(p.id)
              return (
                <g key={p.id} className={`mm-pt ${on ? 'on' : ''}`} transform={`translate(${x},${y})`}>
                  <circle r={on ? 7 : 4.5} />
                  <text x={10} y={4}>
                    {showToken(TOKENIZER.vocab[p.id]).replace('·', '')}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- 4 attention
function AttentionStage({ lap }: PanelProps) {
  const { t } = useI18n()
  const s = t.stages.attention
  const [layer, setLayer] = useState(0)
  const [head, setHead] = useState(0)
  const [focus, setFocus] = useState(lap.records.length - 1)
  const f = Math.min(focus, lap.records.length - 1)
  const recs = lap.records
  const weights = recs[f].layers[layer].attn[head]
  const n = recs.length
  const matrix = recs.map((r) => {
    const row = r.layers[layer].attn[head]
    return Array.from({ length: n }, (_, j) => (j < row.length ? row[j] : -Infinity))
  })
  const wrap = useRef<HTMLDivElement>(null)
  const [boxW, setBoxW] = useState(600)
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setBoxW(e.contentRect.width))
    if (wrap.current) ro.observe(wrap.current)
    return () => ro.disconnect()
  }, [])
  const W = Math.max(boxW, n * 58)
  const step = W / n
  const cx = (i: number) => i * step + step / 2
  const top = topN(weights, 1)[0]
  return (
    <>
      <Card n={4} title={s.title} term="attention" real={s.real}>
        {s.body()}
      </Card>
      <div className="viz">
        <div className="viz-controls">
          <div className="segmented" role="group" aria-label={s.layerAria}>
            {[0, 1].map((l) => (
              <button key={l} aria-pressed={layer === l} onClick={() => setLayer(l)}>
                {t.common.floor(l + 1)}
              </button>
            ))}
          </div>
          <div className="segmented" role="group" aria-label={s.headAria}>
            {[0, 1].map((h) => (
              <button key={h} aria-pressed={head === h} onClick={() => setHead(h)}>
                {s.looker(h + 1)}
              </button>
            ))}
          </div>
          <Term id="head">{s.headsTerm}</Term>
        </div>
        <p className="label">{s.where(showToken(word(recs[f].id)))}</p>
        <div className="arcs-wrap" ref={wrap}>
          <svg className="arcs" viewBox={`0 0 ${W} 150`} style={{ width: W }} role="img" aria-label={s.arcsAria}>
            {weights.map((w, j) => {
              if (j === f)
                return (
                  <ellipse
                    key={j}
                    cx={cx(f)}
                    cy={108}
                    rx={13}
                    ry={17}
                    className="arc"
                    style={{ strokeWidth: 1 + w * 7, opacity: 0.15 + w * 0.85 }}
                  />
                )
              const x1 = cx(f)
              const x2 = cx(j)
              const h = Math.min(165, 30 + Math.abs(x1 - x2) * 0.4)
              return (
                <path
                  key={j}
                  d={`M ${x1} 138 C ${x1} ${138 - h}, ${x2} ${138 - h}, ${x2} 138`}
                  className="arc"
                  style={{ strokeWidth: 1 + w * 16, opacity: 0.15 + w * 0.85 }}
                />
              )
            })}
            {weights.map((w, j) => (
              <text key={`t${j}`} x={cx(j)} y={146} textAnchor="middle" className={`arc-pct ${w > 0.25 ? 'big' : ''}`}>
                {pct(w)}
              </text>
            ))}
          </svg>
          <div className="arc-tiles" style={{ width: W, gridTemplateColumns: `repeat(${n}, 1fr)` }}>
            {recs.map((r, i) => (
              <Tile
                key={i}
                text={word(r.id)}
                state={i === f ? 'focus' : i > f ? 'ghost' : undefined}
                onClick={() => setFocus(i)}
                title={i > f ? s.futureTitle : undefined}
              />
            ))}
          </div>
        </div>
        <p className="insight">
          {s.insight(showToken(word(recs[f].id)), pct(top.p), showToken(word(recs[top.i].id)))}
          {f < n - 1 && s.noPeek}
        </p>
        <details className="more">
          <summary>
            <span>{s.fullTable(layer + 1, head + 1)}</span>
          </summary>
          <Heatmap
            rows={matrix}
            rowLabels={recs.map((r) => showToken(word(r.id)))}
            colLabels={recs.map((r) => showToken(word(r.id)))}
            highlightRow={f}
          />
          <p className="muted small">{s.tableNote()}</p>
        </details>
        <details className="more">
          <summary>
            <span>{s.rawScores(showToken(word(recs[f].id)))}</span>
          </summary>
          <Bars
            mode="signed"
            items={recs[f].layers[layer].scores[head].map((score, j) => ({
              key: j,
              label: showToken(word(recs[j].id)),
              value: score,
              note: s.afterSoftmax(pct(weights[j])),
            }))}
          />
        </details>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- 5 feed-forward
function FfnStage({ lap }: PanelProps) {
  const { t } = useI18n()
  const s = t.stages.ffn
  const [layer, setLayer] = useState(0)
  const r = lap.records[lap.records.length - 1]
  const L = r.layers[layer]
  const m = maxAbs(L.hidden)
  const vm = maxAbs([...L.afterAttn, ...L.afterFfn])
  return (
    <>
      <Card n={5} title={s.title} term="ffn" real={s.real}>
        {s.body(CFG.hidden)}
      </Card>
      <div className="viz">
        <div className="viz-controls">
          <div className="segmented" role="group" aria-label={t.stages.attention.layerAria}>
            {[0, 1].map((l) => (
              <button key={l} aria-pressed={layer === l} onClick={() => setLayer(l)}>
                {t.common.floor(l + 1)}
              </button>
            ))}
          </div>
          <span className="muted small">{s.showingLast(showToken(word(r.id)))}</span>
        </div>
        <p className="label">{s.neuronsLabel(CFG.hidden)}</p>
        <div className="neurons">
          {L.hidden.map((v, i) => (
            <span
              key={i}
              className="neuron"
              title={s.neuronTitle(i + 1, v.toFixed(3))}
              style={{
                background: valueColor(v, m),
                transform: `scale(${0.45 + (Math.abs(v) / (m || 1)) * 0.55})`,
              }}
            />
          ))}
        </div>
        <div className="vec-math">
          <VectorStrip values={L.afterAttn} max={vm} label={s.before} size="lg" />
          <VectorStrip values={L.ffnOut} max={vm} label={s.findings} size="lg" />
          <VectorStrip values={L.afterFfn} max={vm} label={s.after} size="lg" />
        </div>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- 6 layers
function LayersStage({ lap, model }: PanelProps) {
  const { t } = useI18n()
  const s = t.stages.layers
  const r = lap.records[lap.records.length - 1]
  const rows = [
    { label: s.rowStart, vec: r.embed },
    { label: s.rowAfterAttn(1), vec: r.layers[0].afterAttn },
    { label: s.rowAfterFfn(1), vec: r.layers[0].afterFfn },
    { label: s.rowAfterAttn(2), vec: r.layers[1].afterAttn },
    { label: s.rowAfterFfn(2), vec: r.layers[1].afterFfn },
  ]
  const m = maxAbs(rows.flatMap((x) => x.vec))
  return (
    <>
      <Card n={6} title={s.title} term="layer" real={s.real}>
        {s.body(CFG.layers)}
      </Card>
      <div className="viz">
        <p className="label">{s.label(showToken(word(r.id)))}</p>
        <ol className="stack">
          {rows.map((row, i) => {
            const guess = topN(logitLens(model.params, row.vec), 3)
            return (
              <li key={i} className="stack-row" style={{ animationDelay: `${i * 90}ms` }}>
                <span className="stack-label">{row.label}</span>
                <VectorStrip values={row.vec} max={m} />
                <span className="stack-guess">
                  {guess.map((g) => (
                    <span key={g.i} className="guess">
                      {showToken(word(g.i))} <span className="num">{pct(g.p)}</span>
                    </span>
                  ))}
                </span>
              </li>
            )
          })}
        </ol>
        <p className="muted small">{s.lensNote}</p>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- 7 logits
function LogitStage({ lap }: PanelProps) {
  const { t } = useI18n()
  const s = t.stages.logits
  const ranked = lap.logits
    .map((v, i) => ({ v, i }))
    .sort((a, b) => b.v - a.v)
  return (
    <>
      <Card n={7} title={s.title} term="logits" real={s.real}>
        {s.body(TOKENIZER.vocab.length)}
      </Card>
      <div className="viz">
        <p className="label">{s.top(TOKENIZER.vocab.length)}</p>
        <Bars
          mode="signed"
          items={ranked.slice(0, 12).map((x) => ({ key: x.i, label: showToken(word(x.i)), value: x.v }))}
        />
        <p className="muted small">
          {s.more(TOKENIZER.vocab.length - 12, showToken(word(ranked.at(-1)!.i)), fmt(ranked.at(-1)!.v, 1))}
        </p>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- 8 softmax
function SoftmaxStage({ lap, sampling, setSampling }: PanelProps) {
  const { t } = useI18n()
  const s = t.stages.softmax
  const p = useMemo(() => {
    const temp = Math.max(sampling.temperature, 0.001)
    const max = Math.max(...lap.logits)
    const ex = lap.logits.map((x) => Math.exp((x - max) / temp))
    const sum = ex.reduce((a, b) => a + b, 0)
    return ex.map((e) => e / sum)
  }, [lap.logits, sampling.temperature])
  const ranked = topN(p, 10)
  return (
    <>
      <Card n={8} title={s.title} term="softmax" real={s.real}>
        {s.body()}
      </Card>
      <div className="viz">
        <TemperatureSlider sampling={sampling} setSampling={setSampling} />
        <SoftmaxDiagram logits={lap.logits} temperature={sampling.temperature} />
        <p className="muted small">{s.total(TOKENIZER.vocab.length, pct(ranked.reduce((a, r) => a + r.p, 0)))}</p>
      </div>
    </>
  )
}

function TemperatureSlider({ sampling, setSampling }: Pick<PanelProps, 'sampling' | 'setSampling'>) {
  const { t } = useI18n()
  return (
    <label className="slider">
      <span className="slider-head">
        <Term id="temperature">{t.stages.softmax.knob}</Term>
        <b className="num">{sampling.temperature.toFixed(2)}</b>
      </span>
      <input
        type="range"
        min={0}
        max={2}
        step={0.05}
        value={sampling.temperature}
        onChange={(e) => setSampling({ ...sampling, temperature: +e.target.value })}
      />
      <span className="slider-ends muted small">
        <span>{t.stages.softmax.low}</span>
        <span>{t.stages.softmax.high}</span>
      </span>
    </label>
  )
}

// ---------------------------------------------------------------- 9 sampling
const WHEEL_COLORS = ['#f5c330', '#2456d6', '#e8770e', '#7a3fd1', '#13985a', '#d7266b', '#87b3ff', '#ffd98a']

function SampleStage({ lap, sampling, setSampling, probs, onSpin }: PanelProps) {
  const { t } = useI18n()
  const st = t.stages.sample
  const order = wheelOrder(probs.probs)
  const landing = lap.spin ? lap.spin.r * 360 : 0
  const rotation = lap.spin ? 360 * 5 - landing : 0
  let acc = 0
  const R = 120
  const slices = order.map((s, k) => {
    const a0 = acc * 2 * Math.PI
    acc += s.p
    const a1 = acc * 2 * Math.PI
    const large = a1 - a0 > Math.PI ? 1 : 0
    const p = (a: number) => [R + R * Math.sin(a), R - R * Math.cos(a)]
    const [x0, y0] = p(a0)
    const [x1, y1] = p(a1)
    const mid = (a0 + a1) / 2
    const [lx, ly] = [R + R * 0.66 * Math.sin(mid), R - R * 0.66 * Math.cos(mid)]
    const d = `M ${R} ${R} L ${x0} ${y0} A ${R} ${R} 0 ${large} 1 ${x1} ${y1} Z`
    return { ...s, d, lx, ly, color: WHEEL_COLORS[k % WHEEL_COLORS.length], k }
  })
  const greedy = sampling.temperature === 0
  return (
    <>
      <Card n={9} title={st.title} term="sampling" real={st.real}>
        {st.body()}
      </Card>
      <div className="viz sample-viz">
        <div className="wheel-wrap">
          <span className="wheel-pointer" aria-hidden />
          <svg
            className="wheel"
            viewBox={`0 0 ${2 * R} ${2 * R}`}
            style={{ transform: `rotate(${rotation}deg)`, transition: lap.spin ? undefined : 'none' }}
            role="img"
            aria-label={st.wheelAria}
          >
            {slices.map((s) => (
              <g key={s.i}>
                {s.p > 0.9999 ? (
                  <circle cx={R} cy={R} r={R - 1} fill={s.color} stroke="#14201b" strokeWidth={2} />
                ) : (
                  <path d={s.d} fill={s.color} stroke="#14201b" strokeWidth={2} />
                )}
                {s.p > 0.045 && (
                  <text
                    x={s.lx}
                    y={s.ly}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${-rotation} ${s.lx} ${s.ly})`}
                    className={`wheel-label ${[1, 3, 5].includes(s.k % WHEEL_COLORS.length) ? 'light' : ''}`}
                  >
                    {showToken(word(s.i))}
                  </text>
                )}
              </g>
            ))}
            <circle cx={R} cy={R} r={12} fill="#fff" stroke="#14201b" strokeWidth={2} />
          </svg>
          <button className="btn choose spin-btn" onClick={onSpin}>
            <Dices /> {lap.spin ? st.spinAgain : st.spin}
          </button>
        </div>
        <div className="sample-side">
          {lap.spin ? (
            <div className="picked" key={lap.spin.r}>
              <span className="label">{st.picked}</span>
              <Tile text={word(lap.spin.id)} state="focus" />
              <span className="num">{st.chance(pct(probs.probs[lap.spin.id]))}</span>
            </div>
          ) : (
            <p className="muted">{st.spinPrompt}</p>
          )}
          <TemperatureSlider sampling={sampling} setSampling={setSampling} />
          <label className="slider">
            <span className="slider-head">
              <Term id="topK">{st.topK}</Term>
              <b className="num">{sampling.topK || st.off}</b>
            </span>
            <input
              type="range"
              min={0}
              max={10}
              step={1}
              value={sampling.topK}
              onChange={(e) => setSampling({ ...sampling, topK: +e.target.value })}
            />
          </label>
          <label className="slider">
            <span className="slider-head">
              <Term id="topP">{st.topP}</Term>
              <b className="num">{sampling.topP >= 1 ? st.off : pct(sampling.topP)}</b>
            </span>
            <input
              type="range"
              min={0.1}
              max={1}
              step={0.05}
              value={sampling.topP}
              onChange={(e) => setSampling({ ...sampling, topP: +e.target.value })}
            />
          </label>
          <p className="muted small">
            {greedy
              ? st.greedy
              : st.slices(order.filter((o) => o.p >= 0.005).length, order.filter((o) => o.p < 0.005).length)}
          </p>
        </div>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- 10 append
function AppendStage({ lap, onNextLap, finished }: PanelProps) {
  const { t } = useI18n()
  const s = t.stages.append
  const picked = lap.spin?.id
  const isEnd = picked !== undefined && word(picked) === '<end>'
  const rows = lap.records.length
  return (
    <>
      <Card n={10} title={s.title} term="autoregressive" real={s.real}>
        {s.body(CFG.context)}
      </Card>
      <div className="viz">
        <div className="append-hero">
          {picked !== undefined ? (
            <>
              <span className="label">{s.added}</span>
              <Tile text={word(picked)} state="new" />
              {isEnd && <p className="insight">{s.endInsight}</p>}
            </>
          ) : (
            <p className="muted">{s.nothing}</p>
          )}
        </div>
        <p className="label">{s.kvLabel()}</p>
        <div className="kv" style={{ gridTemplateColumns: `auto repeat(${CFG.layers * 2}, 1fr)` }}>
          <span />
          {Array.from({ length: CFG.layers }).flatMap((_, l) => [
            <span key={`hk${l}`} className="kv-h">
              {s.kvK(l + 1)}
            </span>,
            <span key={`hv${l}`} className="kv-h">
              {s.kvV(l + 1)}
            </span>,
          ])}
          {lap.records.map((r, i) => (
            <div key={i} style={{ display: 'contents' }} className={i === rows - 1 ? 'kv-new' : ''}>
              <span className="kv-label">{showToken(word(r.id))}</span>
              {r.layers.flatMap((L, l) => [
                <span key={`k${l}`} className="kv-cell">
                  <VectorStrip values={L.k} size="sm" />
                </span>,
                <span key={`v${l}`} className="kv-cell">
                  <VectorStrip values={L.v} size="sm" />
                </span>,
              ])}
            </div>
          ))}
        </div>
        <button className="btn read" onClick={onNextLap} disabled={picked === undefined || finished || isEnd}>
          {s.startLap(lap.number + 1)}
        </button>
      </div>
    </>
  )
}
