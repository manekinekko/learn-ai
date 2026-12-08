import { useEffect, useRef, useState } from 'react'
import { Basics } from './chapters/Basics'
import { ChatChapter } from './chapters/Chat'
import { CodeChapter } from './chapters/Code'
import { Glossary } from './chapters/Glossary'
import { Inside } from './chapters/Inside'
import { Play } from './chapters/play/Play'
import { TrainLab } from './chapters/Train'
import './app.css'
import { fmtNum, LANGS, useI18n } from './i18n'
import { PARAM_COUNT } from './store'

const REPO_URL = 'https://github.com/manekinekko/learn-ai'

const CHAPTERS = [{ id: 'basics' }, { id: 'play' }, { id: 'chat' }, { id: 'train' }, { id: 'inside' }, { id: 'glossary' }] as const
export type ChapterId = (typeof CHAPTERS)[number]['id'] | 'code'

const fromHash = (): ChapterId => {
  const h = window.location.hash.slice(1)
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
          {/* Logo: “AI” as two letter tiles — the text so far (paper) and the token just placed (yellow). */}
          <svg viewBox="0 0 44 36" className="brand-mark" aria-hidden>
            <rect className="bm-tile" x="2" y="6" width="20" height="26" rx="4.5" />
            <path className="bm-glyph" d="M7 26.5 12 11l5 15.5M9.2 21h5.6" />
            <g className="bm-new">
              <rect className="bm-tile bm-tile-new" x="21" y="3" width="20" height="26" rx="4.5" />
              <path className="bm-glyph" d="M31 9.5v14M27.5 9.5h7M27.5 23.5h7" />
            </g>
          </svg>
          <span className="brand-name">{t.app.brandName}</span>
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
        {chapter === 'glossary' && <Glossary />}
        {chapter === 'code' && <CodeChapter />}
      </main>
      <footer className="site-foot">
        <p>{t.app.footer(fmtNum(PARAM_COUNT, lang))}</p>
        <p className="foot-meta">
          {t.app.footMeta} ·{' '}
          <a
            href={__BUILD_HASH__ === 'dev' ? REPO_URL : `${REPO_URL}/commit/${__BUILD_HASH__}`}
            className="num"
            target="_blank"
            rel="noopener noreferrer"
          >
            {__BUILD_HASH__}
          </a>
        </p>
      </footer>
    </>
  )
}
