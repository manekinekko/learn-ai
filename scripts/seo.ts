// Runs after `vite build`: writes one HTML file per page (dist/play.html is served at
// /play on Cloudflare) with its own title, description, canonical URL and Open Graph
// tags, plus sitemap.xml and robots.txt. The page body is still rendered by the app.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { ALL_PATHS, pageMeta, SITE_URL } from '../src/routes'

const DIST = join(import.meta.dirname, '..', 'dist')
const template = readFileSync(join(DIST, 'index.html'), 'utf8')

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function replaceOnce(html: string, re: RegExp, value: string): string {
  if (!re.test(html)) throw new Error(`seo: index.html is missing ${re}`)
  return html.replace(re, value)
}

function render(path: string): string {
  const { title, description } = pageMeta(path)
  const url = SITE_URL + path
  let html = template
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
  html = replaceOnce(html, /(<meta name="description" content=")[^"]*/, `$1${esc(description)}`)
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*/, `$1${url}`)
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
  html = replaceOnce(html, /(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`)
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*/, `$1${url}`)
  return html
}

for (const path of ALL_PATHS) {
  const file = join(DIST, path === '/' ? 'index.html' : `${path.slice(1)}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, render(path))
}

const today = new Date().toISOString().slice(0, 10)
const urls = ALL_PATHS.map((p) => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

console.log(`seo: wrote ${ALL_PATHS.length} pages, sitemap.xml and robots.txt`)
