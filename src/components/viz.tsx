import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useI18n } from '../i18n'
import { showToken, SPECIAL_TOKENS } from '../model/tokenizer'
import './viz.css'

export const fmt = (v: number, d = 2) => (Number.isFinite(v) ? (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(d) : '—')
export const pct = (p: number) => (p >= 0.995 ? '100%' : p < 0.001 ? '<0.1%' : `${(p * 100).toFixed(p < 0.1 ? 1 : 0)}%`)

/** Diverging color for a value: teal (negative) → white → magenta (positive). */
export function valueColor(v: number, max: number): string {
  const t = Math.max(-1, Math.min(1, v / (max || 1)))
  const a = Math.abs(t)
  const [r, g, b] = t < 0 ? [15, 138, 131] : [194, 53, 122]
  return `rgba(${r},${g},${b},${(a * 0.95).toFixed(3)})`
}

export const maxAbs = (xs: number[]) => xs.reduce((m, x) => (Number.isFinite(x) ? Math.max(m, Math.abs(x)) : m), 0)

/** A token drawn as a letter tile from a board game. */
export function Tile({
  text,
  id,
  state,
  title,
  onClick,
  style,
}: {
  text: string
  id?: number
  state?: 'new' | 'ghost' | 'focus' | 'special' | 'unknown'
  title?: string
  onClick?: () => void
  style?: CSSProperties
}) {
  const special = (SPECIAL_TOKENS as readonly string[]).includes(text)
  const cls = `tile ${state ?? ''} ${special ? 'special' : ''}`
  const body = (
    <>
      <span className="tile-text">{showToken(text)}</span>
      {id !== undefined && <span className="tile-id num">{id}</span>}
    </>
  )
  return onClick ? (
    <button type="button" className={cls} title={title} onClick={onClick} style={style}>
      {body}
    </button>
  ) : (
    <span className={cls} title={title} style={style}>
      {body}
    </span>
  )
}

/** A vector as a strip of colored cells (optionally with the numbers). */
export function VectorStrip({
  values,
  max,
  showNumbers = false,
  size = 'md',
  label,
}: {
  values: number[]
  max?: number
  showNumbers?: boolean
  size?: 'sm' | 'md' | 'lg'
  label?: ReactNode
}) {
  const { t } = useI18n()
  const m = max ?? maxAbs(values)
  return (
    <div className={`vstrip ${size}`}>
      {label && <div className="vstrip-label">{label}</div>}
      <div className="vstrip-cells" role="img" aria-label={t.viz.listOf(values.length)}>
        {values.map((v, i) => (
          <span key={i} className="vcell" style={{ background: valueColor(v, m) }} title={v.toFixed(4)}>
            {showNumbers && <span className="num">{v.toFixed(1)}</span>}
          </span>
        ))}
      </div>
    </div>
  )
}

export interface BarItem {
  key: string | number
  label: ReactNode
  value: number
  highlight?: boolean
  muted?: boolean
  note?: ReactNode
}

/** Horizontal bars. `mode='prob'` shows 0–100%, `mode='signed'` centers zero. */
export function Bars({
  items,
  mode = 'prob',
  color = 'var(--choose)',
  max,
}: {
  items: BarItem[]
  mode?: 'prob' | 'signed'
  color?: string
  max?: number
}) {
  const m = max ?? (mode === 'prob' ? Math.max(...items.map((i) => i.value), 0.0001) : maxAbs(items.map((i) => i.value)))
  return (
    <ul className={`bars ${mode}`}>
      {items.map((it) => {
        const frac = Math.min(1, Math.abs(it.value) / (m || 1))
        const neg = it.value < 0
        return (
          <li key={it.key} className={`${it.highlight ? 'hl' : ''} ${it.muted ? 'muted' : ''}`}>
            <span className="bar-label">{it.label}</span>
            <span className="bar-track">
              {mode === 'signed' && <span className="bar-zero" />}
              <span
                className="bar-fill"
                style={{
                  width: mode === 'signed' ? '50%' : '100%',
                  left: mode === 'signed' && !neg ? '50%' : 0,
                  transformOrigin: mode === 'signed' && neg ? 'right' : 'left',
                  transform: `scaleX(${frac})`,
                  background: mode === 'signed' ? (neg ? 'var(--neg)' : 'var(--pos)') : color,
                }}
              />
            </span>
            <span className="bar-value num">{mode === 'prob' ? pct(it.value) : fmt(it.value, 1)}</span>
            {it.note && <span className="bar-note">{it.note}</span>}
          </li>
        )
      })}
    </ul>
  )
}

/** Grid of values with row/column labels. NaN or −∞ cells render as "masked". */
export function Heatmap({
  rows,
  rowLabels,
  colLabels,
  mode = 'prob',
  highlightRow,
  showNumbers = true,
  color = '122,63,209',
}: {
  rows: number[][]
  rowLabels: ReactNode[]
  colLabels: ReactNode[]
  mode?: 'prob' | 'signed'
  highlightRow?: number
  showNumbers?: boolean
  color?: string
}) {
  const { t } = useI18n()
  const m = useMemo(() => maxAbs(rows.flat()), [rows])
  return (
    <div className="heatmap" style={{ gridTemplateColumns: `auto repeat(${colLabels.length}, minmax(30px, 1fr))` }}>
      <span />
      {colLabels.map((c, j) => (
        <span key={j} className="hm-col">
          {c}
        </span>
      ))}
      {rows.map((row, i) => (
        <div key={i} className={`hm-row ${highlightRow === i ? 'hl' : ''}`} style={{ display: 'contents' }}>
          <span className="hm-rowlabel">{rowLabels[i]}</span>
          {row.map((v, j) => {
            const masked = !Number.isFinite(v) || (mode === 'prob' && j > i && v === 0 && rows.length === colLabels.length)
            const bg = masked
              ? undefined
              : mode === 'prob'
                ? `rgba(${color},${Math.min(1, v * 1.1).toFixed(3)})`
                : valueColor(v, m)
            return (
              <span
                key={j}
                className={`hm-cell ${masked ? 'masked' : ''} ${mode === 'prob' && v > 0.55 ? 'dark' : ''}`}
                style={{ background: bg }}
                title={masked ? t.viz.futureCell : v.toFixed(3)}
              >
                {showNumbers && !masked && <span className="num">{mode === 'prob' ? Math.round(v * 100) : v.toFixed(1)}</span>}
              </span>
            )
          })}
        </div>
      ))}
    </div>
  )
}

/** Simple line chart (loss curves, schedules). */
export function LineChart({
  series,
  height = 160,
  yLabel,
  xLabel,
  yMax,
}: {
  series: { values: number[]; color: string; label: string }[]
  height?: number
  yLabel?: string
  xLabel?: string
  yMax?: number
}) {
  const box = useRef<SVGSVGElement>(null)
  const [W, setW] = useState(600)
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(Math.max(240, e.contentRect.width)))
    if (box.current) ro.observe(box.current)
    return () => ro.disconnect()
  }, [])
  const H = height
  const pad = { l: 52, r: 10, t: 10, b: 26 }
  const n = Math.max(2, ...series.map((s) => s.values.length))
  const top = yMax ?? Math.max(0.001, ...series.flatMap((s) => s.values))
  const x = (i: number) => pad.l + (i / (n - 1)) * (W - pad.l - pad.r)
  const y = (v: number) => pad.t + (1 - Math.min(v, top) / top) * (H - pad.t - pad.b)
  const ticks = [0, top / 2, top]
  return (
    <svg ref={box} className="linechart" viewBox={`0 0 ${W} ${H}`} style={{ height: H }} role="img" aria-label={yLabel}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="lc-grid" />
          <text x={pad.l - 6} y={y(t) + 4} textAnchor="end" className="lc-tick">
            {t === 0 ? '0' : t >= 1 ? t.toFixed(1) : t >= 0.01 ? t.toFixed(2) : t.toFixed(4)}
          </text>
        </g>
      ))}
      {series.map((s) =>
        s.values.length > 1 ? (
          <polyline
            key={s.label}
            fill="none"
            stroke={s.color}
            strokeWidth={2.5}
            strokeLinejoin="round"
            points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
          />
        ) : null,
      )}
      {xLabel && (
        <text x={W - pad.r} y={H - 6} textAnchor="end" className="lc-axis">
          {xLabel}
        </text>
      )}
    </svg>
  )
}
