import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'

/** A number with a real minus sign and fixed decimals (no plus sign). */
export const num = (v: number, d = 2) => {
  if (!Number.isFinite(v)) return v > 0 ? '∞' : '−∞'
  const s = Math.abs(v).toFixed(d)
  return v < 0 && Number(s) !== 0 ? `−${s}` : s
}

/** Signed value colour: magenta for positive, teal for negative (never the phase hues). */
export const signColor = (v: number) => (v > 0.0005 ? 'var(--pos)' : v < -0.0005 ? 'var(--neg)' : 'var(--ink-2)')

export function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format = (v) => num(v),
}: {
  label: ReactNode
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  format?: (v: number) => string
}) {
  return (
    <label className="m-slider">
      <span className="m-slider-head">
        <span>{label}</span>
        <b className="num">{format(value)}</b>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} />
    </label>
  )
}

export function Readout({ label, value, color, big }: { label: ReactNode; value: string; color?: string; big?: boolean }) {
  return (
    <div className={`m-readout${big ? ' big' : ''}`}>
      <span className="label">{label}</span>
      <b className="num" style={color ? { color } : undefined}>
        {value}
      </b>
    </div>
  )
}

function useWidth(min = 260) {
  const ref = useRef<SVGSVGElement>(null)
  const [w, setW] = useState(560)
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(Math.max(min, e.contentRect.width)))
    if (ref.current) ro.observe(ref.current)
    return () => ro.disconnect()
  }, [min])
  return [ref, w] as const
}

export interface Scale {
  px: (x: number) => number
  py: (y: number) => number
  W: number
  H: number
}

/** Samples `f` over [x0, x1] into SVG polyline points (non-finite values are skipped). */
export function curve(f: (x: number) => number, x0: number, x1: number, s: Scale, n = 160): string {
  const pts: string[] = []
  for (let k = 0; k <= n; k++) {
    const x = x0 + ((x1 - x0) * k) / n
    const y = f(x)
    if (Number.isFinite(y)) pts.push(`${s.px(x).toFixed(1)},${s.py(y).toFixed(1)}`)
  }
  return pts.join(' ')
}

/** A function plot with grid, axes and ticks. `children` draws curves and markers with the scale. */
export function Plot({
  x: [x0, x1],
  y: [y0, y1],
  xTicks,
  yTicks,
  height = 220,
  xLabel,
  yLabel,
  aria,
  fmtX = (v) => num(v, 0),
  fmtY = (v) => num(v, 1),
  children,
}: {
  x: [number, number]
  y: [number, number]
  xTicks: number[]
  yTicks: number[]
  height?: number
  xLabel?: string
  yLabel?: string
  aria: string
  fmtX?: (v: number) => string
  fmtY?: (v: number) => string
  children: (s: Scale) => ReactNode
}) {
  const [ref, W] = useWidth()
  const H = height
  const pad = { l: 44, r: 14, t: 24, b: 30 }
  const px = (x: number) => pad.l + ((x - x0) / (x1 - x0)) * (W - pad.l - pad.r)
  const py = (y: number) => pad.t + (1 - (y - y0) / (y1 - y0)) * (H - pad.t - pad.b)
  const clip = `m-clip-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const s = { px, py, W, H }
  return (
    <svg ref={ref} className="m-plot" viewBox={`0 0 ${W} ${H}`} style={{ height: H }} role="img" aria-label={aria}>
      <defs>
        <clipPath id={clip}>
          <rect x={pad.l - 12} y={pad.t - 12} width={W - pad.l - pad.r + 24} height={H - pad.t - pad.b + 24} />
        </clipPath>
      </defs>
      {yTicks.map((y) => (
        <g key={`y${y}`}>
          <line x1={pad.l} x2={W - pad.r} y1={py(y)} y2={py(y)} className={y === 0 ? 'm-axis' : 'm-grid'} />
          <text x={pad.l - 6} y={py(y) + 4} textAnchor="end" className="m-tick">
            {fmtY(y)}
          </text>
        </g>
      ))}
      {xTicks.map((x) => (
        <g key={`x${x}`}>
          {x === 0 && x0 < 0 && <line x1={px(0)} x2={px(0)} y1={pad.t} y2={H - pad.b} className="m-axis" />}
          <text x={px(x)} y={H - pad.b + 17} textAnchor="middle" className="m-tick">
            {fmtX(x)}
          </text>
        </g>
      ))}
      {xLabel && (
        <text x={W - pad.r} y={H - pad.b - 6} textAnchor="end" className="m-axis-label">
          {xLabel}
        </text>
      )}
      {yLabel && (
        <text x={pad.l + 6} y={14} className="m-axis-label">
          {yLabel}
        </text>
      )}
      <g clipPath={`url(#${clip})`}>{children(s)}</g>
    </svg>
  )
}

export interface Vec {
  id: string
  x: number
  y: number
  label: string
  color: string
  drag?: boolean
  faded?: boolean
}

const SIZE = 300

/** Arrow from the origin, with its own arrowhead so each arrow keeps its colour. */
function Arrow({ x, y, color, faded }: { x: number; y: number; color: string; faded?: boolean }) {
  const len = Math.hypot(x, y)
  if (len < 1) return null
  const ux = x / len
  const uy = y / len
  const head = Math.min(11, len)
  const hx = x - ux * head
  const hy = y - uy * head
  return (
    <g opacity={faded ? 0.4 : 1} style={{ color }}>
      <line x1={0} y1={0} x2={hx} y2={hy} stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeDasharray={faded ? '4 5' : undefined} />
      <polygon points={`${x},${y} ${hx - uy * 6},${hy + ux * 6} ${hx + uy * 6},${hy - ux * 6}`} fill="currentColor" />
    </g>
  )
}

