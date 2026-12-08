# AGENTS.md — Learn AI with Wassim

Guidelines and lessons learned for anyone (human or AI) working on this repository.

## Project overview

**Learn AI with Wassim** (`https://learn-ai.wassim.dev`) is a static React + Vite + TypeScript playground that teaches how LLMs work using a real 9,552-parameter Llama-style transformer running client-side in the browser.

- Product context: `PRODUCT.md`
- Design system: `DESIGN.md` and `.impeccable/design.json`
- Model engine (no ML libraries): `src/model/`
- Six chapters: `src/chapters/` (`Basics`, `play/`, `Chat`, `Train`, `Inside`, `Glossary`)
- Translations: `src/i18n/` (`en.tsx`, `fr.tsx`, `es.tsx`, `de.tsx`)

## Non-negotiable product rules

1. **Live numbers are real.** Never mock or hardcode activations, attention weights, logits, probabilities, or training losses. Live model output must come from `src/model/`. Anything that isn't (the separate 3-dial model, real-world figures, the scripted tool-calling walkthrough) must be labelled as such.
2. **Plain language first, technical term visible.** Use `<Term id="…" />` so every concept shows its everyday name beside the English technical term chip, with a popover explanation.
3. **Stay technically accurate without jargon bloat.**
   - Distinguish assistant *apps* (ChatGPT, Claude, Gemini, Copilot) from the *LLMs* powering them.
   - Never claim the toy model uses "the same recipe" as GPT, Claude or Gemini: their details are largely undisclosed. Compare with published open models (Llama, Gemma, Mistral…) and cite specific figures from primary sources (listed on the `#code` page).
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
- **Layout check:** French and German strings are significantly longer than English. After UI or copy changes, verify zero horizontal overflow in all four languages at desktop (`1440px`, `1260px`) and mobile (`390px`).

## Model & TypeScript pitfalls

- **`erasableSyntaxOnly: true`** is enabled in `tsconfig.app.json`. Never use TypeScript constructor parameter properties (`constructor(public x: number)`).
- **Pretrained weights:** `src/store.tsx` validates the tokenizer vocabulary against `src/model/pretrained/{base,chat}.json`. After changing `corpus.ts`, `tokenizer.ts`, or `CONFIG` in `model.ts`, run `npm run pretrain` (~20 s) to regenerate both JSON files.
- **Autograd & KV cache:** Always run `npm test` after touching `src/model/`. The test suite checks analytical gradients against numerical gradients and verifies prefill + decode matches a full forward pass.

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
npm test          # Vitest (autograd, KV cache, BPE, sampling)
npm run lint      # oxlint
npm run build     # tsc -b && vite build (static output in dist/)
npm run pretrain  # retrain shipped base.json and chat.json
npm run deploy    # build + wrangler pages deploy
```

## Deployment

- Automated via `.github/workflows/deploy.yml` (Cloudflare Pages, `wrangler.toml`, `public/_headers`).
- `main` deploys to `https://learn-ai.wassim.dev` after running `scripts/cloudflare-setup.sh` (idempotently creates the Pages project, custom domain, and CNAME).
- Pull requests get preview deployments (skipped for forks without secrets).
