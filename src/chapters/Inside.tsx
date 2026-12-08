import { useEffect, useMemo, useRef, useState } from 'react'
import { Term } from '../components/Term'
import { valueColor } from '../components/viz'
import type { TermId } from '../glossary'
import { layerKeys, lk, type LayerKey } from '../model/model'
import type { Tensor } from '../model/autograd'
import { showToken, TOKENIZER } from '../model/tokenizer'
import { CFG, useModels, type ModelId } from '../store'
import './inside.css'

interface Group {
  id: string
  label: string
  term: TermId
  color: string
  keys: string[]
}

const LAYER_INFO: Record<LayerKey, { plain: string; tech: string; group: string }> = {
  attn_norm: { plain: 'Leveller before looking back', tech: 'attention RMSNorm gains', group: 'norm' },
  wq: { plain: 'Question maker', tech: 'W_Q (query projection)', group: 'attn' },
  wk: { plain: 'Label maker', tech: 'W_K (key projection)', group: 'attn' },
  wv: { plain: 'Content maker', tech: 'W_V (value projection)', group: 'attn' },
  wo: { plain: 'Mixer after looking back', tech: 'W_O (output projection)', group: 'attn' },
  ffn_norm: { plain: 'Leveller before thinking', tech: 'FFN RMSNorm gains', group: 'norm' },
  w_gate: { plain: 'Neuron gates', tech: 'W_gate (SwiGLU)', group: 'ffn' },
  w_up: { plain: 'Neuron inputs', tech: 'W_up (SwiGLU)', group: 'ffn' },
  w_down: { plain: 'Neuron outputs', tech: 'W_down', group: 'ffn' },
}

const TENSORS: { key: string; plain: string; tech: string; group: string }[] = [
  { key: 'tok_emb', plain: 'Meaning numbers: one column per piece', tech: 'token embedding table', group: 'emb' },
  ...Array.from({ length: CFG.layers }).flatMap((_, l) =>
    layerKeys.map((k) => ({ key: lk(l, k), plain: `Floor ${l + 1} · ${LAYER_INFO[k].plain}`, tech: LAYER_INFO[k].tech, group: LAYER_INFO[k].group })),
  ),
  { key: 'final_norm', plain: 'Final leveller', tech: 'final RMSNorm gains', group: 'norm' },
  { key: 'lm_head', plain: 'Scorer: one column per piece', tech: 'LM head (unembedding)', group: 'head' },
]

const SECTIONS: { title: string; rows: string[][] }[] = [
  { title: 'Reading in: the dictionary of meaning numbers', rows: [['tok_emb']] },
  ...Array.from({ length: CFG.layers }, (_, l) => ({
    title: `Floor ${l + 1}: looking back, then thinking`,
    rows: [
      [lk(l, 'attn_norm')],
      [lk(l, 'wq'), lk(l, 'wk'), lk(l, 'wv'), lk(l, 'wo')],
      [lk(l, 'ffn_norm')],
      [lk(l, 'w_gate'), lk(l, 'w_up'), lk(l, 'w_down')],
    ],
  })),
  { title: 'Writing out: final leveller and the scorer', rows: [['final_norm'], ['lm_head']] },
]

const GROUPS: Group[] = [
  { id: 'emb', label: 'Meaning numbers', term: 'embedding', color: 'var(--read)', keys: [] },
  { id: 'attn', label: 'Looking back', term: 'attention', color: 'var(--attend)', keys: [] },
  { id: 'ffn', label: 'Thinking', term: 'ffn', color: 'var(--think)', keys: [] },
  { id: 'norm', label: 'Levellers', term: 'norm', color: 'var(--ink-3)', keys: [] },
  { id: 'head', label: 'Scorer', term: 'logits', color: 'var(--choose)', keys: [] },
]

export function Inside() {
  const { models } = useModels()
  const [modelId, setModelId] = useState<ModelId>('base')
  const model = models[modelId] ?? models.base!
  const counts = useMemo(() => {
    const c: Record<string, number> = {}
    for (const t of TENSORS) c[t.group] = (c[t.group] ?? 0) + model.params[t.key].data.length
    return c
  }, [model])
  const total = Object.values(counts).reduce((a, b) => a + b, 0)

  return (
    <div className="page inside">
      <section className="i-hero">
        <h1>Inside the box: every single dial</h1>
        <p className="lede">
          This is the entire model. {total.toLocaleString('en')} numbers, nothing else: no word lists, no rules, no
          database. Each square below is one <Term id="parameter">learned number</Term>; magenta is positive, teal is
          negative. Everything the model “knows” is in these patterns.
        </p>
        <div className="segmented" role="group" aria-label="Model">
          {(['base', 'chat', 'yours'] as ModelId[]).map((id) =>
            models[id] ? (
              <button key={id} aria-pressed={modelId === id} onClick={() => setModelId(id)}>
                {id === 'base' ? 'Base model' : id === 'chat' ? 'Chat model' : 'Your model'}
              </button>
            ) : null,
          )}
        </div>
      </section>

      <section className="i-where card">
        <h2>Where the dials live</h2>
        <div className="i-stack" role="img" aria-label="share of parameters per part">
          {GROUPS.map((g) => (
            <span key={g.id} style={{ flexGrow: counts[g.id] ?? 0, background: g.color }} title={`${g.label}: ${counts[g.id]}`} />
          ))}
        </div>
        <ul className="i-legend">
          {GROUPS.map((g) => (
            <li key={g.id}>
              <i style={{ background: g.color }} />
              <Term id={g.term}>{g.label}</Term>
              <span className="num">
                {(counts[g.id] ?? 0).toLocaleString('en')} · {(((counts[g.id] ?? 0) / total) * 100).toFixed(0)}%
              </span>
            </li>
          ))}
        </ul>
        <p className="muted small">
          In a tiny model the dictionary tables (meaning numbers and scorer) take a big share. In large models it flips:
          the thinking and looking-back parts hold the vast majority of the dials.
        </p>
      </section>

      {SECTIONS.map((sec) => (
        <section key={sec.title} className="i-section">
          <h2>{sec.title}</h2>
          {sec.rows.map((keys) => {
            const items = TENSORS.filter((t) => keys.includes(t.key))
            const slim = items.every((t) => model.params[t.key].rows === 1)
            return (
              <div key={keys.join()} className={`i-tensors ${slim ? 'slim' : `cols-${items.length}`}`}>
                {items.map((t) => (
                  <TensorView
                    key={t.key}
                    name={t.key}
                    plain={t.plain.replace(/^Floor \d · /, '')}
                    tech={t.tech}
                    tensor={model.params[t.key]}
                    color={GROUPS.find((g) => g.id === t.group)!.color}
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
          {rows} × {cols} = {tensor.data.length.toLocaleString('en')}
          {flip && !isEmb ? ' · shown on its side' : ''}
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
            const piece = isEmb || isHead ? ` · piece “${TOKENIZER_LABEL(j)}”` : ''
            setHover(`row ${i + 1}, column ${j + 1}${piece}: ${v}`)
          }}
          onMouseLeave={() => setHover(null)}
          role="img"
          aria-label={`${plain}: ${tensor.rows} by ${tensor.cols} numbers`}
        />
      </div>
      <p className="tensor-hover">{hover ?? 'Hover the grid to read a dial.'}</p>
    </figure>
  )
}

const TOKENIZER_LABEL = (i: number) => showToken(TOKENIZER.vocab[i])
