import { useMemo, useState } from 'react'
import { valueColor } from '../../components/viz'
import { useI18n } from '../../i18n'
import { add, causalSoftmax, logSigmoid, matmul, mul, rmsnorm, rope, scale, silu, targetLogProbs, Tensor, transpose } from '../../model/autograd'
import { softmax } from '../../model/generate'
import { HEAD_DIM } from '../../model/inspect'
import { cosineSimilarity, quantizeParams, type Precision } from '../../model/labs'
import { learningRate } from '../../model/training'
import { CFG, useModels } from '../../store'
import { curve, num, Plot, Readout, signColor, SignedBars, Slider, VectorPlane } from './kit'

const pct = (p: number, d = 1) => `${(p * 100).toFixed(d)}%`
const deg = (rad: number) => (rad * 180) / Math.PI
const snap = (v: number) => Math.round(v * 20) / 20

// ------------------------------------------------------------------ dot product
export function DotPanel() {
  const u = useI18n().t.math.fns.dot.ui
  const [a, setA] = useState({ x: 2, y: 1 })
  const [b, setB] = useState({ x: 1, y: 2 })
  const dot = a.x * b.x + a.y * b.y
  const cos = cosineSimilarity([a.x, a.y], [b.x, b.y])
  const la = Math.hypot(a.x, a.y)
  const lb = Math.hypot(b.x, b.y)
  const proj = la ? dot / (la * la) : 0
  const preset = (rot: number) => {
    const ang = Math.atan2(a.y, a.x) + rot
    setB({ x: snap(Math.cos(ang) * lb), y: snap(Math.sin(ang) * lb) })
  }
  return (
    <div className="m-widget m-split">
      <div className="m-col">
        <VectorPlane
          aria={u.planeAria}
          vectors={[
            { id: 'a', ...a, label: 'a', color: 'var(--ink)', drag: true },
            { id: 'b', ...b, label: 'b', color: 'var(--attend)', drag: true },
          ]}
          onMove={(id, x, y) => (id === 'a' ? setA({ x, y }) : setB({ x, y }))}
        >
          {(toPx) => {
            const [bx, by] = toPx(b.x, b.y)
            const [px, py] = toPx(a.x * proj, a.y * proj)
            return (
              <g className="m-proj">
                <line x1={0} y1={0} x2={px} y2={py} style={{ stroke: signColor(dot) }} />
                <line x1={bx} y1={by} x2={px} y2={py} className="m-guide" />
              </g>
            )
          }}
        </VectorPlane>
        <p className="muted small">{u.drag}</p>
      </div>
      <div className="m-col">
        <div className="m-row-btns">
          <button type="button" className="btn small" onClick={() => preset(0)}>
            {u.presets.same}
          </button>
          <button type="button" className="btn small" onClick={() => preset(Math.PI / 2)}>
            {u.presets.right}
          </button>
          <button type="button" className="btn small" onClick={() => preset(Math.PI)}>
            {u.presets.opposite}
          </button>
        </div>
        <p className="m-calc num">
          a · b = ({num(a.x)} × {num(b.x)}) + ({num(a.y)} × {num(b.y)}) = <b style={{ color: signColor(dot) }}>{num(dot)}</b>
        </p>
        <div className="m-readouts">
          <Readout label={u.dot} value={num(dot)} color={signColor(dot)} big />
          <Readout label={u.cos} value={la && lb ? num(cos) : '—'} color={signColor(cos)} big />
          <Readout label={u.angle} value={la && lb ? `${Math.round(deg(Math.acos(Math.max(-1, Math.min(1, cos)))))}°` : '—'} />
          <Readout label={u.len('a')} value={num(la)} />
          <Readout label={u.len('b')} value={num(lb)} />
        </div>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ matrix multiplication
const W_PRESETS = {
  copy: [
    [1, 0],
    [0, 1],
    [0, 0],
  ],
  mix: [
    [0.5, -1],
    [0.5, 1],
    [1, 0.5],
  ],
}

export function MatmulPanel() {
  const u = useI18n().t.math.fns.matmul.ui
  const [x, setX] = useState([1, -0.5, 2])
  const [W, setW] = useState(W_PRESETS.mix)
  const y = Array.from(matmul(new Tensor(1, 3, x), Tensor.from2d(W)).data)
  const setCell = (i: number, j: number, v: number) => setW((w) => w.map((r, ri) => (ri === i ? r.map((c, cj) => (cj === j ? v : c)) : r)))
  const random = () => setW(W.map((r) => r.map(() => Math.round((Math.random() * 4 - 2) * 2) / 2)))
  return (
    <div className="m-widget">
      <div className="m-row-btns">
        <button type="button" className="btn small" onClick={() => setW(W_PRESETS.copy)}>
          {u.presets.copy}
        </button>
        <button type="button" className="btn small" onClick={() => setW(W_PRESETS.mix)}>
          {u.presets.mix}
        </button>
        <button type="button" className="btn small" onClick={random}>
          {u.presets.random}
        </button>
      </div>
      <div className="m-matmul">
        <div className="m-col">
          <span className="label">{u.input}</span>
          {x.map((v, i) => (
            <Slider key={i} label={`x${i + 1}`} value={v} min={-3} max={3} step={0.1} onChange={(nv) => setX(x.map((o, k) => (k === i ? nv : o)))} />
          ))}
        </div>
        <div className="m-col">
          <span className="label">{u.weights}</span>
          <table className="m-matrix">
            <thead>
              <tr>
                <th />
                <th>y1</th>
                <th>y2</th>
              </tr>
            </thead>
            <tbody>
              {W.map((row, i) => (
                <tr key={i}>
                  <th>x{i + 1}</th>
                  {row.map((w, j) => (
                    <td key={j} style={{ background: valueColor(w, 3) }}>
                      <input
                        type="number"
                        className="num"
                        step={0.5}
                        min={-5}
                        max={5}
                        value={w}
                        aria-label={u.cellAria(i + 1, j + 1)}
                        onChange={(e) => Number.isFinite(+e.target.value) && setCell(i, j, +e.target.value)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="m-col">
          <span className="label">{u.output}</span>
          {y.map((v, j) => (
            <p key={j} className="m-calc num">
              y{j + 1} = {x.map((xi, i) => `(${num(xi)} × ${num(W[i][j], 1)})`).join(' + ')} ={' '}
              <b style={{ color: signColor(v) }}>{num(v)}</b>
            </p>
          ))}
          <SignedBars values={y} max={Math.max(3, ...y.map(Math.abs))} labels={['y1', 'y2']} />
        </div>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ softmax
const SMX_LABELS = ['A', 'B', 'C', 'D']
const SMX_START = [2, 1, 0.5, -1]
const SMX_LIM = 8

export function SoftmaxPanel() {
  const { t } = useI18n()
  const u = t.math.fns.softmax.ui
  const [s, setS] = useState(SMX_START)
  const [temp, setTemp] = useState(1)
  const greedy = temp <= 0.001
  const p = softmax(s, temp)
  const top = Math.max(...s)
  const shifted = s.map((v) => (greedy ? (v === top ? 0 : -Infinity) : (v - top) / temp))
  const ex = shifted.map(Math.exp)
  const total = ex.reduce((a, b) => a + b, 0)
  return (
    <div className="m-widget m-split">
      <div className="m-col">
        <span className="label">{u.scores}</span>
        {s.map((v, i) => (
          <Slider
            key={i}
            label={<span aria-label={u.scoreAria(SMX_LABELS[i])}>{SMX_LABELS[i]}</span>}
            value={v}
            min={-SMX_LIM}
            max={SMX_LIM}
            step={0.1}
            onChange={(nv) => setS(s.map((o, k) => (k === i ? nv : o)))}
          />
        ))}
        <Slider label={u.temperature} value={temp} min={0} max={2} step={0.05} onChange={setTemp} />
        <div className="m-row-btns">
          <button type="button" className="btn small" disabled={top + 1 > SMX_LIM} onClick={() => setS(s.map((v) => snap(v + 1)))}>
            {u.shift}
          </button>
          <button
            type="button"
            className="btn small"
            disabled={s.some((v) => Math.abs(v * 2) > SMX_LIM)}
            onClick={() => setS(s.map((v) => snap(v * 2)))}
          >
            {u.double}
          </button>
          <button
            type="button"
            className="btn small"
            onClick={() => {
              setS(SMX_START)
              setTemp(1)
            }}
          >
            {t.math.reset}
          </button>
        </div>
      </div>
      <div className="m-col">
        <div className="m-table" role="table">
          <div className="m-tr m-th" role="row">
            <span role="columnheader">{u.colItem}</span>
            <span role="columnheader">{u.colScore}</span>
            <span role="columnheader">{u.colShifted}</span>
            <span role="columnheader">{u.colExp}</span>
            <span role="columnheader">{u.colShare}</span>
          </div>
          {s.map((v, i) => (
            <div key={i} className="m-tr" role="row">
              <span role="cell" className="m-item">
                {SMX_LABELS[i]}
              </span>
              <span role="cell" className="num" style={{ color: signColor(v) }}>
                {num(v)}
              </span>
              <span role="cell" className="num">
                {num(shifted[i])}
              </span>
              <span role="cell" className="num">
                {ex[i] > 0 && ex[i] < 0.005 ? '<0.01' : num(ex[i])}
              </span>
              <span role="cell" className="m-share">
                <span className="num">{pct(p[i])}</span>
                <span className="m-meter">
                  <span className="m-meter-fill choose" style={{ transform: `scaleX(${p[i]})` }} />
                </span>
              </span>
            </div>
          ))}
          <div className="m-tr m-total" role="row">
            <span role="cell">{u.total}</span>
            <span role="cell" />
            <span role="cell" />
            <span role="cell" className="num">
              {num(total)}
            </span>
            <span role="cell" className="num">
              {pct(p.reduce((a, b) => a + b, 0), 0)}
            </span>
          </div>
        </div>
        {greedy && <p className="m-note">{u.greedy}</p>}
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ attention
const ATT_TOKENS = ['the', 'cat', 'sat', 'on'] // English: the model only reads English
const ATT_VALUES = [-0.5, 2, 0.6, -1.5]
const QUERY_POS = 2 // the query belongs to “sat”

export function AttentionPanel() {
  const u = useI18n().t.math.fns.attention.ui
  const [q, setQ] = useState({ x: 0.6, y: 1.3 })
  const [keys, setKeys] = useState([
    { x: -1.2, y: -0.6 },
    { x: 1.5, y: 1 },
    { x: 0.3, y: -1.4 },
    { x: -0.8, y: 1.6 },
  ])
  const [mask, setMask] = useState(true)
  // Same steps as forward() in src/model/model.ts: (Q · Kᵀ) / √d, then causal softmax.
  const raw = matmul(new Tensor(1, 2, [q.x, q.y]), transpose(Tensor.from2d(keys.map((k) => [k.x, k.y]))))
  const scaled = scale(raw, 1 / Math.sqrt(2))
  const w = causalSoftmax(scaled, mask ? QUERY_POS : ATT_TOKENS.length - 1).data
  const out = ATT_VALUES.reduce((a, v, i) => a + w[i] * v, 0)
  const hidden = (i: number) => mask && i > QUERY_POS
  return (
    <div className="m-widget m-split">
      <div className="m-col">
        <VectorPlane
          aria={u.planeAria}
          range={2}
          vectors={[
            ...keys.map((k, i) => ({
              id: `k${i}`,
              ...k,
              label: ATT_TOKENS[i],
              color: hidden(i) ? 'var(--ink-3)' : 'var(--attend)',
              drag: true,
            })),
            { id: 'q', ...q, label: `${u.query} · sat`, color: 'var(--ink)', drag: true },
          ]}
          onMove={(id, x, y) => (id === 'q' ? setQ({ x, y }) : setKeys((ks) => ks.map((k, i) => (`k${i}` === id ? { x, y } : k))))}
        />
        <p className="muted small">{u.drag}</p>
      </div>
      <div className="m-col">
        <label className="m-check">
          <input type="checkbox" checked={mask} onChange={(e) => setMask(e.target.checked)} />
          {u.mask}
        </label>
        <div className="m-table m-att" role="table">
          <div className="m-tr m-th" role="row">
            <span role="columnheader">{u.colToken}</span>
            <span role="columnheader">{u.colScore}</span>
            <span role="columnheader">{u.colScaled}</span>
            <span role="columnheader">{u.colWeight}</span>
            <span role="columnheader">{u.colValue}</span>
          </div>
          {ATT_TOKENS.map((tok, i) => (
            <div key={tok} className={`m-tr${hidden(i) ? ' off' : ''}`} role="row">
              <span role="cell" className="m-item">
                {tok}
              </span>
              <span role="cell" className="num" style={{ color: signColor(raw.data[i]) }}>
                {num(raw.data[i])}
              </span>
              {hidden(i) ? (
                <span role="cell" className="m-masked">
                  {u.masked}
                </span>
              ) : (
                <>
                  <span role="cell" className="num">
                    {num(scaled.data[i])}
                  </span>
                  <span role="cell" className="m-share">
                    <span className="num">{pct(w[i])}</span>
                    <span className="m-meter">
                      <span className="m-meter-fill attend" style={{ transform: `scaleX(${w[i]})` }} />
                    </span>
                  </span>
                </>
              )}
              <span role="cell" className="num" style={{ color: signColor(ATT_VALUES[i]) }}>
                {num(ATT_VALUES[i], 1)}
              </span>
            </div>
          ))}
        </div>
        <p className="m-calc num">
          {ATT_TOKENS.map((_, i) => (hidden(i) ? null : `${num(w[i])} × ${num(ATT_VALUES[i], 1)}`))
            .filter(Boolean)
            .join(' + ')}{' '}
          = <b style={{ color: signColor(out) }}>{num(out)}</b>
        </p>
        <Readout label={u.output} value={num(out)} color={signColor(out)} big />
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ RoPE
const ROPE_Q = { x: 1.5, y: 0.4 }
const ROPE_K = { x: 1.2, y: 0.9 }
const MAX_POS = CFG.context - 1

/** Rotate one 2-number pair with the model's real rope(), by placing it in pair `i` of a head-sized vector. */
function ropePair(v: { x: number; y: number }, pos: number, i: number) {
  const x = new Tensor(1, HEAD_DIM)
  x.data[2 * i] = v.x
  x.data[2 * i + 1] = v.y
  const r = rope(x, HEAD_DIM, pos)
  return { x: r.data[2 * i], y: r.data[2 * i + 1] }
}

export function RopePanel() {
  const u = useI18n().t.math.fns.rope.ui
  const [m, setM] = useState(6)
  const [n, setN] = useState(2)
  const [pair, setPair] = useState(0)
  const rq = ropePair(ROPE_Q, m, pair)
  const rk = ropePair(ROPE_K, n, pair)
  const dot = rq.x * rk.x + rq.y * rk.y
  const speed = 1 / 10000 ** ((2 * pair) / HEAD_DIM)
  const angle = (pos: number) => {
    const rad = pos * speed
    return `${num(rad)} rad · ${Math.round(deg(rad) % 360)}°`
  }
  return (
    <div className="m-widget m-split">
      <div className="m-col">
        <VectorPlane
          aria={u.planeAria}
          range={2}
          vectors={[
            { id: 'q0', ...ROPE_Q, label: '', color: 'var(--ink)', faded: true },
            { id: 'k0', ...ROPE_K, label: '', color: 'var(--attend)', faded: true },
            { id: 'q', ...rq, label: `q @ ${m}`, color: 'var(--ink)' },
            { id: 'k', ...rk, label: `k @ ${n}`, color: 'var(--attend)' },
          ]}
        />
        <p className="muted small">
          <span className="m-dash" /> {u.before}
        </p>
      </div>
      <div className="m-col">
        <div className="m-field">
          <span className="label">{u.pair}</span>
          <div className="segmented" role="group" aria-label={u.pair}>
            {Array.from({ length: HEAD_DIM / 2 }, (_, i) => (
              <button key={i} type="button" aria-pressed={pair === i} onClick={() => setPair(i)}>
                {i + 1}
              </button>
            ))}
          </div>
          <span className="muted small num">{u.speed(speed >= 0.01 ? num(speed, 2) : num(speed, 3))}</span>
        </div>
        <Slider label={u.qPos} value={m} min={0} max={MAX_POS} step={1} onChange={setM} format={(v) => String(v)} />
        <Slider label={u.kPos} value={n} min={0} max={MAX_POS} step={1} onChange={setN} format={(v) => String(v)} />
        <div className="m-row-btns">
          <button
            type="button"
            className="btn small"
            disabled={Math.max(m, n) + 5 > MAX_POS}
            onClick={() => {
              setM(m + 5)
              setN(n + 5)
            }}
          >
            {u.shift}
          </button>
        </div>
        <div className="m-readouts">
          <Readout label={u.angle('q')} value={angle(m)} />
          <Readout label={u.angle('k')} value={angle(n)} />
          <Readout label={u.distance} value={String(m - n).replace('-', '−')} />
          <Readout label={u.dot} value={num(dot, 3)} color={signColor(dot)} big />
        </div>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ RMSNorm
const RMS_START = [1.5, -0.5, 2, 0.2, -1.2, 0.8]
const RMS_LIM = 4

export function RmsPanel() {
  const { t } = useI18n()
  const u = t.math.fns.rmsnorm.ui
  const [x, setX] = useState(RMS_START)
  const [gain, setGain] = useState(1)
  const out = Array.from(rmsnorm(new Tensor(1, x.length, x), new Tensor(1, x.length, x.map(() => gain))).data)
  const meanSq = x.reduce((a, v) => a + v * v, 0) / x.length
  const rms = Math.sqrt(meanSq + 1e-5)
  return (
    <div className="m-widget m-split">
      <div className="m-col">
        <span className="label">{u.input}</span>
        {x.map((v, i) => (
          <Slider
            key={i}
            label={`x${i + 1}`}
            value={v}
            min={-RMS_LIM}
            max={RMS_LIM}
            step={0.01}
            onChange={(nv) => setX(x.map((o, k) => (k === i ? nv : o)))}
          />
        ))}
        <Slider label={u.gain} value={gain} min={0} max={2} step={0.05} onChange={setGain} />
        <div className="m-row-btns">
          <button type="button" className="btn small" disabled={x.some((v) => Math.abs(v * 2) > RMS_LIM)} onClick={() => setX(x.map((v) => v * 2))}>
            {u.double}
          </button>
          <button type="button" className="btn small" onClick={() => setX(x.map((v) => v / 10))}>
            {u.shrink}
          </button>
          <button
            type="button"
            className="btn small"
            onClick={() => {
              setX(RMS_START)
              setGain(1)
            }}
          >
            {t.math.reset}
          </button>
        </div>
      </div>
      <div className="m-col">
        <span className="label">{u.input}</span>
        <SignedBars values={x} max={RMS_LIM} />
        <div className="m-readouts">
          <Readout label={u.meanSq} value={num(meanSq, 3)} />
          <Readout label={u.rms} value={num(rms, 3)} big />
        </div>
        <span className="label">{u.output}</span>
        <SignedBars values={out} max={RMS_LIM} />
      </div>
    </div>
  )
}


// ------------------------------------------------------------------ sigmoid
const sigma = (x: number) => Math.exp(logSigmoid(new Tensor(1, 1, [x])).data[0])
const logSigma = (x: number) => logSigmoid(new Tensor(1, 1, [x])).data[0]

export function SigmoidPanel() {
  const { t } = useI18n()
  const u = t.math.fns.sigmoid.ui
  const [x, setX] = useState(1.5)
  const [showLog, setShowLog] = useState(false)
  const s = sigma(x)
  const ls = logSigma(x)
  return (
    <div className="m-widget">
      <Plot
        aria={u.value}
        x={[-8, 8]}
        y={showLog ? [-5, 1.1] : [-0.05, 1.1]}
        xTicks={[-8, -4, 0, 4, 8]}
        yTicks={showLog ? [-4, -2, 0, 1] : [0, 0.5, 1]}
        fmtY={(v) => num(v, v % 1 ? 1 : 0)}
        xLabel="x"
      >
        {(sc) => (
          <>
            <polyline points={curve(sigma, -8, 8, sc)} className="m-curve think" />
            {showLog && <polyline points={curve(logSigma, -8, 8, sc)} className="m-curve ink2" />}
            <line x1={sc.px(x)} x2={sc.px(x)} y1={sc.py(0)} y2={sc.py(s)} className="m-guide" />
            <circle cx={sc.px(x)} cy={sc.py(s)} r={7} className="m-dot think" />
            {showLog && <circle cx={sc.px(x)} cy={sc.py(ls)} r={6} className="m-dot ink2" />}
          </>
        )}
      </Plot>
      <div className="m-split">
        <div className="m-col">
          <Slider label="x" value={x} min={-8} max={8} step={0.1} onChange={setX} format={(v) => num(v, 1)} />
          <label className="m-check">
            <input type="checkbox" checked={showLog} onChange={(e) => setShowLog(e.target.checked)} />
            {u.showLog}
          </label>
        </div>
        <div className="m-col">
          <p className="m-calc num">
            σ({num(x, 1)}) = 1 ÷ (1 + e<sup>{num(-x, 1)}</sup>) = 1 ÷ (1 + {num(Math.exp(-x), 3)}) = <b>{num(s, 3)}</b>
          </p>
          <div className="m-readouts">
            <Readout label={u.value} value={num(s, 3)} big />
            <Readout label={u.logValue} value={num(ls, 3)} />
          </div>
        </div>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ SiLU / SwiGLU
const siluOf = (x: number) => silu(new Tensor(1, 1, [x])).data[0]
const relu = (x: number) => Math.max(0, x) // comparison only
const gelu = (x: number) => 0.5 * x * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (x + 0.044715 * x ** 3))) // comparison only (tanh form)

export function SiluPanel() {
  const u = useI18n().t.math.fns.silu.ui
  const [x, setX] = useState(-1)
  const [show, setShow] = useState({ relu: true, gelu: true })
  const [gate, setGate] = useState(1.5)
  const [up, setUp] = useState(1)
  const swiglu = mul(silu(new Tensor(1, 1, [gate])), new Tensor(1, 1, [up])).data[0]
  return (
    <div className="m-widget">
      <Plot aria="SiLU" x={[-5, 4]} y={[-0.6, 4]} xTicks={[-4, -2, 0, 2, 4]} yTicks={[0, 1, 2, 3, 4]} height={260} fmtY={(v) => num(v, 0)} xLabel="x">
        {(sc) => (
          <>
            {show.relu && <polyline points={curve(relu, -5, 4, sc)} className="m-curve cmp" />}
            {show.gelu && <polyline points={curve(gelu, -5, 4, sc)} className="m-curve cmp dotted" />}
            <polyline points={curve(siluOf, -5, 4, sc)} className="m-curve think" />
            <circle cx={sc.px(x)} cy={sc.py(siluOf(x))} r={7} className="m-dot think" />
          </>
        )}
      </Plot>
      <div className="m-legend small">
        <span>
          <i className="m-key think" /> SiLU
        </span>
        <span>{u.compare}</span>
        <label className="m-check">
          <input type="checkbox" checked={show.relu} onChange={(e) => setShow({ ...show, relu: e.target.checked })} />
          <i className="m-key cmp" /> ReLU
        </label>
        <label className="m-check">
          <input type="checkbox" checked={show.gelu} onChange={(e) => setShow({ ...show, gelu: e.target.checked })} />
          <i className="m-key cmp dotted" /> GELU
        </label>
      </div>
      <p className="m-note">{u.note}</p>
      <div className="m-split">
        <div className="m-col">
          <Slider label="x" value={x} min={-5} max={4} step={0.1} onChange={setX} format={(v) => num(v, 1)} />
          <div className="m-readouts">
            <Readout label="SiLU(x)" value={num(siluOf(x), 3)} color={signColor(siluOf(x))} big />
            {show.relu && <Readout label="ReLU(x)" value={num(relu(x), 3)} />}
            {show.gelu && <Readout label="GELU(x)" value={num(gelu(x), 3)} />}
          </div>
        </div>
        <div className="m-col m-neuron">
          <span className="label">{u.neuron}</span>
          <Slider label={u.gate} value={gate} min={-4} max={4} step={0.1} onChange={setGate} format={(v) => num(v, 1)} />
          <Slider label={u.up} value={up} min={-3} max={3} step={0.1} onChange={setUp} format={(v) => num(v, 1)} />
          <p className="m-calc num">
            SiLU({num(gate, 1)}) × {num(up, 1)} = {num(siluOf(gate), 3)} × {num(up, 1)} ={' '}
            <b style={{ color: signColor(swiglu) }}>{num(swiglu, 3)}</b>
          </p>
          <Readout label={u.out} value={num(swiglu, 3)} color={signColor(swiglu)} big />
        </div>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ cross-entropy
/** −log p through the model's real targetLogProbs(), with two logits whose softmax is exactly [p, 1 − p]. */
const lossOf = (p: number) => -targetLogProbs(new Tensor(1, 2, [Math.log(p), Math.log(1 - p)]), [0]).data[0]

export function CrossEntropyPanel() {
  const u = useI18n().t.math.fns.crossEntropy.ui
  const [p, setP] = useState(0.5)
  const loss = Math.max(0, lossOf(p))
  const randomLoss = Math.log(CFG.vocab)
  return (
    <div className="m-widget">
      <Plot
        aria={u.loss}
        x={[0, 1]}
        y={[0, 7]}
        xTicks={[0, 0.25, 0.5, 0.75, 1]}
        yTicks={[0, 2, 4, 6]}
        fmtX={(v) => pct(v, 0)}
        fmtY={(v) => num(v, 0)}
        xLabel={u.p}
        yLabel={u.loss}
      >
        {(sc) => (
          <>
            <line x1={sc.px(0)} x2={sc.px(1)} y1={sc.py(randomLoss)} y2={sc.py(randomLoss)} className="m-guide strong" />
            <text x={sc.px(1) - 4} y={sc.py(randomLoss) - 6} textAnchor="end" className="m-axis-label">
              {u.random(CFG.vocab)} · {num(randomLoss)}
            </text>
            <polyline points={curve((x) => -Math.log(x), 0.0005, 1, sc, 240)} className="m-curve ink" />
            <line x1={sc.px(p)} x2={sc.px(p)} y1={sc.py(0)} y2={sc.py(Math.min(loss, 7))} className="m-guide" />
            <circle cx={sc.px(p)} cy={sc.py(Math.min(loss, 7))} r={7} className="m-dot choose" />
          </>
        )}
      </Plot>
      <div className="m-split">
        <div className="m-col">
          <Slider label={u.p} value={p} min={0.001} max={1} step={0.001} onChange={setP} format={(v) => pct(v, 1)} />
        </div>
        <div className="m-col">
          <p className="m-calc num">
            −ln({num(p, 3)}) = <b>{num(loss, 3)}</b>
          </p>
          <div className="m-readouts">
            <Readout label={u.loss} value={num(loss, 3)} big />
            <Readout label={u.ppl} value={num(Math.exp(loss), 2)} />
          </div>
        </div>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ gradient descent
const W_START = -1.5
/** Toy loss f(w) = (w − 2)² + 0.5, differentiated by the model's own autograd (Tensor.backward). */
function lossAndSlope(w: number) {
  const W = new Tensor(1, 1, [w])
  const d = add(W, new Tensor(1, 1, [-2]))
  const f = add(mul(d, d), new Tensor(1, 1, [0.5]))
  f.backward()
  return { f: f.data[0], g: W.grad[0] }
}
const toyLoss = (w: number) => (w - 2) ** 2 + 0.5

export function GradientPanel() {
  const { t } = useI18n()
  const u = t.math.fns.gradient.ui
  const [w, setW] = useState(W_START)
  const [lr, setLr] = useState(0.1)
  const [trail, setTrail] = useState<number[]>([])
  const { f, g } = lossAndSlope(w)
  const next = w - lr * g
  const blown = !Number.isFinite(next) || Math.abs(next) > 1e6
  const step = (times: number) => {
    let cur = w
    const seen: number[] = []
    for (let k = 0; k < times; k++) {
      seen.push(cur)
      cur = cur - lr * lossAndSlope(cur).g
      if (!Number.isFinite(cur) || Math.abs(cur) > 1e6) break
    }
    setTrail((tr) => [...tr, ...seen].slice(-60))
    setW(cur)
  }
  const inView = (v: number) => Math.max(-2.5, Math.min(6.5, v))
  return (
    <div className="m-widget">
      <p className="m-note">{u.toy}</p>
      <Plot aria={u.loss} x={[-2.5, 6.5]} y={[0, 20]} xTicks={[-2, 0, 2, 4, 6]} yTicks={[0, 5, 10, 15, 20]} fmtY={(v) => num(v, 0)} xLabel="w" yLabel={u.loss}>
        {(sc) => (
          <>
            <polyline points={curve(toyLoss, -2.5, 6.5, sc)} className="m-curve ink" />
            {trail.map((tw, i) => (
              <circle key={i} cx={sc.px(inView(tw))} cy={sc.py(Math.min(toyLoss(tw), 20))} r={4} className="m-trail" />
            ))}
            <polyline
              points={[w - 1.2, w + 1.2].map((x) => `${sc.px(x)},${sc.py(f + g * (x - w))}`).join(' ')}
              className="m-tangent"
            />
            <circle cx={sc.px(inView(w))} cy={sc.py(Math.min(f, 20))} r={8} className="m-dot choose" />
          </>
        )}
      </Plot>
      <div className="m-split">
        <div className="m-col">
          <Slider label={u.lr} value={lr} min={0.01} max={1.2} step={0.01} onChange={setLr} />
          <div className="m-row-btns">
            <button type="button" className="btn small primary" disabled={blown} onClick={() => step(1)}>
              {u.step}
            </button>
            <button type="button" className="btn small" disabled={blown} onClick={() => step(10)}>
              {u.run}
            </button>
            <button
              type="button"
              className="btn small"
              onClick={() => {
                setW(W_START)
                setTrail([])
              }}
            >
              {t.math.reset}
            </button>
          </div>
        </div>
        <div className="m-col">
          <p className="m-calc num">
            {num(w, 3)} − {num(lr, 2)} × {g < 0 ? `(${num(g, 3)})` : num(g, 3)} = <b>{blown ? '∞' : num(next, 3)}</b>
          </p>
          <div className="m-readouts">
            <Readout label={u.w} value={num(w, 3)} />
            <Readout label={u.loss} value={f > 1e6 ? '∞' : num(f, 3)} big />
            <Readout label={u.slope} value={num(g, 3)} color={signColor(g)} />
            <Readout label={u.next} value={blown ? '∞' : num(next, 3)} />
          </div>
        </div>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ learning-rate schedule
const PEAK = 0.01
const TOTALS = [200, 400, 800]

export function SchedulePanel() {
  const u = useI18n().t.math.fns.schedule.ui
  const [total, setTotal] = useState(400)
  const [warmup, setWarmup] = useState(30)
  const [step, setStep] = useState(20)
  const at = Math.min(step, total - 1)
  const values = useMemo(() => Array.from({ length: total }, (_, s) => learningRate(s, total, PEAK, warmup)), [total, warmup])
  const lr = values[at]
  return (
    <div className="m-widget">
      <Plot
        aria={u.lr}
        x={[0, total - 1]}
        y={[0, PEAK * 1.1]}
        xTicks={[0, Math.round(total / 2), total]}
        yTicks={[0, PEAK / 2, PEAK]}
        fmtY={(v) => num(v, 3)}
        xLabel={u.step}
        yLabel={u.lr}
      >
        {(sc) => (
          <>
            {warmup > 0 && <rect x={sc.px(0)} y={sc.py(PEAK * 1.1)} width={sc.px(warmup) - sc.px(0)} height={sc.py(0) - sc.py(PEAK * 1.1)} className="m-band" />}
            <polyline points={values.map((v, s) => `${sc.px(s).toFixed(1)},${sc.py(v).toFixed(1)}`).join(' ')} className="m-curve read" />
            <line x1={sc.px(at)} x2={sc.px(at)} y1={sc.py(0)} y2={sc.py(lr)} className="m-guide" />
            <circle cx={sc.px(at)} cy={sc.py(lr)} r={7} className="m-dot choose" />
          </>
        )}
      </Plot>
      <div className="m-split">
        <div className="m-col">
          <div className="m-field">
            <span className="label">{u.total}</span>
            <div className="segmented" role="group" aria-label={u.total}>
              {TOTALS.map((n) => (
                <button key={n} type="button" aria-pressed={total === n} onClick={() => setTotal(n)}>
                  {n}
                </button>
              ))}
            </div>
          </div>
          <Slider label={u.warmup} value={warmup} min={0} max={100} step={5} onChange={setWarmup} format={(v) => String(v)} />
          <Slider label={u.step} value={at} min={0} max={total - 1} step={1} onChange={setStep} format={(v) => String(v)} />
        </div>
        <div className="m-col">
          <div className="m-readouts">
            <Readout label={u.lr} value={num(lr, 5)} big />
            <Readout label={u.ofPeak(num(PEAK, 2))} value={pct(lr / PEAK, 0)} />
          </div>
        </div>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ quantization
const BITS: Exclude<Precision, 32>[] = [8, 4, 2]
const Q_TENSOR = 'layer0.wq'

export function QuantizePanel() {
  const u = useI18n().t.math.fns.quantize.ui
  const { models } = useModels()
  const [bits, setBits] = useState<Exclude<Precision, 32>>(4)
  const ws = useMemo(() => models.base!.params[Q_TENSOR].row(0).slice(0, 8), [models.base])
  const back = Array.from(quantizeParams({ w: new Tensor(1, ws.length, ws) }, bits).w.data)
  const L = (1 << (bits - 1)) - 1
  const max = Math.max(...ws.map(Math.abs))
  const sc = max / L
  const ints = back.map((b) => Math.round(b / sc))
  const avgErr = ws.reduce((a, w, i) => a + Math.abs(w - back[i]), 0) / ws.length
  const R = max * 1.12
  return (
    <div className="m-widget">
      <p className="m-note">{u.source(`${Q_TENSOR} (W_Q)`)}</p>
      <div className="m-field">
        <span className="label">{u.bits}</span>
        <div className="segmented" role="group" aria-label={u.bits}>
          {BITS.map((b) => (
            <button key={b} type="button" aria-pressed={bits === b} onClick={() => setBits(b)}>
              {b}-bit
            </button>
          ))}
        </div>
      </div>
      <Plot aria={u.lineAria} x={[-R, R]} y={[0, 1]} xTicks={[-max, 0, max].map((v) => +v.toFixed(3))} yTicks={[]} height={150} fmtX={(v) => num(v, 2)}>
        {(s) => (
          <>
            <text x={s.px(-R) + 2} y={s.py(0.85) + 4} className="m-axis-label">
              w
            </text>
            <text x={s.px(-R) + 2} y={s.py(0.18) + 4} className="m-axis-label">
              ŵ
            </text>
            {Array.from({ length: 2 * L + 1 }, (_, k) => (k - L) * sc).map((lv) => (
              <line key={lv} x1={s.px(lv)} x2={s.px(lv)} y1={s.py(0.05)} y2={s.py(0.3)} className={L > 20 ? 'm-level dense' : 'm-level'} />
            ))}
            {ws.map((w, i) => (
              <g key={i}>
                <line x1={s.px(w)} y1={s.py(0.85)} x2={s.px(back[i])} y2={s.py(0.18)} className="m-guide" />
                <circle cx={s.px(w)} cy={s.py(0.85)} r={6} style={{ fill: signColor(w) }} className="m-qdot" />
                <circle cx={s.px(back[i])} cy={s.py(0.18)} r={5} className="m-qdot back" />
              </g>
            ))}
          </>
        )}
      </Plot>
      <div className="m-split">
        <div className="m-table m-quant" role="table">
          <div className="m-tr m-th" role="row">
            <span role="columnheader">{u.colW}</span>
            <span role="columnheader">{u.colQ}</span>
            <span role="columnheader">{u.colBack}</span>
            <span role="columnheader">{u.colErr}</span>
          </div>
          {ws.map((w, i) => (
            <div key={i} className="m-tr" role="row">
              <span role="cell" className="num" style={{ color: signColor(w) }}>
                {num(w, 4)}
              </span>
              <span role="cell" className="num">
                {String(ints[i]).replace('-', '−')}
              </span>
              <span role="cell" className="num">
                {num(back[i], 4)}
              </span>
              <span role="cell" className="num">
                {num(w - back[i], 4)}
              </span>
            </div>
          ))}
        </div>
        <div className="m-readouts">
          <Readout label={u.scale} value={num(sc, 5)} />
          <Readout label="L" value={String(L)} />
          <Readout label={u.avgErr} value={num(avgErr, 4)} big />
          <Readout label={u.memory} value={u.smaller(32 / bits)} />
        </div>
      </div>
    </div>
  )
}
