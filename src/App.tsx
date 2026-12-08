import { useEffect, useState } from 'react'
import { Basics } from './chapters/Basics'
import { ChatChapter } from './chapters/Chat'
import { Glossary } from './chapters/Glossary'
import { Inside } from './chapters/Inside'
import { Play } from './chapters/play/Play'
import { TrainLab } from './chapters/Train'
import './app.css'
import { PARAM_COUNT } from './store'

// TODO(owner): set to the public GitHub repository URL before publishing.
const REPO_URL = ''

const CHAPTERS = [
  { id: 'basics', label: 'Basics', hint: 'start here' },
  { id: 'play', label: 'The board', hint: 'one lap per token' },
  { id: 'chat', label: 'Chat models', hint: 'like ChatGPT, Claude' },
  { id: 'train', label: 'Training lab', hint: 'teach it yourself' },
  { id: 'inside', label: 'Inside the box', hint: 'every dial' },
  { id: 'glossary', label: 'Glossary', hint: 'all the words' },
] as const
export type ChapterId = (typeof CHAPTERS)[number]['id']

const fromHash = (): ChapterId => {
  const h = window.location.hash.slice(1)
  return (CHAPTERS.find((c) => c.id === h)?.id ?? 'basics') as ChapterId
}

export function goTo(id: ChapterId) {
  window.location.hash = id
  window.scrollTo({ top: 0 })
}

export default function App() {
  const [chapter, setChapter] = useState<ChapterId>(fromHash)
  useEffect(() => {
    const on = () => setChapter(fromHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  useEffect(() => {
    const c = CHAPTERS.find((x) => x.id === chapter)!
    document.title = `${c.label} · Next Token`
  }, [chapter])

  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header className="site-head">
        <a href="#basics" className="brand" aria-label="Next Token, home">
          <svg viewBox="0 0 32 40" className="brand-pawn" aria-hidden>
            <circle cx="16" cy="10" r="7" />
            <path d="M6 37c0-9 4-15 10-15s10 6 10 15z" />
          </svg>
          <span className="brand-name">Next Token</span>
          <span className="brand-sub">how LLMs work, one lap at a time</span>
        </a>
        <nav className="chapters" aria-label="Chapters">
          {CHAPTERS.map((c, i) => (
            <a key={c.id} href={`#${c.id}`} aria-current={chapter === c.id ? 'page' : undefined} onClick={() => window.scrollTo({ top: 0 })}>
              <span className="ch-num">{i + 1}</span>
              <span className="ch-text">
                <span className="ch-label">{c.label}</span>
                <span className="ch-hint">{c.hint}</span>
              </span>
            </a>
          ))}
        </nav>
      </header>
      <main id="main">
        {chapter === 'basics' && <Basics />}
        {chapter === 'play' && <Play />}
        {chapter === 'chat' && <ChatChapter />}
        {chapter === 'train' && <TrainLab />}
        {chapter === 'inside' && <Inside />}
        {chapter === 'glossary' && <Glossary />}
      </main>
      <footer className="site-foot">
        <p>
          Every number in this app comes from a real {PARAM_COUNT.toLocaleString('en')}-parameter transformer running in your browser: BPE tokens,
          RoPE, multi-head attention, RMSNorm, SwiGLU, KV cache. Same recipe as GPT, Claude and Gemini; GPT-3 alone is about 18 million times bigger.
        </p>
        <p className="foot-meta">
          Open-source project · licence and source link to be confirmed by the author.{' '}
          {REPO_URL && <a href={REPO_URL}>Source code on GitHub</a>}
        </p>
      </footer>
    </>
  )
}
