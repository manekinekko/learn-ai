import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { TermId } from '../glossary'
import { useI18n } from '../i18n'
import { MATH_TECH, TERM_MATH, type MathId } from '../mathFns'
import { PlaygroundLink } from './PlaygroundLink'
import { usePopover } from './usePopover'
import './term.css'

/**
 * Shows a concept with its plain name and its technical name side by side.
 * Click (or Enter) opens a short explanation. Terms backed by a math function
 * also open on hover and link to that function in the math playground.
 */
export function Term({ id, children, tech = true }: { id: TermId; children?: ReactNode; tech?: boolean }) {
  const { t: msg } = useI18n()
  const t = msg.glossary[id]
  const fn = TERM_MATH[id]
  const { open, hide, anchorProps, popProps } = usePopover(!!fn)

  return (
    <>
      <span {...anchorProps} className={`term${fn ? ' has-math' : ''}`}>
        <span className="term-plain">{children ?? t.plain}</span>
        {tech && <span className="term-tech">{t.tech}</span>}
      </span>
      {open &&
        createPortal(
          <div {...popProps} role="dialog" aria-label={t.tech} className="term-pop">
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
            {fn && <PlaygroundLink fn={fn} onGo={hide} />}
          </div>,
          document.body,
        )}
    </>
  )
}

/**
 * A bare mention of a math function (e.g. “RMSNorm” in running text).
 * Hover, click or Enter shows a one-line summary and a link to the math playground.
 */
export function MathLink({ fn, children }: { fn: MathId; children: ReactNode }) {
  const { t } = useI18n()
  const f = t.math.fns[fn]
  const { open, hide, anchorProps, popProps } = usePopover(true)
  return (
    <>
      <span {...anchorProps} className="mathlink">
        {children}
      </span>
      {open &&
        createPortal(
          <div {...popProps} role="dialog" aria-label={f.name} className="term-pop">
            <div className="term-pop-head">
              <strong>{f.name}</strong>
              <span className="term-tech">{MATH_TECH[fn]}</span>
            </div>
            <p>{f.short}</p>
            <PlaygroundLink fn={fn} onGo={hide} />
          </div>,
          document.body,
        )}
    </>
  )
}
