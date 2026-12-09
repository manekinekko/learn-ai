import { Pencil } from 'lucide-react'
import { useEffect, useState } from 'react'
import lines from 'virtual:i18n-lines'
import { useI18n } from '../i18n'
import { REPO_URL } from '../repo'

/** Which dictionary section holds the text of each route. */
function sectionFor(hash: string): string {
  const [page, sub] = hash.replace(/^#/, '').split('/')
  switch (page) {
    case 'play':
      return 'stages'
    case 'chat':
    case 'train':
    case 'inside':
      return page
    case 'glossary':
      return 'glossary'
    case 'code':
      return 'codePage'
    case 'math':
      return sub ? `math.fns.${sub}` : 'math'
    default:
      return 'basics'
  }
}

/**
 * “Suggest a fix”: opens this page's text in GitHub's web editor. For anyone without
 * write access, GitHub forks the repository into their account, opens the file in
 * their fork, and offers to open a pull request when they save.
 */
export function SuggestFix() {
  const { lang, t } = useI18n()
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  // step aside while the footer is on screen: it has its own “Report a mistake” link
  const [away, setAway] = useState(false)
  useEffect(() => {
    const foot = document.querySelector('.site-foot')
    if (!foot) return
    const io = new IntersectionObserver(([e]) => setAway(e.isIntersecting))
    io.observe(foot)
    return () => io.disconnect()
  }, [])
  const map = lines[lang] ?? {}
  const line = map[sectionFor(hash)] ?? map[sectionFor(hash).split('.')[0]]
  const href = `${REPO_URL}/edit/main/src/i18n/${lang}.tsx${line ? `#L${line}` : ''}`
  return (
    <a className={`suggest-fix${away ? ' away' : ''}`} href={href} aria-hidden={away || undefined} tabIndex={away ? -1 : undefined} target="_blank" rel="noopener noreferrer" title={t.app.fix.title}>
      <Pencil aria-hidden />
      <span className="suggest-fix-label">{t.app.fix.label}</span>
    </a>
  )
}
