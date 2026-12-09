import { ArrowRight, Code, MessageSquareWarning, Scale } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Basics } from './chapters/Basics'
import { ChatChapter } from './chapters/Chat'
import { CodeChapter } from './chapters/Code'
import { Glossary } from './chapters/Glossary'
import { Inside } from './chapters/Inside'
import { MathPlayground } from './chapters/math/Math'
import { Play } from './chapters/play/Play'
import { TrainLab } from './chapters/Train'
import './app.css'
import { fmtNum, LANGS, useI18n } from './i18n'
import { SuggestFix } from './components/SuggestFix'
import { REPO_URL } from './repo'
import { PARAM_COUNT } from './store'


/**
 * Logo lockup: “Learn” followed by “AI” spelled as two letter tiles, the text so far (paper)
 * and the token just placed (yellow). Sized in em so it scales with the word beside it.
 * The link's aria-label carries the full name, so the visual parts are hidden from assistive tech.
 */
function BrandLockup({ nameClass }: { nameClass: string }) {
  return (
    <>
      <span className={nameClass} aria-hidden>
        Learn
      </span>
      <svg viewBox="0 0 44 36" className="brand-tiles" aria-hidden>
        <rect className="bm-tile" x="2" y="6" width="20" height="26" rx="4.5" />
        <path className="bm-glyph" d="M7 26.5 12 11l5 15.5M9.2 21h5.6" />
        <g className="bm-new">
          <rect className="bm-tile bm-tile-new" x="21" y="3" width="20" height="26" rx="4.5" />
          <path className="bm-glyph" d="M31 9.5v14M27.5 9.5h7M27.5 23.5h7" />
        </g>
      </svg>
    </>
  )
}

const CHAPTERS = [{ id: 'basics' }, { id: 'play' }, { id: 'chat' }, { id: 'train' }, { id: 'inside' }, { id: 'math' }, { id: 'glossary' }] as const
export type ChapterId = (typeof CHAPTERS)[number]['id'] | 'code'

const fromHash = (): ChapterId => {
  // sub-routes like #math/softmax belong to their chapter
  const h = window.location.hash.slice(1).split('/')[0]
  if (h === 'code') return 'code'
  return (CHAPTERS.find((c) => c.id === h)?.id ?? 'basics') as ChapterId
}

export function goTo(id: ChapterId) {
  window.location.hash = id
  window.scrollTo({ top: 0 })
}

export default function App() {
  const { lang, setLang, t } = useI18n()
  const [chapter, setChapter] = useState<ChapterId>(fromHash)
  useEffect(() => {
    const on = () => setChapter(fromHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  useEffect(() => {
    const label = chapter === 'code' ? t.codePage.navTitle : t.app.chapters[chapter].label
    document.title = t.app.docTitle(label)
  }, [chapter, t])

  // Expose the header's real height so the board can fit exactly one screen.
  const head = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = head.current
    if (!el) return
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty('--head-h', `${el.offsetHeight}px`))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <>
      <a href="#main" className="skip">
        {t.app.skip}
      </a>
      <header className="site-head" ref={head}>
        <a href="#basics" className="brand" aria-label={t.app.brandAria}>
          <BrandLockup nameClass="brand-name" />
        </a>
        <nav className="chapters" aria-label={t.app.chaptersAria}>
          {CHAPTERS.map((c, i) => (
            <a key={c.id} href={`#${c.id}`} aria-current={chapter === c.id ? 'page' : undefined} onClick={() => window.scrollTo({ top: 0 })}>
              <span className="ch-num">{i + 1}</span>
              <span className="ch-text">
                <span className="ch-label">{t.app.chapters[c.id].label}</span>
                <span className="ch-hint">{t.app.chapters[c.id].hint}</span>
              </span>
            </a>
          ))}
        </nav>
        <div className="segmented lang-switch" role="group" aria-label={t.app.langAria}>
          {LANGS.map((l) => (
            <button key={l.id} type="button" lang={l.id} title={l.name} aria-pressed={lang === l.id} onClick={() => setLang(l.id)}>
              {l.label}
            </button>
          ))}
        </div>
      </header>
      <main id="main">
        {chapter === 'basics' && <Basics />}
        {chapter === 'play' && <Play />}
        {chapter === 'chat' && <ChatChapter />}
        {chapter === 'train' && <TrainLab />}
        {chapter === 'inside' && <Inside />}
        {chapter === 'math' && <MathPlayground />}
        {chapter === 'glossary' && <Glossary />}
        {chapter === 'code' && <CodeChapter />}
      </main>
      <SuggestFix />
      <footer className="site-foot">
        <div className="foot-inner">
          <div className="foot-brand">
            <a href="#basics" className="foot-logo" aria-label={t.app.brandAria} onClick={() => window.scrollTo({ top: 0 })}>
              <BrandLockup nameClass="foot-name" />
            </a>
            <p className="foot-pitch">{t.app.footPitch(fmtNum(PARAM_COUNT, lang))}</p>
            <a href="#code" className="foot-cta" onClick={() => window.scrollTo({ top: 0 })}>
              {t.app.footCode} <ArrowRight aria-hidden />
            </a>
          </div>
          <nav className="foot-col" aria-label={t.app.footChapters}>
            <h2>{t.app.footChapters}</h2>
            <ol className="foot-chapters">
              {CHAPTERS.map((c, i) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} aria-current={chapter === c.id ? 'page' : undefined} onClick={() => window.scrollTo({ top: 0 })}>
                    <span className="ch-num">{i + 1}</span>
                    {t.app.chapters[c.id].label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#code" aria-current={chapter === 'code' ? 'page' : undefined} onClick={() => window.scrollTo({ top: 0 })}>
                  <span className="ch-num">
                    <Code aria-hidden />
                  </span>
                  {t.codePage.navTitle}
                </a>
              </li>
            </ol>
          </nav>
          <div className="foot-col">
            <h2>{t.app.footProject}</h2>
            <ul className="foot-links">
              <li>
                <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
                  <Code aria-hidden /> {t.app.sourceCode}
                </a>
              </li>
              <li>
                <a href={`${REPO_URL}/issues/new/choose`} target="_blank" rel="noopener noreferrer">
                  <MessageSquareWarning aria-hidden /> {t.app.footIssue}
                </a>
              </li>
              <li>
                <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer">
                  <Scale aria-hidden /> {t.app.footLicense}
                </a>
              </li>
            </ul>
          </div>
          <div className="foot-bottom">
            <span>{t.app.footMeta()}</span>
            <span>
              {t.app.footBuild}{' '}
              <a
                href={__BUILD_HASH__ === 'dev' ? REPO_URL : `${REPO_URL}/commit/${__BUILD_HASH__}`}
                className="num"
                target="_blank"
                rel="noopener noreferrer"
              >
                {__BUILD_HASH__}
              </a>
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}
