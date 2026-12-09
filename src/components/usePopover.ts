import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent } from 'react'

const OPEN_DELAY = 120
const CLOSE_DELAY = 220

/**
 * An anchored popover that opens on click / Enter, and also on mouse hover when `hover` is set.
 * Hovering opens it "softly": moving the mouse away closes it, unless it was clicked (pinned).
 */
export function usePopover(hover: boolean) {
  const [open, setOpen] = useState(false)
  const pinned = useRef(false)
  const viaKeyboard = useRef(false)
  const timer = useRef(0)
  const anchor = useRef<HTMLSpanElement>(null)
  const pop = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ top: 0, left: 0 })
  const popId = useId()

  const clear = () => window.clearTimeout(timer.current)
  const show = useCallback((pin: boolean) => {
    window.clearTimeout(timer.current)
    pinned.current = pin
    setOpen(true)
  }, [])
  const hide = useCallback(() => {
    window.clearTimeout(timer.current)
    pinned.current = false
    setOpen(false)
  }, [])

  useLayoutEffect(() => {
    if (!open || !anchor.current) return
    const r = anchor.current.getBoundingClientRect()
    const width = Math.min(360, window.innerWidth - 24)
    const left = Math.max(12, Math.min(r.left, window.innerWidth - width - 12))
    const below = r.bottom + 8
    const height = pop.current?.offsetHeight ?? 200
    const top = below + height > window.innerHeight - 8 ? Math.max(8, r.top - height - 8) : below
    setPos({ top, left })
    if (viaKeyboard.current) pop.current?.querySelector<HTMLElement>('a[href]')?.focus()
  }, [open])

  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (e instanceof globalThis.KeyboardEvent && e.key !== 'Escape') return
      if (e instanceof MouseEvent && (pop.current?.contains(e.target as Node) || anchor.current?.contains(e.target as Node))) return
      hide()
      if (e instanceof globalThis.KeyboardEvent) anchor.current?.focus()
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    window.addEventListener('resize', hide)
    window.addEventListener('scroll', hide, true)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
      window.removeEventListener('resize', hide)
      window.removeEventListener('scroll', hide, true)
    }
  }, [open, hide])

  useEffect(() => clear, [])

  const enter = (e: PointerEvent) => {
    if (!hover || e.pointerType !== 'mouse') return
    clear()
    if (!open) {
      viaKeyboard.current = false
      timer.current = window.setTimeout(() => show(false), OPEN_DELAY)
    }
  }
  const leave = (e: PointerEvent) => {
    if (!hover || e.pointerType !== 'mouse') return
    clear()
    if (!pinned.current) timer.current = window.setTimeout(hide, CLOSE_DELAY)
  }

  const anchorProps = {
    ref: anchor,
    role: 'button',
    tabIndex: 0,
    'aria-expanded': open,
    'aria-controls': open ? popId : undefined,
    onClick: () => {
      viaKeyboard.current = false
      // a click on a hover-opened popover pins it instead of closing it
      if (open && !pinned.current) pinned.current = true
      else if (open) hide()
      else show(true)
    },
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return
      e.preventDefault()
      viaKeyboard.current = true
      if (open) hide()
      else show(true)
    },
    onPointerEnter: enter,
    onPointerLeave: leave,
  }

  const popProps = {
    ref: pop,
    id: popId,
    style: pos,
    onPointerEnter: enter,
    onPointerLeave: leave,
    onBlur: (e: FocusEvent) => {
      const to = e.relatedTarget as Node | null
      if (to && !pop.current?.contains(to) && !anchor.current?.contains(to)) hide()
    },
  }

  return { open, hide, anchorProps, popProps }
}
