# AGENTS.md — Learn AI

Guidelines and lessons learned for anyone (human or AI) working on this repository.

## Project overview

**Learn AI** (`https://learn-ai.wassim.dev`) is a static React + Vite + TypeScript playground that teaches how LLMs work using a real 9,552-parameter Llama-style transformer running client-side in the browser. The brand reads "Learn AI" everywhere (header, page title, aria label, docs). Keep the slug/domain `learn-ai`.

- Product context: `PRODUCT.md`
- Design system: `DESIGN.md` and `.impeccable/design.json`
- Model engine (no ML libraries): `src/model/` (`model`, `tokenizer`, `autograd`, `generate`, `training`, `labs`, `corpus`, `pretrained/*.json`)
- Seven chapters + a code page: `src/chapters/` (`Basics`, `play/`, `Chat` + `ChatLabs`, `Train`, `Inside`, `math/`, `Glossary`, `Code`). URL routes (History API, `src/routes.ts`): `/` (Basics), `/play`, `/chat`, `/train`, `/inside`, `/math` (deep links `/math/<id>`), `/glossary`, `/code` (not in the nav; linked from the Basics hero). Use plain `<a href="/…">` links (a global click handler turns them into client-side navigations) or `navigate()`/`goTo()`; old `#chapter` links are redirected on load.
- Math playground: the function registry (ids, groups, English `tech` names, code references, glossary-term → function map `TERM_MATH`) lives in `src/mathFns.ts`; texts in `t.math` (i18n); panels in `src/chapters/math/panels.tsx` call the real functions from `src/model/`. A `<Term>` whose id is in `TERM_MATH` opens on hover and links to its panel; wrap bare mentions of a math function in running text with `<MathLink fn="…">` (from `src/components/Term.tsx`). Every panel's "Learn more" link points to one source, *Dive into Deep Learning* (`MATH_BOOK` / `MATH_LEARN` in `src/mathFns.ts`); keep new panels on that same book and verify the section anchor exists.
- Translations: `src/i18n/` (`en.tsx`, `fr.tsx`, `es.tsx`, `de.tsx`); language persisted in `localStorage` key `learn-ai-lang`.
- "Suggest a fix" button (`src/components/SuggestFix.tsx`): opens GitHub's web editor on `src/i18n/<lang>.tsx` at the current page's section; GitHub forks the repo for non-collaborators and offers a pull request. Line numbers come from the `virtual:i18n-lines` Vite plugin in `vite.config.ts` (top-level sections, `glossary`, `math.fns.<id>`), so keep those keys at their current indentation. Route → section mapping lives in `sectionFor()`.
- Sources for every real-world figure: the `SOURCES` list in `src/chapters/Code.tsx`, rendered on `/code`.

### What is live vs. not

