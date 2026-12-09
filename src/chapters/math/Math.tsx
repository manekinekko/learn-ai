import { ArrowLeft, ArrowRight, BookOpen, Check, Code, ExternalLink, Link } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { fmtNum, useI18n } from '../../i18n'
import { isMathId, MATH_BOOK, MATH_CODE, MATH_GROUPS, MATH_IDS, MATH_LEARN, MATH_TECH, mathHref, type MathCtx, type MathId } from '../../mathFns'
import { CFG, PARAM_COUNT } from '../../store'
import { HEAD_DIM } from '../../model/inspect'
import {
  AttentionPanel,
  CrossEntropyPanel,
  DotPanel,
  GradientPanel,
  MatmulPanel,
  QuantizePanel,
  RmsPanel,
  RopePanel,
  SchedulePanel,
  SigmoidPanel,
  SiluPanel,
  SoftmaxPanel,
} from './panels'
import './math.css'

const REPO_URL = 'https://github.com/manekinekko/learn-ai'

/** `#math/<id>`; also accepts any letter case and dashes (e.g. #math/cross-entropy). */
const fromHash = (): MathId => {
  const raw = decodeURIComponent(window.location.hash.slice(1).split('/')[1] ?? '')
  if (isMathId(raw)) return raw
  const key = raw.replace(/[-_\s]/g, '').toLowerCase()
  return MATH_IDS.find((id) => id.toLowerCase() === key) ?? MATH_IDS[0]
}

