// Monthly active users, the privacy-friendly way: each browser sends one tiny ping per calendar
// month. We only remember *which month we last pinged* (no ID, no cookie), and the Worker stores
// no IP or user agent. Respects Do Not Track / Global Privacy Control, and is off in development.
const KEY = 'learn-ai-active-month'

export function pingMonthlyActive() {
  if (!import.meta.env.PROD || typeof navigator === 'undefined') return
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean }
  if (nav.doNotTrack === '1' || nav.globalPrivacyControl) return

  const month = new Date().toISOString().slice(0, 7)
  try {
    if (localStorage.getItem(KEY) === month) return
    const lang = localStorage.getItem('learn-ai-lang') ?? navigator.language.slice(0, 2)
    const body = JSON.stringify({ month, lang })
    const sent = navigator.sendBeacon?.('/api/mau', new Blob([body], { type: 'application/json' }))
    if (!sent) void fetch('/api/mau', { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'application/json' } })
    localStorage.setItem(KEY, month)
  } catch {
    // Storage blocked (private mode, strict settings): skip counting rather than risk double counts.
  }
}
