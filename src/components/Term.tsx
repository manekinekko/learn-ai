import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { TermId } from '../glossary'
import { useI18n } from '../i18n'
import './term.css'

/**
 * Shows a concept with its plain name and its technical name side by side.
 * Click (or Enter) opens a short explanation.
 */
export function Term({ id, children, tech = true }: { id: TermId; children?: ReactNode; tech?: boolean }) {
  const { t: msg } = useI18n()
  const t = msg.glossary[id]
  const [open, setOpen] = useState(false)
  const btn = useRef<HTMLSpanElement>(null)
  const pop = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ top: 0, left: 0 })
  const popId = useId()

  useLayoutEffect(() => {
    if (!open || !btn.current) return
    const r = btn.current.getBoundingClientRect()
    const width = Math.min(360, window.innerWidth - 24)
    const left = Math.max(12, Math.min(r.left, window.innerWidth - width - 12))
    const below = r.bottom + 8
    const height = pop.current?.offsetHeight ?? 200
    const top = below + height > window.innerHeight - 8 ? Math.max(8, r.top - height - 8) : below
    setPos({ top, left })
  }, [open])

  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key !== 'Escape') return
      if (e instanceof MouseEvent && (pop.current?.contains(e.target as Node) || btn.current?.contains(e.target as Node))) return
      setOpen(false)
      if (e instanceof KeyboardEvent) btn.current?.focus()
    }
    const dismiss = () => setOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    window.addEventListener('resize', dismiss)
    window.addEventListener('scroll', dismiss, true)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
      window.removeEventListener('resize', dismiss)
      window.removeEventListener('scroll', dismiss, true)
    }
  }, [open])

  return (
    <>
      <span
        ref={btn}
        role="button"
        tabIndex={0}
        className="term"
        aria-expanded={open}
        aria-controls={open ? popId : undefined}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setOpen((o) => !o)
          }
        }}
      >
        <span className="term-plain">{children ?? t.plain}</span>
        {tech && <span className="term-tech">{t.tech}</span>}
      </span>
      {open &&
        createPortal(
          <div ref={pop} id={popId} role="dialog" aria-label={t.tech} className="term-pop" style={pos}>
            <div className="term-pop-head">
              <strong>{t.plain}</strong>
              <span className="term-tech">{t.tech}</span>
            </div>
            <p>{t.short}</p>
            {'analogy' in t && t.analogy && (
              <p className="term-pop-extra">
                <b>{msg.common.thinkOfIt}</b> {t.analogy}
              </p>
            )}
            {'real' in t && t.real && (
              <p className="term-pop-extra">
                <b>{msg.common.inRealLLMs}</b> {t.real}
              </p>
            )}
          </div>,
          document.body,
        )}
    </>
  )
}
