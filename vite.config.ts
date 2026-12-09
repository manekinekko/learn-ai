import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function buildHash(): string {
  const envSha = process.env.WORKERS_CI_COMMIT_SHA || process.env.CF_PAGES_COMMIT_SHA || process.env.GITHUB_SHA
  if (envSha) return envSha.slice(0, 7)
  try {
    return execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim()
  } catch {
    return 'dev'
  }
}

const I18N_LANGS = ['en', 'fr', 'es', 'de']
const I18N_LINES_ID = 'virtual:i18n-lines'

/**
 * Where each page's text starts in each dictionary (src/i18n/<lang>.tsx), so the
 * "Suggest a fix" button can open GitHub's editor at the right line. Computed from the
 * files themselves, so it never drifts: top-level sections (`basics`, `math`, …),
 * the `glossary` constant, and every `math.fns.<id>` entry.
 */
function i18nLines(): Plugin {
  const files = I18N_LANGS.map((l) => fileURLToPath(new URL(`./src/i18n/${l}.tsx`, import.meta.url)))
  return {
    name: 'i18n-lines',
    resolveId: (id) => (id === I18N_LINES_ID ? `\0${I18N_LINES_ID}` : undefined),
    load(id) {
      if (id !== `\0${I18N_LINES_ID}`) return
      const out: Record<string, Record<string, number>> = {}
      I18N_LANGS.forEach((lang, k) => {
        this.addWatchFile(files[k])
        const lines = readFileSync(files[k], 'utf8').split('\n')
        const map: Record<string, number> = {}
        let inExport = false
        let inMath = false
        let inFns = false
        lines.forEach((line, i) => {
          const n = i + 1
          if (/^const glossary\b/.test(line)) map.glossary = n
          if (/^export const \w+/.test(line)) inExport = true
          const top = inExport && line.match(/^  (\w+): /)
          if (top) {
            map[top[1]] ??= n
            inMath = top[1] === 'math'
            inFns = false
          }
          if (inMath && /^    fns: \{/.test(line)) inFns = true
          const fn = inFns && line.match(/^      (\w+): \{/)
          if (fn) map[`math.fns.${fn[1]}`] = n
        })
        out[lang] = map
      })
      return `export default ${JSON.stringify(out)}`
    },
  }
}

// `base: './'` makes the build work from any sub-path (e.g. GitHub Pages).
export default defineConfig({
  base: './',
  plugins: [react(), i18nLines()],
  worker: { format: 'es' },
  define: {
    __BUILD_HASH__: JSON.stringify(buildHash()),
  },
})
