import { useEffect, useMemo, useRef, useState } from 'react'
import { fmt, pct } from '../../components/viz'
import { useI18n } from '../../i18n'
import { showToken, TOKENIZER } from '../../model/tokenizer'

const SHOWN = 5
const X_MIN = -4 // e^-4 ≈ 0.02: anything further left is drawn pinned to the edge

const word = (id: number) => showToken(TOKENIZER.vocab[id])
/** Unsigned unless negative, wrapped in brackets when negative so it reads inside a formula. */
const plain = (v: number) => (Math.abs(v) < 0.005 ? '0.00' : v < 0 ? `(−${(-v).toFixed(2)})` : v.toFixed(2))
const fmtExp = (v: number) => (v >= 0.995 ? v.toFixed(2) : v >= 0.01 ? v.toFixed(2) : v > 0 ? '<0.01' : '0')

type Point = { x: number; y: number }

/**
 * Eases dots between positions (in curve units). Animates the SVG `transform` attribute
 * rather than CSS `transform`, which WebKit scales differently inside a viewBox.
 */
function useTweened(target: Map<number, Point>, ms = 380): Map<number, Point> {
  const [shown, setShown] = useState(target)
  const from = useRef(target)
  const key = [...target].map(([id, p]) => `${id}:${p.x.toFixed(4)},${p.y.toFixed(4)}`).join(' ')
  useEffect(() => {
    const goal = new Map<number, Point>(
      key.split(' ').filter(Boolean).map((part) => {
        const [id, xy] = part.split(':')
        const [x, y] = xy.split(',').map(Number)
        return [+id, { x, y }]
      }),
    )
    const start = from.current
    const dur = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms
    const t0 = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const k = dur ? Math.min(1, (now - t0) / dur) : 1
      const e = 1 - Math.pow(1 - k, 4)
      const next = new Map<number, Point>()
      for (const [id, p] of goal) {
        const a = start.get(id) ?? p
        next.set(id, { x: a.x + (p.x - a.x) * e, y: a.y + (p.y - a.y) * e })
      }
      from.current = next
      setShown(next)
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [key, ms])
  return shown
}

/**
 * Softmax, one step at a time, on the model's real scores:
 * subtract the top score, divide by the temperature, raise e to that power, divide by the total.
 * Mirrors `softmax()` in src/model/generate.ts, including the greedy switch at temperature <= 0.001.
 */
export function SoftmaxDiagram({ logits, temperature }: { logits: number[]; temperature: number }) {
  const { t } = useI18n()
  const d = t.stages.softmax.diagram
  const greedy = temperature <= 0.001

  const calc = useMemo(() => {
    const top = Math.max(...logits)
    const best = logits.indexOf(top)
    const scaled = logits.map((x, i) => (greedy ? (i === best ? 0 : -Infinity) : (x - top) / temperature))
    const ex = scaled.map((x) => Math.exp(x))
    const total = ex.reduce((a, b) => a + b, 0)
    const order = logits
      .map((_, i) => i)
      .sort((a, b) => logits[b] - logits[a])
    const shown = order.slice(0, SHOWN)
    const rest = order.slice(SHOWN)
    const restExp = rest.reduce((a, i) => a + ex[i], 0)
    return { top, scaled, ex, total, shown, rest: rest.length, restExp }
  }, [logits, temperature, greedy])

  const [picked, setPicked] = useState<number | null>(null)
  const sel = picked !== null && calc.shown.includes(picked) ? picked : calc.shown[0]
  const rank = (id: number) => calc.shown.indexOf(id) + 1

  // ---- curve geometry (measured so text stays readable at every width)
  const box = useRef<SVGSVGElement>(null)
  const [W, setW] = useState(560)
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, e.contentRect.width)))
    if (box.current) ro.observe(box.current)
    return () => ro.disconnect()
  }, [])
  const H = 180
  const pad = { l: 34, r: 18, t: 26, b: 34 }
  const px = (x: number) => pad.l + ((Math.max(x, X_MIN) - X_MIN) / -X_MIN) * (W - pad.l - pad.r)
  const py = (y: number) => pad.t + (1 - y) * (H - pad.t - pad.b)
  const curve = Array.from({ length: 81 }, (_, k) => {
    const x = X_MIN + (k / 80) * -X_MIN
    return `${px(x).toFixed(1)},${py(Math.exp(x)).toFixed(1)}`
  }).join(' ')
  const xTicks = [-4, -3, -2, -1, 0]
  // dots live in curve units (x clamped to the left edge, y = eˣ), tweened, then mapped to pixels
  const target = new Map<number, Point>(
    calc.shown.map((id) => [id, { x: Math.max(calc.scaled[id], X_MIN), y: calc.scaled[id] < X_MIN ? 0 : calc.ex[id] }]),
  )
  const tw = useTweened(target)
  const pos = (id: number) => {
    const p = tw.get(id) ?? target.get(id)!
    return { x: px(p.x), y: py(p.y) }
  }
  // a rank number only fits inside a dot that isn't crowded by its neighbours
  const roomy = (id: number) =>
    calc.shown.every((o) => o === id || Math.hypot(pos(o).x - pos(id).x, pos(o).y - pos(id).y) > 20)

  const share = (id: number) => calc.ex[id] / calc.total
  const maxShare = share(calc.shown[0])

  return (
    <figure className="smx" aria-label={d.aria}>
      <svg ref={box} className="smx-curve" viewBox={`0 0 ${W} ${H}`} style={{ height: H }} role="img" aria-label={d.curveAria}>
        {[0, 0.5, 1].map((y) => (
          <g key={y}>
            <line x1={pad.l} x2={W - pad.r} y1={py(y)} y2={py(y)} className="smx-grid" />
            <text x={pad.l - 6} y={py(y) + 4} textAnchor="end" className="smx-tick">
              {y}
            </text>
          </g>
        ))}
        {xTicks.map((x) => (
          <text key={x} x={px(x)} y={H - pad.b + 16} textAnchor="middle" className="smx-tick">
            {x === 0 ? '0' : `−${-x}`}
          </text>
        ))}
        <text x={W - pad.r} y={H - 4} textAnchor="end" className="smx-axis">
          {d.xAxis}
        </text>
        <text x={pad.l} y={12} className="smx-axis">
          {d.yAxis}
        </text>
        <polyline points={curve} className="smx-line" />

        {[...calc.shown].reverse().sort((a, b) => +(a === sel) - +(b === sel)).map((id) => {
          const off = calc.scaled[id] < X_MIN
          const on = id === sel
          const at = pos(id)
          return (
            <g
              key={id}
              className={`smx-dot ${on ? 'on' : ''} ${off ? 'off' : ''}`}
              transform={`translate(${at.x.toFixed(2)} ${at.y.toFixed(2)})`}
              onPointerEnter={() => setPicked(id)}
              onClick={() => setPicked(id)}
            >
              {on && (
                <>
                  <line x1={0} y1={0} x2={0} y2={H - pad.b - at.y} className="smx-stem" />
                  <line x1={0} y1={0} x2={pad.l - at.x} y2={0} className="smx-stem" />
                </>
              )}
              <circle r={on ? 11 : roomy(id) ? 9 : 5} />
              {(on || roomy(id)) && (
                <text textAnchor="middle" dominantBaseline="central" className="smx-rank">
                  {rank(id)}
                </text>
              )}
              {off && rank(id) === calc.shown.findIndex((o) => calc.scaled[o] < X_MIN) + 1 && (
                <text x={14} dominantBaseline="central" className="smx-offnote">
                  {d.offChart}
                </text>
              )}
            </g>
          )
        })}
        {(() => {
          const at = pos(sel)
          const lx = Math.min(Math.max(at.x, pad.l + 30), W - pad.r - 30)
          const ly = at.y - 18
          return (
            <text x={lx} y={Math.max(ly, 14)} textAnchor="middle" className="smx-label">
              “{word(sel)}”
            </text>
          )
        })()}
      </svg>
      <figcaption className="muted small">{d.curveCaption()}</figcaption>

      <div className="smx-table" role="table" aria-label={d.tableAria}>
        <div className="smx-head" role="row">
          <span role="columnheader">{d.colPiece}</span>
          <span role="columnheader">{d.colScore}</span>
          <span role="columnheader" className="smx-scaled">
            {d.colScaled}
          </span>
          <span role="columnheader">{d.colExp}</span>
          <span role="columnheader">{d.colShare}</span>
        </div>
        {calc.shown.map((id) => {
          const on = id === sel
          return (
            <button
              key={id}
              type="button"
              role="row"
              className={`smx-row ${on ? 'on' : ''}`}
              aria-pressed={on}
              onPointerEnter={() => setPicked(id)}
              onFocus={() => setPicked(id)}
              onClick={() => setPicked(id)}
            >
              <span role="cell" className="smx-piece">
                <span className="smx-badge">{rank(id)}</span>
                <span className="smx-word" title={word(id)}>
                  {word(id)}
                </span>
              </span>
              <span role="cell" className="num" style={{ color: logits[id] < 0 ? 'var(--neg)' : 'var(--pos)' }}>
                {fmt(logits[id], 2)}
              </span>
              <span role="cell" className="num smx-scaled">
                {Number.isFinite(calc.scaled[id]) ? fmt(calc.scaled[id], 2) : '−∞'}
              </span>
              <span role="cell" className="smx-cell">
                <span className="num">{fmtExp(calc.ex[id])}</span>
                <span className="smx-bar">
                  <span className="smx-fill exp" style={{ transform: `scaleX(${calc.ex[id]})` }} />
                </span>
              </span>
              <span role="cell" className="smx-cell">
                <span className="num">{pct(share(id))}</span>
                <span className="smx-bar">
                  <span className="smx-fill share" style={{ transform: `scaleX(${share(id) / (maxShare || 1)})` }} />
                </span>
              </span>
            </button>
          )
        })}
        <div className="smx-row rest" role="row">
          <span role="cell" className="smx-piece">
            {d.others(calc.rest)}
          </span>
          <span role="cell" className="smx-scaled" />
          <span role="cell" className="num">
            {fmtExp(calc.restExp)}
          </span>
          <span role="cell" className="num">
            {pct(calc.restExp / calc.total)}
          </span>
        </div>
        <div className="smx-row total" role="row">
          <span role="cell" className="smx-piece">
            {d.total}
          </span>
          <span role="cell" className="smx-scaled" />
          <span role="cell" className="num">
            {calc.total.toFixed(2)}
          </span>
          <span role="cell" className="num">
            100%
          </span>
        </div>
      </div>

      <p className="smx-worked">
        {greedy
          ? d.greedy(word(calc.shown[0]))
          : d.worked({
              piece: word(sel),
              score: plain(logits[sel]),
              top: plain(calc.top),
              temp: temperature.toFixed(2),
              scaled: Math.abs(calc.scaled[sel]) < 0.005 ? '0.00' : calc.scaled[sel].toFixed(2).replace('-', '−'),
              exp: fmtExp(calc.ex[sel]),
              total: calc.total.toFixed(2),
              share: pct(share(sel)),
            })}
      </p>
    </figure>
  )
}
