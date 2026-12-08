/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { de } from './de'
import { en, type Messages } from './en'
import { es } from './es'
import { fr } from './fr'

export type { Messages }

export const LANGS = [
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'fr', label: 'FR', name: 'Français' },
  { id: 'es', label: 'ES', name: 'Español' },
  { id: 'de', label: 'DE', name: 'Deutsch' },
] as const

export type Lang = (typeof LANGS)[number]['id']

const DICTS: Record<Lang, Messages> = { en, fr, es, de }
const STORAGE_KEY = 'llm-explainer-lang'

const isLang = (x: unknown): x is Lang => LANGS.some((l) => l.id === x)

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {
    // storage unavailable (private mode): fall through
  }
  const preferred = typeof navigator !== 'undefined' ? (navigator.languages ?? [navigator.language]) : []
  for (const l of preferred) {
    const short = l?.slice(0, 2).toLowerCase()
    if (isLang(short)) return short
  }
  return 'en'
}

interface I18n {
  lang: Lang
  setLang: (l: Lang) => void
  t: Messages
}

const Ctx = createContext<I18n>({ lang: 'en', setLang: () => {}, t: en })

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignore
    }
  }, [lang])
  const value = useMemo(() => ({ lang, setLang, t: DICTS[lang] }), [lang])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useI18n = () => useContext(Ctx)

/** Locale-aware number formatting (e.g. 9,552 · 9 552 · 9.552). */
export const fmtNum = (n: number, lang: Lang) => new Intl.NumberFormat(lang).format(n)
