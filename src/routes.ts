// URL routing: one real path per page (`/play`, `/math/softmax`, …) so search engines
// index every chapter and analytics report page views. Used by the app at runtime and by
// `scripts/seo.ts` at build time, so it must not import anything that renders.
import { useSyncExternalStore } from 'react'
import { isMathId, MATH_IDS, MATH_TECH, mathHref, type MathId } from './mathFns'

export const SITE_URL = 'https://learn-ai.wassim.dev'

export const CHAPTER_IDS = ['basics', 'play', 'chat', 'train', 'inside', 'math', 'glossary'] as const
export type ChapterId = (typeof CHAPTER_IDS)[number] | 'code'
const ALL_IDS: readonly ChapterId[] = [...CHAPTER_IDS, 'code']
const isChapterId = (x: string): x is ChapterId => ALL_IDS.includes(x as ChapterId)

export const chapterPath = (id: ChapterId) => (id === 'basics' ? '/' : `/${id}`)

/** Accepts any letter case and dashes (e.g. `/math/cross-entropy`). */
export function resolveMathId(raw: string): MathId | null {
  if (isMathId(raw)) return raw
  const key = raw.replace(/[-_\s]/g, '').toLowerCase()
  return MATH_IDS.find((id) => id.toLowerCase() === key) ?? null
}

export interface Route {
  /** `null` when the path matches no page. */
  chapter: ChapterId | null
  /** Second path segment, decoded (e.g. the math function id). */
  sub: string
}

export function parsePath(pathname: string): Route {
  const [first = '', second = ''] = pathname.split('/').filter(Boolean)
  let sub = ''
  try {
    sub = decodeURIComponent(second)
  } catch {
    sub = second
  }
  if (!first) return { chapter: 'basics', sub: '' }
  return { chapter: isChapterId(first) && first !== 'basics' ? first : null, sub }
}

/** The canonical path of a route, or `null` if it doesn't exist. */
export function canonicalPath(pathname: string): string | null {
  const { chapter, sub } = parsePath(pathname)
  if (!chapter) return null
  if (chapter === 'math' && sub) {
    const fn = resolveMathId(sub)
    return fn ? mathHref(fn) : chapterPath('math')
  }
  return chapterPath(chapter)
}

/** Old hash links (`#play`, `#math/softmax`) → their path, or `null`. */
export function pathFromLegacyHash(hash: string): string | null {
  const h = hash.replace(/^#/, '')
  const first = h.split('/')[0]
  if (!first || !isChapterId(first)) return null
  return first === 'basics' ? '/' : canonicalPath(`/${h}`)
}

// ---- navigation
const NAV_EVENT = 'learn-ai:navigate'

export function navigate(to: string, { replace = false } = {}) {
  const before = parsePath(window.location.pathname).chapter
  window.history[replace ? 'replaceState' : 'pushState'](null, '', to)
  window.dispatchEvent(new Event(NAV_EVENT))
  if (parsePath(window.location.pathname).chapter !== before) window.scrollTo({ top: 0 })
}

function subscribe(on: () => void) {
  window.addEventListener('popstate', on)
  window.addEventListener(NAV_EVENT, on)
  return () => {
    window.removeEventListener('popstate', on)
    window.removeEventListener(NAV_EVENT, on)
  }
}

/** The current `location.pathname`, re-rendering on every navigation. */
export const usePathname = () => useSyncExternalStore(subscribe, () => window.location.pathname)

/**
 * Turns plain same-origin `<a href="/…">` clicks into client-side navigations, so links
 * stay crawlable and work with “open in new tab”, without reloading the page.
 */
export function interceptLinks() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = (e.target as Element | null)?.closest?.('a')
    if (!a || !a.hasAttribute('href') || a.hasAttribute('download')) return
    if (a.target && a.target !== '_self') return
    const url = new URL(a.href, window.location.href)
    if (url.origin !== window.location.origin) return
    // same page, different fragment (e.g. the skip link): let the browser scroll
    if (url.pathname === window.location.pathname && url.hash) return
    if (canonicalPath(url.pathname) === null) return
    e.preventDefault()
    navigate(url.pathname + url.search + url.hash)
  })
}