function useMathFn(): MathId {
  const [fn, setFn] = useState(fromHash)
  useEffect(() => {
    const on = () => setFn(fromHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return fn
}

// ---- formula typesetting (plain HTML, no math library)
const Frac = ({ n, d }: { n: ReactNode; d: ReactNode }) => (
  <span className="fx-frac">
    <span>{n}</span>
    <span>{d}</span>
  </span>
)
const V = ({ children }: { children: ReactNode }) => <i className="fx-v">{children}</i>
const Sqrt = ({ children }: { children: ReactNode }) => (
  <span className="fx-sqrt">
    √<span>{children}</span>
  </span>
)

const FORMULAS: Record<MathId, ReactNode> = {
  dot: (
    <>
      <span>
        <V>a</V> · <V>b</V> = Σ<sub>i</sub> <V>a</V>
        <sub>i</sub> <V>b</V>
        <sub>i</sub> = |<V>a</V>| |<V>b</V>| cos <V>θ</V>
      </span>
      <span>
        cos <V>θ</V> = <Frac n={<><V>a</V> · <V>b</V></>} d={<>|<V>a</V>| |<V>b</V>|</>} />
      </span>
    </>
  ),
  matmul: (
    <span>
      <V>y</V>
      <sub>j</sub> = Σ<sub>i</sub> <V>x</V>
      <sub>i</sub> <V>W</V>
      <sub>ij</sub>
    </span>
  ),
  softmax: (
    <span>
      <V>p</V>
      <sub>i</sub> ={' '}
      <Frac
        n={
          <>
            e<sup>(<V>s</V><sub>i</sub> − max <V>s</V>) / <V>T</V></sup>
          </>
        }
        d={
          <>
            Σ<sub>j</sub> e<sup>(<V>s</V><sub>j</sub> − max <V>s</V>) / <V>T</V></sup>
          </>
        }
      />
    </span>
  ),
  attention: (
    <>
      <span>
        <V>w</V>
        <sub>i</sub> = softmax<sub>i</sub>(
        <Frac n={<><V>q</V> · <V>k</V><sub>i</sub></>} d={<Sqrt><V>d</V></Sqrt>} />)
      </span>
      <span>
        out = Σ<sub>i</sub> <V>w</V>
        <sub>i</sub> <V>v</V>
        <sub>i</sub>
      </span>
    </>
  ),
  rope: (
    <>
      <span>
        <V>θ</V>
        <sub>i</sub>(<V>m</V>) = <Frac n={<V>m</V>} d={<>10000<sup>2i/d</sup></>} />
      </span>
      <span>
        (<V>x</V>, <V>y</V>) → (<V>x</V> cos <V>θ</V> − <V>y</V> sin <V>θ</V>, <V>x</V> sin <V>θ</V> + <V>y</V> cos <V>θ</V>)
      </span>
    </>
  ),
  rmsnorm: (
    <span>
      <V>y</V>
      <sub>i</sub> ={' '}
      <Frac
        n={
          <>
            <V>x</V>
            <sub>i</sub>
          </>
        }
        d={
          <Sqrt>
            <Frac n="1" d={<V>n</V>} /> Σ<sub>j</sub> <V>x</V>
            <sub>j</sub>
            <sup>2</sup> + <V>ε</V>
          </Sqrt>
        }
      />{' '}
      · <V>g</V>
      <sub>i</sub>
    </span>
  ),
  sigmoid: (
    <>
      <span>
        <V>σ</V>(<V>x</V>) = <Frac n="1" d={<>1 + e<sup>−<V>x</V></sup></>} />
      </span>
      <span>
        log <V>σ</V>(<V>x</V>) = −log(1 + e<sup>−<V>x</V></sup>)
      </span>
    </>
  ),
  silu: (
    <>
      <span>
        SiLU(<V>x</V>) = <V>x</V> · <V>σ</V>(<V>x</V>)
      </span>
      <span>
        SwiGLU = SiLU(<V>x</V> <V>W</V>
        <sub>gate</sub>) × (<V>x</V> <V>W</V>
        <sub>up</sub>)
      </span>
    </>
  ),
  crossEntropy: (
    <span>
      loss = −ln <V>p</V>
      <sub>target</sub>
    </span>
  ),
  gradient: (
    <span>
      <V>w</V> ← <V>w</V> − <V>η</V> · <Frac n={<>∂ loss</>} d={<>∂<V>w</V></>} />
    </span>
  ),
  schedule: (
    <>
      <span>
        <V>t</V> &lt; <V>t</V>
        <sub>w</sub>: <V>η</V> = <V>η</V>
        <sub>max</sub> · <Frac n={<><V>t</V> + 1</>} d={<><V>t</V><sub>w</sub></>} />
      </span>
      <span>
        <V>t</V> ≥ <V>t</V>
        <sub>w</sub>: <V>η</V> = <V>η</V>
        <sub>max</sub> · (0.1 + 0.9 · ½ (1 + cos(<V>π</V> · <Frac n={<><V>t</V> − <V>t</V><sub>w</sub></>} d={<><V>N</V> − <V>t</V><sub>w</sub></>} />)))
      </span>
    </>
  ),
  quantize: (
    <>
      <span>
        <V>L</V> = 2<sup><V>b</V> − 1</sup> − 1, <V>s</V> = <Frac n={<>max |<V>w</V>|</>} d={<V>L</V>} />
      </span>
      <span>
        <V>q</V> = round(<V>w</V> / <V>s</V>), <V>ŵ</V> = <V>q</V> · <V>s</V>
      </span>
    </>
  ),
}

const PANELS: Record<MathId, () => ReactNode> = {
  dot: DotPanel,
  matmul: MatmulPanel,
  softmax: SoftmaxPanel,
  attention: AttentionPanel,
  rope: RopePanel,
  rmsnorm: RmsPanel,
  sigmoid: SigmoidPanel,
  silu: SiluPanel,
  crossEntropy: CrossEntropyPanel,
  gradient: GradientPanel,
  schedule: SchedulePanel,
  quantize: QuantizePanel,
}

/** Copies the shareable URL that opens this function directly (#math/<id>). */
function DeepLink({ fn }: { fn: MathId }) {
  const { t } = useI18n()
  const [copied, setCopied] = useState<MathId | null>(null)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const url = `${window.location.origin}${window.location.pathname}${mathHref(fn)}`
  const done = copied === fn
  return (
    <a
      className="btn small m-deeplink"
      href={mathHref(fn)}
      title={url}
      onClick={(e) => {
        e.preventDefault()
        navigator.clipboard
          ?.writeText(url)
          .then(() => {
            setCopied(fn)
            window.clearTimeout(timer.current)
            timer.current = window.setTimeout(() => setCopied(null), 2000)
          })
          .catch(() => {})
      }}
    >
      {done ? <Check aria-hidden /> : <Link aria-hidden />}
      <span aria-live="polite">{done ? t.math.copied : t.math.copyLink}</span>
    </a>
  )
}

// Where each function runs, in pipeline order. Some appear in several steps: the model reuses a few functions.
const MAP_ROWS: { id: 'attend' | 'think' | 'choose' | 'train' | 'smaller'; fns: MathId[] }[] = [
  { id: 'attend', fns: ['rmsnorm', 'matmul', 'rope', 'dot', 'softmax', 'attention'] },
  { id: 'think', fns: ['rmsnorm', 'matmul', 'sigmoid', 'silu'] },
  { id: 'choose', fns: ['rmsnorm', 'matmul', 'softmax'] },
  { id: 'train', fns: ['crossEntropy', 'gradient', 'schedule'] },
  { id: 'smaller', fns: ['quantize'] },
]

function FunctionMap({ current }: { current: MathId }) {
  const { t } = useI18n()
  const m = t.math.map
  return (
    <nav className="m-map card" aria-label={m.aria}>
      <h2>{m.title}</h2>
      <ol>
        {MAP_ROWS.map((row) => (
          <li key={row.id} className={`m-map-row ${row.id}`}>
            <span className="m-map-step">{m.rows[row.id]}</span>
            <span className="m-map-fns">
              {row.fns.map((id) => (
                <a key={id} href={mathHref(id)} aria-current={id === current ? 'true' : undefined}>
                  <span className="m-map-n">{MATH_IDS.indexOf(id) + 1}</span>
                  {t.math.fns[id].name}
                </a>
              ))}
            </span>
          </li>
        ))}
      </ol>
      <p className="small muted">{m.note(CFG.layers)}</p>
    </nav>
  )
}

export function MathPlayground() {
  const { lang, t } = useI18n()
  const tm = t.math
  const fn = useMathFn()
  const f = tm.fns[fn]
  const idx = MATH_IDS.indexOf(fn)
  const prev = MATH_IDS[idx - 1]
  const next = MATH_IDS[idx + 1]
  const Panel = PANELS[fn]
  const ctx: MathCtx = {
    d: CFG.dModel,
    hidden: CFG.hidden,
    vocab: CFG.vocab,
    layers: CFG.layers,
    heads: CFG.heads,
    headDim: HEAD_DIM,
    params: fmtNum(PARAM_COUNT, lang),
  }

  // When another function is picked, bring its panel into view if it isn't already.
  const article = useRef<HTMLElement>(null)
  const shown = useRef(fn)
  useEffect(() => {
    if (shown.current === fn) return
    shown.current = fn
    const top = article.current?.getBoundingClientRect().top ?? 0
    if (top < 0 || top > window.innerHeight * 0.5) {
      const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches
      article.current?.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'auto' })
    }
  }, [fn])

  return (
    <div className="page math">
      <section className="m-hero">
        <div className="m-hero-copy">
          <h1 className="page-title">{tm.title}</h1>
          <p className="lede">{tm.lede}</p>
          <p className="m-honesty small">{tm.honesty()}</p>
        </div>
        <FunctionMap current={fn} />
      </section>

      <div className="m-layout">
        <nav className="m-index" aria-label={tm.listAria}>
          {MATH_GROUPS.map((g) => (
            <div key={g.id} className="m-group">
              <h2 className="label">{tm.groups[g.id]}</h2>
              <ol>
                {g.fns.map((id) => (
                  <li key={id}>
                    <a href={mathHref(id)} aria-current={id === fn ? 'page' : undefined}>
                      <span className="m-index-num">{MATH_IDS.indexOf(id) + 1}</span>
                      <span>{tm.fns[id].name}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </nav>

        <article className="m-article" ref={article} aria-labelledby="m-fn-title">
          <header className="m-head">
            <span className="m-head-num">{idx + 1}</span>
            <div className="m-head-text">
              <h2 id="m-fn-title">{f.name}</h2>
              <span className="term-tech">{MATH_TECH[fn]}</span>
            </div>
            <DeepLink fn={fn} />
          </header>
          <p className="m-short">{f.short}</p>

          <section className="m-formula" aria-label={tm.formula}>
            <span className="label">{tm.formula}</span>
            <div className="fx">{FORMULAS[fn]}</div>
          </section>

          <div className="m-stage card" key={fn}>
            <Panel />
          </div>

          <div className="m-notes">
            <section>
              <h3>{tm.how}</h3>
              <div className="prose">{f.how()}</div>
            </section>
            <section>
              <h3>{tm.where}</h3>
              <p>{f.where(ctx)}</p>
              <p className="m-code small">
                <Code aria-hidden />
                <span>
                  {tm.runs}{' '}
                  {MATH_CODE[fn].map((c, i) => (
                    <span key={c.fn}>
                      {i > 0 && ', '}
                      <a href={`${REPO_URL}/blob/main/${c.file}`} target="_blank" rel="noopener noreferrer">
                        <code>{c.fn}</code>
                      </a>{' '}
                      <span className="muted">({c.file})</span>
                    </span>
                  ))}
                </span>
              </p>
            </section>
            <section className="m-try">
              <h3>{tm.tryIt}</h3>
              <ul>
                {f.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="m-learn" aria-labelledby="m-learn-title">
            <BookOpen aria-hidden className="m-learn-icon" />
            <div>
              <h3 id="m-learn-title">{tm.learnMore}</h3>
              <a href={MATH_LEARN[fn].url} target="_blank" rel="noopener noreferrer" className="m-learn-link">
                <span>
                  {tm.learnSection} {MATH_LEARN[fn].section} · {MATH_LEARN[fn].title}
                </span>
                <ExternalLink aria-hidden />
              </a>
              <p className="small muted">
                <cite>{MATH_BOOK.title}</cite>, {MATH_BOOK.authors} ({MATH_BOOK.publisher}). {tm.learnNote}
              </p>
            </div>
          </section>

          <nav className="m-pager" aria-label={tm.listAria}>
            {prev ? (
              <a className="btn" href={mathHref(prev)}>
                <ArrowLeft aria-hidden /> <span>{tm.fns[prev].name}</span>
              </a>
            ) : (
              <span />
            )}
            {next && (
              <a className="btn" href={mathHref(next)}>
                <span>{tm.fns[next].name}</span> <ArrowRight aria-hidden />
              </a>
            )}
          </nav>
        </article>
      </div>
    </div>
  )
}
