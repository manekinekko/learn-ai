import { useEffect, useMemo, useRef, useState } from 'react'
import { Term } from '../components/Term'
import { valueColor } from '../components/viz'
import type { TermId } from '../glossary'
import { fmtNum, useI18n, type Messages } from '../i18n'
import { layerKeys, lk, type LayerKey } from '../model/model'
import type { Tensor } from '../model/autograd'
import { showToken, TOKENIZER } from '../model/tokenizer'
import { CFG, useModels, type ModelId } from '../store'
import './inside.css'

type GroupId = keyof Messages['inside']['groups']
type TensorName = keyof Messages['inside']['tensors']

interface Group {
  id: GroupId
  term: TermId
  color: string
}

// Plain names come from `t.inside.tensors`; the English `tech` names stay here.
const LAYER_INFO: Record<LayerKey, { tech: string; group: GroupId }> = {
  attn_norm: { tech: 'attention RMSNorm gains', group: 'norm' },
  wq: { tech: 'W_Q (query projection)', group: 'attn' },
  wk: { tech: 'W_K (key projection)', group: 'attn' },
  wv: { tech: 'W_V (value projection)', group: 'attn' },
  wo: { tech: 'W_O (output projection)', group: 'attn' },
  ffn_norm: { tech: 'FFN RMSNorm gains', group: 'norm' },
  w_gate: { tech: 'W_gate (SwiGLU)', group: 'ffn' },
  w_up: { tech: 'W_up (SwiGLU)', group: 'ffn' },
  w_down: { tech: 'W_down', group: 'ffn' },
}

const TENSORS: { key: string; name: TensorName; tech: string; group: GroupId }[] = [
  { key: 'tok_emb', name: 'tok_emb', tech: 'token embedding table', group: 'emb' },
  ...Array.from({ length: CFG.layers }).flatMap((_, l) =>
    layerKeys.map((k) => ({ key: lk(l, k), name: k, tech: LAYER_INFO[k].tech, group: LAYER_INFO[k].group })),
  ),
  { key: 'final_norm', name: 'final_norm', tech: 'final RMSNorm gains', group: 'norm' },
  { key: 'lm_head', name: 'lm_head', tech: 'LM head (unembedding)', group: 'head' },
]

const SECTIONS: { id: string; floor?: number; rows: string[][] }[] = [
  { id: 'in', rows: [['tok_emb']] },
  ...Array.from({ length: CFG.layers }, (_, l) => ({
    id: `floor${l}`,
    floor: l + 1,
    rows: [
      [lk(l, 'attn_norm')],
      [lk(l, 'wq'), lk(l, 'wk'), lk(l, 'wv'), lk(l, 'wo')],
      [lk(l, 'ffn_norm')],
      [lk(l, 'w_gate'), lk(l, 'w_up'), lk(l, 'w_down')],
    ],
  })),
  { id: 'out', rows: [['final_norm'], ['lm_head']] },
]

const GROUPS: Group[] = [
  { id: 'emb', term: 'embedding', color: 'var(--read)' },
  { id: 'attn', term: 'attention', color: 'var(--attend)' },
  { id: 'ffn', term: 'ffn', color: 'var(--think)' },
  { id: 'norm', term: 'norm', color: 'var(--ink-3)' },
  { id: 'head', term: 'logits', color: 'var(--choose)' },
]