/** Rewrites legacy hash URLs and unknown/alias paths to their canonical path. */
export function normalizeUrl() {
  const { pathname, search, hash } = window.location
  const legacy = pathname === '/' ? pathFromLegacyHash(hash) : null
  const target = legacy ?? canonicalPath(pathname) ?? '/'
  if (target !== pathname || legacy) window.history.replaceState(null, '', target + search + (legacy ? '' : hash))
}

// ---- page metadata (English; what search engines and link previews see)
const SITE_NAME = 'Learn AI'

const CHAPTER_META: Record<ChapterId, { title: string; description: string }> = {
  basics: {
    title: 'Learn AI · LLMs explained visually',
    description:
      'Learn AI: a playground that shows, step by step, how a large language model (LLM) like GPT, Claude or Gemini writes text, using a real tiny model running in your browser.',
  },
  play: {
    title: 'The board · Learn AI',
    description:
      'Follow one new token around a 10-square board: tokenizer, embeddings, attention, feed-forward layers, logits, softmax and sampling, all computed live by a real tiny language model in your browser.',
  },
  chat: {
    title: 'Chat models · Learn AI',
    description:
      'How chat assistants are made from a language model: chat templates, system prompts, fine-tuning and live preference tuning (DPO), plus labs on hallucinations, the context window, RAG and tool calling.',
  },
  train: {
    title: 'Training lab · Learn AI',
    description:
      'Train a tiny language model from random weights in your browser: watch the loss curve fall, the learning-rate schedule, predictions improving and the embedding map organising itself.',
  },
  inside: {
    title: 'Inside the box · Learn AI',
    description:
      'See every one of a real language model’s 9,552 parameters as heatmaps, grouped by role, and try live quantization to 8, 4 and 2 bits with a prediction probe.',
  },
  math: {
    title: 'Math playground · Learn AI',
    description:
      'The math a language model is built from, hands-on: dot product, matrix multiplication, softmax, attention, RoPE, RMSNorm, SiLU, cross-entropy, gradient descent and quantization, running the model’s own code.',
  },
  glossary: {
    title: 'Glossary · Learn AI',
    description:
      'Every large language model term in plain words, with the standard technical name beside it and notes on how published open models use it.',
  },
  code: {
    title: 'Under the hood: the code · Learn AI',
    description:
      'The source of the tiny Llama-style language model behind Learn AI, what this demo is and isn’t, and the primary sources behind every real-world figure.',
  },
}

export interface PageMeta {
  path: string
  title: string
  description: string
}

/** Metadata for a canonical path. */
export function pageMeta(path: string): PageMeta {
  const { chapter, sub } = parsePath(path)
  const fn = chapter === 'math' && sub ? resolveMathId(sub) : null
  if (fn) {
    return {
      path: mathHref(fn),
      title: `${MATH_TECH[fn]} · Math playground · ${SITE_NAME}`,
      description: `${MATH_TECH[fn]}, hands-on: an interactive panel that runs a real tiny language model’s own code on numbers you choose, with the formula and where the model uses it.`,
    }
  }
  const id = chapter ?? 'basics'
  return { path: chapterPath(id), ...CHAPTER_META[id] }
}

/** Every indexable page, for the sitemap and the pre-rendered HTML files. */
export const ALL_PATHS: string[] = [...ALL_IDS.map(chapterPath), ...MATH_IDS.map(mathHref)]

/** Keeps the canonical link and description in sync after client-side navigations. */
export function applyPageMeta(path: string) {
  const meta = pageMeta(path)
  const url = SITE_URL + meta.path
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
  document.querySelector('meta[property="og:url"]')?.setAttribute('content', url)
  document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
}
