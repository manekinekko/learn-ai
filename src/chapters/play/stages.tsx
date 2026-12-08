import { Dices } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Term } from '../../components/Term'
import { Bars, fmt, Heatmap, maxAbs, pct, Tile, valueColor, VectorStrip } from '../../components/viz'
import type { TermId } from '../../glossary'
import type { SampleSettings } from '../../model/generate'
import { logitLens, topN, type PosRecord } from '../../model/inspect'
import { pca2 } from '../../model/pca'
import { bpeSteps, showToken, SPACE, TOKENIZER, type Token } from '../../model/tokenizer'
import { CFG, type LoadedModel } from '../../store'
import { STORY_WORDS } from '../../model/corpus'
import { wheelOrder } from './Play'

export type Phase = 'read' | 'attend' | 'think' | 'choose'

export const STAGES: { id: string; short: string; tech: string; phase: Phase }[] = [
  { id: 'prompt', short: 'Your text', tech: 'prompt', phase: 'read' },
  { id: 'tokens', short: 'Cut into pieces', tech: 'tokenizer', phase: 'read' },
  { id: 'embed', short: 'Pieces → numbers', tech: 'embedding', phase: 'read' },
  { id: 'attention', short: 'Look back', tech: 'attention', phase: 'attend' },
  { id: 'ffn', short: 'Think', tech: 'feed-forward', phase: 'think' },
  { id: 'layers', short: 'Repeat floors', tech: 'layers', phase: 'think' },
  { id: 'logits', short: 'Score every piece', tech: 'logits', phase: 'choose' },
  { id: 'softmax', short: 'Scores → chances', tech: 'softmax', phase: 'choose' },
  { id: 'sample', short: 'Spin & pick', tech: 'sampling', phase: 'choose' },
  { id: 'append', short: 'Add it, go again', tech: 'autoregression', phase: 'read' },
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
          <b>In GPT, Claude, Gemini…</b> {real}
        </p>
      )}
    </aside>
  )
}

export function StagePanel(props: PanelProps) {
  const { stage } = props
  const phase = STAGES[stage].phase
  const Panel = [PromptStage, TokenStage, EmbedStage, AttentionStage, FfnStage, LayersStage, LogitStage, SoftmaxStage, SampleStage, AppendStage][stage]
  return (
    <section className={`stage phase-${phase}`} key={stage} aria-label={`Square ${stage + 1}: ${STAGES[stage].short}`}>
      <Panel {...props} />
    </section>
  )
}

const DecodeNote = ({ lap }: { lap: Lap }) =>
  lap.prefill ? null : (
    <p className="decode-note">
      Lap {lap.number}: only the <b>newest</b> piece is processed. Earlier pieces were already worked out in
      previous laps and are reused from the <Term id="kvCache">memory of earlier work</Term>. Faded rows are reused.
    </p>
  )

// ---------------------------------------------------------------- 1 prompt
function PromptStage({ lap, model }: PanelProps) {
  const text = lap.tokens.map((t) => t.text).join('').replaceAll(SPACE, ' ')
  const isChat = text.includes('<bot>')
  return (
    <>
      <Card
        n={1}
        title="Your text goes in"
        term="llm"
        real="exactly the same: the model receives text and returns scores for the next piece. Nothing else."
      >
        <p>
          A language model only ever does <b>one</b> thing: look at some text and guess which piece comes next.
        </p>
        <p>
          To write a whole reply it plays this board once per piece, adding each guess to the text and starting over.
          That loop is called <Term id="autoregressive">one piece at a time, on repeat</Term>.
        </p>
      </Card>
      <div className="viz">
        <p className="label">What {model.name.toLowerCase().replace(/ \(.*/, '')} receives · lap {lap.number}</p>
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
          <p className="muted small">
            This is a chat: the app flattened it into one text using a <Term id="chatTemplate">script format</Term>.
            The dark tiles are <Term id="specialToken">stage directions</Term>. The model simply continues the text after{' '}
            <code>&lt;bot&gt;</code>.
          </p>
        )}
        <div className="loop-diagram" aria-hidden>
          {['text', 'guess next piece', 'add it', 'repeat'].map((s, i) => (
            <span key={s} className="loop-step">
              <b>{i + 1}</b> {s}
            </span>
          ))}
        </div>
        {lap.dropped.length > 0 && (
          <p className="warn">
            Removed characters this tiny tokenizer cannot read: <b>{[...new Set(lap.dropped)].join(' ')}</b>. Real
            tokenizers work on raw bytes, so they can read anything.
          </p>
        )}
      </div>
    </>
  )
}