/**
 * A square plane (−range…range on both axes) with arrows from the origin.
 * Draggable arrows follow the pointer, or the arrow keys when focused (Shift = bigger steps).
 */
export function VectorPlane({
  vectors,
  range = 3,
  onMove,
  aria,
  children,
}: {
  vectors: Vec[]
  range?: number
  onMove?: (id: string, x: number, y: number) => void
  aria: string
  children?: (toPx: (x: number, y: number) => [number, number]) => ReactNode
}) {
  const svg = useRef<SVGSVGElement>(null)
  const [dragging, setDragging] = useState<string | null>(null)
  const k = SIZE / 2 / range
  const toPx = (x: number, y: number): [number, number] => [x * k, -y * k]
  const clamp = (v: number) => Math.max(-range, Math.min(range, v))
  const round = (v: number) => Math.round(v * 20) / 20

  const move = (e: PointerEvent) => {
    if (!dragging || !onMove || !svg.current) return
    const r = svg.current.getBoundingClientRect()
    const sx = ((e.clientX - r.left) / r.width - 0.5) * SIZE
    const sy = ((e.clientY - r.top) / r.height - 0.5) * SIZE
    onMove(dragging, clamp(round(sx / k)), clamp(round(-sy / k)))
  }
  const key = (v: Vec) => (e: KeyboardEvent) => {
    const step = e.shiftKey ? 0.5 : 0.1
    const d = ({ ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] } as Record<string, number[]>)[e.key]
    if (!d || !onMove) return
    e.preventDefault()
    onMove(v.id, clamp(round(v.x + d[0])), clamp(round(v.y + d[1])))
  }
  const ticks = Array.from({ length: 2 * range + 1 }, (_, i) => i - range)

  return (
    <svg
      ref={svg}
      className={`m-plane${dragging ? ' dragging' : ''}`}
      viewBox={`${-SIZE / 2} ${-SIZE / 2} ${SIZE} ${SIZE}`}
      role="group"
      aria-label={aria}
      onPointerMove={move}
      onPointerUp={() => setDragging(null)}
      onPointerCancel={() => setDragging(null)}
    >
      {ticks.map((t) => (
        <g key={t}>
          <line x1={t * k} x2={t * k} y1={-SIZE / 2} y2={SIZE / 2} className={t === 0 ? 'm-axis' : 'm-grid'} />
          <line y1={t * k} y2={t * k} x1={-SIZE / 2} x2={SIZE / 2} className={t === 0 ? 'm-axis' : 'm-grid'} />
        </g>
      ))}
      {children?.(toPx)}
      {vectors.map((v) => {
        const [x, y] = toPx(v.x, v.y)
        return <Arrow key={v.id} x={x} y={y} color={v.color} faded={v.faded} />
      })}
      {vectors.map((v) => {
        const [x, y] = toPx(v.x, v.y)
        const len = Math.hypot(x, y) || 1
        let lx = x + (x / len) * 20
        let ly = y + (y / len) * 20
        // near the left/right edge, tuck the label inside, above or below the tip
        const anchor = lx > SIZE / 2 - 50 ? 'end' : lx < -SIZE / 2 + 50 ? 'start' : 'middle'
        if (anchor !== 'middle') {
          lx = Math.max(-SIZE / 2 + 6, Math.min(SIZE / 2 - 6, x))
          ly = y + (y <= 0 ? 20 : -20)
        }
        ly = Math.max(-SIZE / 2 + 12, Math.min(SIZE / 2 - 12, ly))
        return (
          <g key={v.id}>
            {!v.faded && (
              <text x={lx} y={ly} textAnchor={anchor} dominantBaseline="central" className="m-vlabel" style={{ fill: v.color }}>
                {v.label}
              </text>
            )}
            {v.drag && (
              <circle
                cx={x}
                cy={y}
                r={13}
                className="m-handle"
                style={{ stroke: v.color }}
                tabIndex={0}
                role="slider"
                aria-label={v.label}
                aria-valuetext={`(${num(v.x)}, ${num(v.y)})`}
                onKeyDown={key(v)}
                onPointerDown={(e) => {
                  e.preventDefault()
                  svg.current?.setPointerCapture(e.pointerId)
                  setDragging(v.id)
                }}
              />
            )}
          </g>
        )
      })}
    </svg>
  )
}

/** Horizontal bars centred on 0 (teal left for negative, magenta right for positive). */
export function SignedBars({ values, max, labels }: { values: number[]; max: number; labels?: string[] }) {
  return (
    <div className={`m-bars${labels ? '' : ' no-labels'}`}>
      {values.map((v, i) => (
        <div key={i} className="m-bar-row">
          {labels && <span className="m-bar-label">{labels[i]}</span>}
          <span className="m-bar-track">
            <span
              className={`m-bar-fill ${v < 0 ? 'neg' : 'pos'}`}
              style={{ transform: `scaleX(${Math.min(1, Math.abs(v) / (max || 1))})` }}
            />
          </span>
          <b className="num" style={{ color: signColor(v) }}>
            {num(v)}
          </b>
        </div>
      ))}
    </div>
  )
}
