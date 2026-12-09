import { Sigma } from 'lucide-react'
import { useI18n } from '../i18n'
import { mathHref, type MathId } from '../mathFns'

/** “Open X in the math playground” link, shown inside term / math popovers. */
export function PlaygroundLink({ fn, onGo }: { fn: MathId; onGo: () => void }) {
  const { t } = useI18n()
  return (
    <a
      className="pop-math"
      href={mathHref(fn)}
      onClick={() => {
        onGo()
        window.scrollTo({ top: 0 })
      }}
    >
      <Sigma aria-hidden />
      <span>{t.math.link.open(t.math.fns[fn].name)}</span>
    </a>
  )
}