// ---------------------------------------------------------------- 2 tokens
function TokenStage({ lap }: PanelProps) {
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
      <Card
        n={2}
        title="Cut the text into pieces"
        term="tokenizer"
        real="use the same idea (BPE) with 50,000–250,000 pieces learned from bytes, so they can read any language, emoji or code."
      >
        <p>
          The model cannot read letters. A <Term id="tokenizer">text splitter</Term> cuts the text into{' '}
          <Term id="token">pieces</Term> and replaces each one with its number in the{' '}
          <Term id="vocabulary">dictionary of pieces</Term>.
        </p>
        <p>
          The dictionary was built with <Term id="bpe">glue-the-common-pairs</Term>: start from single letters, glue
          the most frequent pair, repeat. Common words end up as one piece; rare words get spelled out.
        </p>
      </Card>
      <div className="viz">
        <DecodeNote lap={lap} />
        <p className="label">Pieces and their ID numbers · click one to see how it was glued together</p>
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
            <p className="label">
              How “{showToken(wordSteps.at(-1)!.pieces.join(''))}” is built, merge by merge
            </p>
            <ol className="bpe-steps">
              {wordSteps.map((s, i) => (
                <li key={i}>
                  <span className="bpe-pieces">
                    {s.pieces.map((p, j) => (
                      <span key={j} className="bpe-piece">
                        {showToken(p)}
                      </span>
                    ))}
                  </span>
                  {s.merge && (
                    <span className="muted small">
                      glued “{showToken(s.merge.a)}”+“{showToken(s.merge.b)}” (seen {s.merge.count}× in training text)
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )}
        {focusWord === null && (
          <p className="muted small">
            The <b>·</b> marks “a new word starts here” (the space is part of the piece). Try a word the model never
            saw, like “hamster”, in the prompt box: it gets split into smaller pieces.
          </p>
        )}
        <details className="shelf">
          <summary>
            <span>
            The whole dictionary: <b className="num">{TOKENIZER.vocab.length}</b> pieces (highlighted = in your text)
          </span>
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
      <Card
        n={3}
        title="Swap each piece for its meaning numbers"
        term="embedding"
        real={`the same lookup, but with thousands of numbers per piece (GPT-3: 12,288). Ours uses ${CFG.dModel}.`}
      >
        <p>
          Every piece in the dictionary owns a row of {CFG.dModel} learned numbers, its{' '}
          <Term id="embedding">meaning numbers</Term>. The model simply looks up the row for each piece.
        </p>
        <p>
          Nobody wrote these numbers by hand. Training nudged them until pieces used the same way got similar rows.
          That is why animals cluster together on the map.
        </p>
      </Card>
      <div className="viz">
        <DecodeNote lap={lap} />
        <p className="label">
          Each piece becomes a <Term id="vector">list of {CFG.dModel} numbers</Term> · magenta = positive, teal = negative
        </p>
        <div className="vec-list">
          {lap.records.map((r, i) => (
            <div key={i} className={`vec-row ${!lap.prefill && i < lap.records.length - 1 ? 'ghost' : ''}`}>
              <Tile text={word(r.id)} id={r.id} />
              <VectorStrip values={r.embed} max={m} />
            </div>
          ))}
        </div>
        <div className="meaning-map">
          <p className="label">The meaning map: every story word, squashed from {CFG.dModel} numbers down to 2 for drawing</p>
          <svg viewBox="-10 -10 620 300" role="img" aria-label="2D map of word embeddings">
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
      <Card
        n={4}
        title="Look back at the important pieces"
        term="attention"
        real="the same steps, but with dozens of parallel lookers per floor (GPT-3: 96) and 30–130 floors."
      >
        <p>
          Each piece asks: “which earlier pieces matter for me?” It sends out a{' '}
          <Term id="qkv">question (query)</Term>, compares it with every earlier piece’s label (key), and mixes in the
          content (value) of the best matches.
        </p>
        <ol className="substeps">
          <li>
            <Term id="norm">Level the numbers</Term> first.
          </li>
          <li>
            <Term id="position">Add word order</Term> by rotating query and key.
          </li>
          <li>
            Score each pair, <Term id="causalMask">never peeking ahead</Term>.
          </li>
          <li>
            <Term id="softmax">Turn scores into shares</Term> that add up to 100%.
          </li>
          <li>
            Mix the contents and <Term id="residual">add them to the running notes</Term>.
          </li>
        </ol>
      </Card>
      <div className="viz">
        <div className="viz-controls">
          <div className="segmented" role="group" aria-label="Layer">
            {[0, 1].map((l) => (
              <button key={l} aria-pressed={layer === l} onClick={() => setLayer(l)}>
                Floor {l + 1}
              </button>
            ))}
          </div>
          <div className="segmented" role="group" aria-label="Head">
            {[0, 1].map((h) => (
              <button key={h} aria-pressed={head === h} onClick={() => setHead(h)}>
                Looker {h + 1}
              </button>
            ))}
          </div>
          <Term id="head">parallel lookers</Term>
        </div>
        <p className="label">
          Where “{showToken(word(recs[f].id))}” looks · click any piece to change who is looking
        </p>
        <div className="arcs-wrap" ref={wrap}>
          <svg className="arcs" viewBox={`0 0 ${W} 150`} style={{ width: W }} role="img" aria-label="attention arcs">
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
                title={i > f ? 'future piece: hidden by the causal mask' : undefined}
              />
            ))}
          </div>
        </div>
        <p className="insight">
          “{showToken(word(recs[f].id))}” gives <b>{pct(top.p)}</b> of its attention to “{showToken(word(recs[top.i].id))}”.
          {f < n - 1 && ' Pieces to the right are hidden: no peeking ahead.'}
        </p>
        <details className="more">
          <summary>
            <span>See the full table: every piece × every piece (floor {layer + 1}, looker {head + 1})</span>
          </summary>
          <Heatmap
            rows={matrix}
            rowLabels={recs.map((r) => showToken(word(r.id)))}
            colLabels={recs.map((r) => showToken(word(r.id)))}
            highlightRow={f}
          />
          <p className="muted small">
            Rows = who is looking, columns = who is looked at, numbers = % of attention. Striped cells are the future,
            blocked by the <Term id="causalMask">no peeking ahead</Term> rule.
          </p>
        </details>
        <details className="more">
          <summary>
            <span>
            See the raw match scores for “{showToken(word(recs[f].id))}” (<Term id="qkv" tech={false}>query · key</Term>)
          </span>
          </summary>
          <Bars
            mode="signed"
            items={recs[f].layers[layer].scores[head].map((s, j) => ({
              key: j,
              label: showToken(word(recs[j].id)),
              value: s,
              note: `→ ${pct(weights[j])} after softmax`,
            }))}
          />
        </details>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- 5 feed-forward
function FfnStage({ lap }: PanelProps) {
  const [layer, setLayer] = useState(0)
  const r = lap.records[lap.records.length - 1]
  const L = r.layers[layer]
  const m = maxAbs(L.hidden)
  const vm = maxAbs([...L.afterAttn, ...L.afterFfn])
  return (
    <>
      <Card
        n={5}
        title="Think it over"
        term="ffn"
        real="this step holds about two thirds of all the dials. GPT-3 has 49,152 neurons per floor; ours has 32."
      >
        <p>
          Now each piece is processed on its own by a small network of {CFG.hidden}{' '}
          <Term id="neuron">feature detectors</Term>. Each one lights up when it recognises a pattern it learned in
          training, like “we are inside a bird sentence”.
        </p>
        <p>
          The lit-up neurons write their findings back onto the <Term id="residual">running notes</Term>. A{' '}
          <em>gate</em> decides how much of each neuron gets through (that is the “GLU” in SwiGLU).
        </p>
      </Card>
      <div className="viz">
        <div className="viz-controls">
          <div className="segmented" role="group" aria-label="Layer">
            {[0, 1].map((l) => (
              <button key={l} aria-pressed={layer === l} onClick={() => setLayer(l)}>
                Floor {l + 1}
              </button>
            ))}
          </div>
          <span className="muted small">
            Showing the last piece, “{showToken(word(r.id))}”, the one whose notes predict the next piece.
          </span>
        </div>
        <p className="label">{CFG.hidden} neurons · size = how strongly each one fires</p>
        <div className="neurons">
          {L.hidden.map((v, i) => (
            <span
              key={i}
              className="neuron"
              title={`neuron ${i + 1}: ${v.toFixed(3)}`}
              style={{
                background: valueColor(v, m),
                transform: `scale(${0.45 + (Math.abs(v) / (m || 1)) * 0.55})`,
              }}
            />
          ))}
        </div>
        <div className="vec-math">
          <VectorStrip values={L.afterAttn} max={vm} label="notes before" size="lg" />
          <VectorStrip values={L.ffnOut} max={vm} label="+ findings" size="lg" />
          <VectorStrip values={L.afterFfn} max={vm} label="= notes after" size="lg" />
        </div>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- 6 layers
function LayersStage({ lap, model }: PanelProps) {
  const r = lap.records[lap.records.length - 1]
  const rows = [
    { label: 'Start: meaning numbers', vec: r.embed },
    { label: 'Floor 1 · after looking back', vec: r.layers[0].afterAttn },
    { label: 'Floor 1 · after thinking', vec: r.layers[0].afterFfn },
    { label: 'Floor 2 · after looking back', vec: r.layers[1].afterAttn },
    { label: 'Floor 2 · after thinking', vec: r.layers[1].afterFfn },
  ]
  const m = maxAbs(rows.flatMap((x) => x.vec))
  return (
    <>
      <Card
        n={6}
        title="Repeat on every floor"
        term="layer"
        real="GPT-3 stacks 96 floors; today’s large models use roughly 60–130. Each floor has its own dials."
      >
        <p>
          “Look back” + “think” together make one <Term id="layer">floor of the building</Term>. Models stack identical
          floors; each one reads the notes left by the floor below and adds more. Ours has {CFG.layers}.
        </p>
        <p>
          Peek at the notes after each step: if we forced a guess right there, what would it be? Watch the guess sharpen
          as it climbs.
        </p>
      </Card>
      <div className="viz">
        <p className="label">
          The <Term id="residual">running notes</Term> for “{showToken(word(r.id))}”, floor by floor, with the guess they
          would give
        </p>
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
        <p className="muted small">
          This peeking trick is called the “logit lens”; researchers use it to study what real models think mid-way.
        </p>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- 7 logits
function LogitStage({ lap }: PanelProps) {
  const ranked = lap.logits
    .map((v, i) => ({ v, i }))
    .sort((a, b) => b.v - a.v)
  return (
    <>
      <Card
        n={7}
        title="Score every possible next piece"
        term="logits"
        real="the same, but for every one of 50,000–250,000 pieces, at every single step."
      >
        <p>
          The final notes go through one last <Term id="norm">levelling</Term> and are compared with a learned row for
          each of the {TOKENIZER.vocab.length} pieces in the dictionary. Each comparison gives a{' '}
          <Term id="logits">raw score</Term>.
        </p>
        <p>Higher = “more likely to come next”. Scores can be negative; they are not percentages yet.</p>
      </Card>
      <div className="viz">
        <p className="label">Top 12 of {TOKENIZER.vocab.length} raw scores</p>
        <Bars
          mode="signed"
          items={ranked.slice(0, 12).map((x) => ({ key: x.i, label: showToken(word(x.i)), value: x.v }))}
        />
        <p className="muted small">
          …plus {TOKENIZER.vocab.length - 12} more pieces with lower scores. The lowest is “
          {showToken(word(ranked.at(-1)!.i))}” at <span className="num">{fmt(ranked.at(-1)!.v, 1)}</span>.
        </p>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- 8 softmax
function SoftmaxStage({ lap, sampling, setSampling }: PanelProps) {
  const p = useMemo(() => {
    const t = Math.max(sampling.temperature, 0.001)
    const max = Math.max(...lap.logits)
    const ex = lap.logits.map((x) => Math.exp((x - max) / t))
    const s = ex.reduce((a, b) => a + b, 0)
    return ex.map((e) => e / s)
  }, [lap.logits, sampling.temperature])
  const ranked = topN(p, 10)
  return (
    <>
      <Card
        n={8}
        title="Turn scores into chances"
        term="softmax"
        real="identical. Chat apps usually set the creativity knob between 0.2 and 1."
      >
        <p>
          <Term id="softmax">Scores → percentages</Term> makes every score positive and makes them add up to exactly
          100%. Bigger scores get a <em>much</em> bigger share.
        </p>
        <p>
          The <Term id="temperature">creativity knob</Term> divides the scores first. Slide it and watch the chances
          sharpen (low) or flatten (high).
        </p>
      </Card>
      <div className="viz">
        <TemperatureSlider sampling={sampling} setSampling={setSampling} />
        <Bars items={ranked.map((r) => ({ key: r.i, label: showToken(word(r.i)), value: r.p }))} />
        <p className="muted small">
          All {TOKENIZER.vocab.length} chances add up to <b>100%</b>. Top-10 shown here hold{' '}
          <b className="num">{pct(ranked.reduce((a, r) => a + r.p, 0))}</b>.
        </p>
      </div>
    </>
  )
}

function TemperatureSlider({ sampling, setSampling }: Pick<PanelProps, 'sampling' | 'setSampling'>) {
  return (
    <label className="slider">
      <span className="slider-head">
        <Term id="temperature">Creativity knob</Term>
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
        <span>0 · always the favourite</span>
        <span>2 · wild</span>
      </span>
    </label>
  )
}

// ---------------------------------------------------------------- 9 sampling
const WHEEL_COLORS = ['#f5c330', '#2456d6', '#e8770e', '#7a3fd1', '#13985a', '#d7266b', '#87b3ff', '#ffd98a']

function SampleStage({ lap, sampling, setSampling, probs, onSpin }: PanelProps) {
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
      <Card
        n={9}
        title="Spin the wheel, pick one piece"
        term="sampling"
        real="the same weighted pick. It is why asking twice can give two different answers."
      >
        <p>
          Every piece gets a slice of the wheel as big as its chance. A random spin picks one: likely pieces win often,
          unlikely ones sometimes. This is <Term id="sampling">picking the next piece</Term>.
        </p>
        <p>
          Two shortlists cut off the long tail first: <Term id="topK">top-k</Term> keeps the k favourites,{' '}
          <Term id="topP">top-p</Term> keeps favourites until their chances add up to p. Set the knob to 0 for{' '}
          <Term id="greedy">always the favourite</Term>.
        </p>
      </Card>
      <div className="viz sample-viz">
        <div className="wheel-wrap">
          <span className="wheel-pointer" aria-hidden />
          <svg
            className="wheel"
            viewBox={`0 0 ${2 * R} ${2 * R}`}
            style={{ transform: `rotate(${rotation}deg)`, transition: lap.spin ? undefined : 'none' }}
            role="img"
            aria-label="sampling wheel"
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
            <Dices /> {lap.spin ? 'Spin again' : 'Spin'}
          </button>
        </div>
        <div className="sample-side">
          {lap.spin ? (
            <div className="picked" key={lap.spin.r}>
              <span className="label">Picked</span>
              <Tile text={word(lap.spin.id)} state="focus" />
              <span className="num">{pct(probs.probs[lap.spin.id])} chance</span>
            </div>
          ) : (
            <p className="muted">Spin the wheel (or press Next square) to pick.</p>
          )}
          <TemperatureSlider sampling={sampling} setSampling={setSampling} />
          <label className="slider">
            <span className="slider-head">
              <Term id="topK">Shortlist size</Term>
              <b className="num">{sampling.topK || 'off'}</b>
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
              <Term id="topP">Shortlist by total chance</Term>
              <b className="num">{sampling.topP >= 1 ? 'off' : pct(sampling.topP)}</b>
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
              ? 'Knob at 0: the wheel has one slice. Same text in → same text out, every time.'
              : `${order.filter((o) => o.p >= 0.005).length} pieces have a visible slice; the other ${order.filter((o) => o.p < 0.005).length} get slivers too thin to see (but could still win).`}
          </p>
        </div>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- 10 append
function AppendStage({ lap, onNextLap, finished }: PanelProps) {
  const picked = lap.spin?.id
  const isEnd = picked !== undefined && word(picked) === '<end>'
  const rows = lap.records.length
  return (
    <>
      <Card
        n={10}
        title="Add the piece and go again"
        term="autoregressive"
        real="a 500-word answer is roughly 650 laps. The KV cache is why the words then stream out quickly."
      >
        <p>
          The picked piece is glued onto the text and the pawn goes back to square 2. Only the new piece needs work: the{' '}
          <Term id="kvCache">memory of earlier work</Term> keeps every earlier piece’s key and value.
        </p>
        <p>
          The first lap read the whole prompt at once (<Term id="prefill">prefill</Term>); every later lap handles one
          piece (decode). The game ends when the model picks a <Term id="stopToken">“done” signal</Term> or runs out of{' '}
          <Term id="context">short-term memory</Term> ({CFG.context} pieces here).
        </p>
      </Card>
      <div className="viz">
        <div className="append-hero">
          {picked !== undefined ? (
            <>
              <span className="label">Added to the text</span>
              <Tile text={word(picked)} state="new" />
              {isEnd && <p className="insight">That is the “done” signal: the app stops and shows the reply.</p>}
            </>
          ) : (
            <p className="muted">Nothing picked yet: go back to square 9 and spin.</p>
          )}
        </div>
        <p className="label">
          The <Term id="kvCache">KV cache</Term> after this lap: one row per piece, saved keys (K) and values (V) for each floor
        </p>
        <div className="kv" style={{ gridTemplateColumns: `auto repeat(${CFG.layers * 2}, 1fr)` }}>
          <span />
          {Array.from({ length: CFG.layers }).flatMap((_, l) => [
            <span key={`hk${l}`} className="kv-h">
              floor {l + 1} K
            </span>,
            <span key={`hv${l}`} className="kv-h">
              floor {l + 1} V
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
          Start lap {lap.number + 1}
        </button>
      </div>
    </>
  )
}