export function Inside() {
  const { lang, t } = useI18n()
  const ti = t.inside
  const { models } = useModels()
  const [modelId, setModelId] = useState<ModelId>('base')
  const model = models[modelId] ?? models.base!
  const counts = useMemo(() => {
    const c: Record<string, number> = {}
    for (const tn of TENSORS) c[tn.group] = (c[tn.group] ?? 0) + model.params[tn.key].data.length
    return c
  }, [model])
  const total = Object.values(counts).reduce((a, b) => a + b, 0)

  return (
    <div className="page inside">
      <section className="i-hero">
        <h1>{ti.title}</h1>
        <p className="lede">{ti.lede(fmtNum(total, lang))}</p>
        <div className="segmented" role="group" aria-label={ti.modelAria}>
          {(['base', 'chat', 'yours'] as ModelId[]).map((id) =>
            models[id] ? (
              <button key={id} aria-pressed={modelId === id} onClick={() => setModelId(id)}>
                {t.common.models[id]}
              </button>
            ) : null,
          )}
        </div>
      </section>

      <section className="i-where card">
        <h2>{ti.whereTitle}</h2>
        <div className="i-stack" role="img" aria-label={ti.stackAria}>
          {GROUPS.map((g) => (
            <span key={g.id} style={{ flexGrow: counts[g.id] ?? 0, background: g.color }} title={`${ti.groups[g.id]}: ${fmtNum(counts[g.id] ?? 0, lang)}`} />
          ))}
        </div>
        <ul className="i-legend">
          {GROUPS.map((g) => (
            <li key={g.id}>
              <i style={{ background: g.color }} />
              <Term id={g.term}>{ti.groups[g.id]}</Term>
              <span className="num">
                {fmtNum(counts[g.id] ?? 0, lang)} · {(((counts[g.id] ?? 0) / total) * 100).toFixed(0)}%
              </span>
            </li>
          ))}
        </ul>
        <p className="muted small">{ti.legendNote}</p>
      </section>

      {SECTIONS.map((sec) => (
        <section key={sec.id} className="i-section">
          <h2>{sec.floor ? ti.sectionFloor(sec.floor) : sec.id === 'in' ? ti.sectionIn : ti.sectionOut}</h2>
          {sec.rows.map((keys) => {
            const items = TENSORS.filter((tn) => keys.includes(tn.key))
            const slim = items.every((tn) => model.params[tn.key].rows === 1)
            return (
              <div key={keys.join()} className={`i-tensors ${slim ? 'slim' : `cols-${items.length}`}`}>
                {items.map((tn) => (
                  <TensorView
                    key={tn.key}
                    name={tn.key}
                    plain={ti.tensors[tn.name]}
                    tech={tn.tech}
                    tensor={model.params[tn.key]}
                    color={GROUPS.find((g) => g.id === tn.group)!.color}
                  />
                ))}
              </div>
            )
          })}
        </section>
      ))}
    </div>
  )
}

function TensorView({ name, plain, tech, tensor, color }: { name: string; plain: string; tech: string; tensor: Tensor; color: string }) {
  const { lang, t } = useI18n()
  const canvas = useRef<HTMLCanvasElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState<string | null>(null)
  const [boxW, setBoxW] = useState(360)
  const isEmb = name === 'tok_emb'
  const isHead = name === 'lm_head'
  // Shown on its side: the embedding table (so both dictionary tables read "one column per piece")
  // and W_down (so all three feed-forward matrices read "one column per neuron").
  const flip = isEmb || name.endsWith('w_down')
  const rows = flip ? tensor.cols : tensor.rows
  const cols = flip ? tensor.rows : tensor.cols
  const at = (i: number, j: number) => (flip ? tensor.get(j, i) : tensor.get(i, j))
  const max = useMemo(() => tensor.data.reduce((m, v) => Math.max(m, Math.abs(v)), 0), [tensor])
  const cell = Math.max(3, Math.min(rows === 1 ? 22 : 26, (boxW - 12) / cols))
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setBoxW(e.contentRect.width))
    if (box.current) ro.observe(box.current)
    return () => ro.disconnect()
  }, [])
  useEffect(() => {
    const c = canvas.current
    if (!c) return
    const ctx = c.getContext('2d')!
    const dpr = window.devicePixelRatio || 1
    c.width = cols * cell * dpr
    c.height = rows * cell * dpr
    ctx.scale(dpr, dpr)
    const gap = cell > 5 ? 1 : 0
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < cols; j++) {
        ctx.fillStyle = '#fff'
        ctx.fillRect(j * cell, i * cell, cell, cell)
        ctx.fillStyle = valueColor(at(i, j), max)
        ctx.fillRect(j * cell, i * cell, cell - gap, cell - gap)
      }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tensor, cell, max, rows, cols])
  return (
    <figure className={`tensor card ${isEmb || isHead ? 'wide' : ''}`}>
      <figcaption>
        <span className="tensor-dot" style={{ background: color }} />
        <span className="tensor-plain">{plain}</span>
        <span className="term-tech">{tech}</span>
        <span className="tensor-shape num">
          {rows} × {cols} = {fmtNum(tensor.data.length, lang)}
          {flip && !isEmb ? t.inside.sideways : ''}
        </span>
      </figcaption>
      <div className="tensor-canvas" ref={box}>
        <canvas
          ref={canvas}
          style={{ width: cols * cell, height: rows * cell }}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            const j = Math.floor(((e.clientX - r.left) / r.width) * cols)
            const i = Math.floor(((e.clientY - r.top) / r.height) * rows)
            if (i < 0 || j < 0 || i >= rows || j >= cols) return
            const v = at(i, j).toFixed(4)
            setHover(t.inside.hover(i + 1, j + 1, isEmb || isHead ? TOKENIZER_LABEL(j) : null, v))
          }}
          onMouseLeave={() => setHover(null)}
          role="img"
          aria-label={t.inside.tensorAria(plain, tensor.rows, tensor.cols)}
        />
      </div>
      <p className="tensor-hover">{hover ?? t.inside.hoverHint}</p>
    </figure>
  )
}

const TOKENIZER_LABEL = (i: number) => showToken(TOKENIZER.vocab[i])
