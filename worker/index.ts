// Cloudflare Worker in front of the static site. It serves every asset unchanged and adds a single
// endpoint, POST /api/mau, which records one anonymous "active this month" data point in
// Workers Analytics Engine. Nothing personal is stored: no IP address, no user agent, no identifier.
// The browser sends at most one ping per calendar month (see src/analytics.ts), so
// MAU = number of data points for a month (see scripts/mau.sh).

interface AnalyticsEngineDataset {
  writeDataPoint(point: { blobs?: string[]; doubles?: number[]; indexes?: string[] }): void
}

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> }
  MAU: AnalyticsEngineDataset
}

const LANGS = new Set(['en', 'fr', 'es', 'de'])
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (url.pathname !== '/api/mau') return env.ASSETS.fetch(request)
    if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } })

    // Only count pings sent by the site itself.
    const origin = request.headers.get('Origin')
    if (origin && new URL(origin).host !== url.host) return new Response(null, { status: 403 })

    let body: { month?: unknown; lang?: unknown } = {}
    try {
      const text = await request.text()
      if (text.length > 200) return new Response(null, { status: 413 })
      body = JSON.parse(text || '{}')
    } catch {
      return new Response(null, { status: 400 })
    }

    // Trust the server clock for the month; the client's month only has to agree (± a day at month edges).
    const month = new Date().toISOString().slice(0, 7)
    if (typeof body.month !== 'string' || !MONTH.test(body.month)) return new Response(null, { status: 400 })
    const lang = typeof body.lang === 'string' && LANGS.has(body.lang) ? body.lang : 'other'
    const country = ((request as Request & { cf?: { country?: string } }).cf?.country ?? 'XX').slice(0, 2)

    env.MAU?.writeDataPoint({ indexes: [month], blobs: [month, lang, country], doubles: [1] })
    return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } })
  },
}