| Live from the real model | Not from the model (must stay labelled) |
|---|---|
| Autocomplete, the board, chat replies, hallucination / context-window / RAG continuations, training lab, DPO lab, quantization probe, all heatmaps, every math-playground function (the model's own code on user-chosen toy inputs; the quantization panel uses real weights) | The 3-dial exercise (its own 3-number model), real-world figures (from papers), the tool-calling walkthrough (scripted in `ChatLabs.tsx`), the ReLU/GELU comparison curves and the toy loss in the gradient-descent panel (labelled) |

## Non-negotiable product rules

1. **Live numbers are real.** Never mock or hardcode activations, attention weights, logits, probabilities, or training losses. Live model output must come from `src/model/`. Anything that isn't (the separate 3-dial model, real-world figures, the scripted tool-calling walkthrough) must be labelled as such.
2. **Plain language first, technical term visible.** Use `<Term id="…" />` so every concept shows its everyday name beside the English technical term chip, with a popover explanation.
3. **Stay technically accurate without jargon bloat.**
   - Distinguish assistant *apps* (ChatGPT, Claude, Gemini, Copilot) from the *LLMs* powering them.
   - Never claim the toy model uses "the same recipe" as GPT, Claude or Gemini: their details are largely undisclosed. Compare with published open models (Llama, Gemma, Mistral…) and cite specific figures from primary sources (listed on the `/code` page).
   - Be precise where mechanics matter (e.g., RoPE rotates Query and Key vectors, not token embeddings; softmax normalizes chances but does not cause hallucinations; preference tuning mainly shapes style, helpfulness and safety but can also change stated facts; RLHF and DPO are different methods).
   - Avoid universal claims ("every", "always", "exactly the same") unless they are literally true; prefer "in this demo", "commonly", or a named example.
   - Keep explanations beginner-friendly; skip low-level optimizations unless they strengthen the core mental model.

## i18n rules

- **All four languages must stay in sync:** `en.tsx`, `fr.tsx`, `es.tsx`, and `de.tsx`. `en.tsx` is the source of truth (`export type Messages = typeof en`), so `npx tsc -b` catches missing keys.
- **Rich entries must be functions returning JSX** (never top-level JSX constants). `src/i18n/en.tsx` and `src/components/Term.tsx` import each other; evaluating JSX at module load causes circular-import failures.
- **What stays in English:**
  - All glossary `tech` labels and board square `tech` subtitles (they are the standard terms learners search for).
  - Everything the toy model reads or writes (prompts, example chips, chat questions, system prompts, story words, token text, and the 3-dial words `sat`/`ate`/`ran`).
- **Locale formatting:** Use `fmtNum(n, lang)` from `src/i18n` instead of `toLocaleString('en')`.
- **Layout check:** French and German strings are significantly longer than English. After UI or copy changes, verify zero horizontal overflow in all four languages at desktop (`1440px`, `1260px`) and mobile (`390px`), on every route.
- **Grid tracks must be able to shrink:** use `minmax(0, 1fr)` rather than bare `1fr` for single-column/mobile grids, and let long-label buttons wrap (`.btn` is `white-space: nowrap` by default). A bare `1fr` track grows to its longest unbreakable word or button, which caused FR/DE overflow on Basics at 390px.

## Model & TypeScript pitfalls

- **`erasableSyntaxOnly: true`** is enabled in `tsconfig.app.json`. Never use TypeScript constructor parameter properties (`constructor(public x: number)`).
- **Pretrained weights:** `src/store.tsx` validates the tokenizer vocabulary against `src/model/pretrained/{base,chat}.json`. After changing `corpus.ts`, `tokenizer.ts`, or `CONFIG` in `model.ts`, run `npm run pretrain` (~20 s) to regenerate both JSON files.
- **Autograd & KV cache:** Always run `npm test` after touching `src/model/`. The test suite checks analytical gradients against numerical gradients and verifies prefill + decode matches a full forward pass.
- **Code viewer:** `src/chapters/Code.tsx` imports `src/model/*.ts` with Vite `?raw`, so comments in those files are user-facing. Keep them accurate and free of "same as GPT/Claude/Gemini" claims.
- **Build hash:** `vite.config.ts` defines `__BUILD_HASH__` (declared in `src/vite-env.d.ts`) from `WORKERS_CI_COMMIT_SHA || CF_PAGES_COMMIT_SHA || GITHUB_SHA || git rev-parse --short HEAD`; the footer links it to the GitHub commit.

## UI & CSS lessons learned

- **SVG rotation:** Use SVG's `transform="rotate(angle cx cy)"` attribute (e.g., on dial knobs) rather than CSS `transform-origin` in pixels, which can pivot off-center inside scaled SVGs.
- **Draggable custom controls:** Call `e.preventDefault()` in `onPointerDown` and set `user-select: none` on the control container so dragging doesn't highlight surrounding text.
- **Animations:** Animate `transform` (`scaleX`, `translate`) and `opacity`, never `width`, `height`, or `left`. Honor `prefers-reduced-motion: reduce` (including `animation-delay: 0ms`).
- **Native controls:** `select` uses `appearance: none` with an inline SVG chevron in `src/index.css`. When overriding `<select>` backgrounds in chapter CSS, use `background-color`, never the `background` shorthand (which wipes out `background-image`).
- **Color separation:**
  - Phase colors (cobalt = read, violet = attend, orange = think, yellow = choose) belong to the pipeline phases.
  - Signed numeric values (vectors, heatmaps, neurons, logits) use teal (`--neg`) and magenta (`--pos`) so they never collide with phase hues.
- **Monospace discipline:** Use `--mono` (`Atkinson Hyperlegible Mono`) strictly for real computed numbers, never as decoration on labels, chips, or subtitles.

## Commands

```bash
npm run dev       # local dev server
npm test          # Vitest (BPE, autograd, KV cache, sampling, quantization, cosine similarity)
npm run lint      # oxlint
npm run build     # tsc -b && vite build (static output in dist/)
npm run pretrain  # retrain shipped base.json and chat.json
npm run deploy    # build + wrangler deploy (manual; normally Cloudflare's Git integration deploys)
```

## Deployment

- **Cloudflare Workers Static Assets**, not Pages. `wrangler.toml` serves `./dist` and maps the `learn-ai.wassim.dev` custom domain. The top-level `routes = [...]` must stay **before** the `[assets]` table, or TOML scopes it inside `[assets]`.
- **Per-page HTML for SEO:** `npm run build` ends with `scripts/seo.ts`, which writes `dist/<route>.html` (served at `/<route>`) with each page's title, description, canonical and Open Graph tags from `pageMeta()` in `src/routes.ts`, plus `sitemap.xml` and `robots.txt`. Vite uses `base: '/'` so assets resolve from nested paths. `wrangler.toml` sets `not_found_handling = "single-page-application"`; the app redirects unknown or alias paths to their canonical URL. When adding a page, add it to `src/routes.ts`.
- **Cloudflare's Git integration** builds and deploys every push to `main` (`npm run build` then `npx wrangler deploy`). There is no deploy workflow in GitHub Actions.
- **`.github/workflows/ci.yml`** runs `npm test` + `npm run build` on pushes and PRs. On `main` its `production` job records a GitHub deployment (environment `production`, URL `https://learn-ai.wassim.dev`). It must not `curl` the site: Bot Fight Mode on `wassim.dev` returns 403 challenges to GitHub's datacenter IPs, which previously marked deployments as failed.
- `scripts/cloudflare-setup.sh` (`npm run cf:setup`) is a leftover from the old Pages setup and isn't used by the current deployment.
- Cache and security headers: `public/_headers`.
