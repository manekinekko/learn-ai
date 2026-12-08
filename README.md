# Learn AI with Wassim — LLMs explained visually

**Live:** https://learn-ai.wassim.dev · **Languages:** English, Français, Español, Deutsch

An open-source, interactive playground that shows **what a large language model (LLM) does, step by step**, using a real (tiny) model that runs entirely in your browser. The live demos are computed by that model; the 3-dial exercise, real-world figures and the tool-calling walkthrough are labelled as separate examples.

It is built for people who use ChatGPT, Claude, Gemini or Copilot but have never seen inside one. Plain words come first; the technical term is always shown next to it, and clicking any term explains it.

## What's inside

| Chapter | What you learn |
|---|---|
| **1 · Basics** | An LLM is a next-piece guesser. Live autocomplete, a separate **3-parameter language model** you can tune by hand or train with gradient descent, the scale of published models (GPT-2 XL, GPT-3), and five core rules of text generation. |
| **2 · The board** | The inference pipeline as a 10-square board game. One lap = one new token: prompt → BPE tokenizer → embeddings → multi-head causal attention (RoPE, RMSNorm) → SwiGLU feed-forward → stacked layers (with a logit-lens view) → logits → softmax/temperature → sampling (top-k, top-p, spinner wheel) → append + KV cache. |
| **3 · Chat models** | How chat assistants are made: the chat template and special tokens, a base model vs. a chat-tuned model answering the same prompt, system prompts, a common three-stage training recipe (pre-training → SFT with loss masking → preference tuning), and **live DPO** where your clicks change the model. Four labs: **hallucinations**, **context window** overflow, **RAG** (embedding search on the real weights) and **tool calling** (a scripted walkthrough of the agent loop). Ends with what big assistants add (MoE, reasoning, tools, multimodal, safety). |
| **4 · Training lab** | Train a model from random weights in a Web Worker: loss curve, warm-up + cosine learning-rate schedule, predictions improving, and the embedding map organising itself. Then play with your model on the board. |
| **5 · Inside the box** | Every one of the model's 9,552 parameters, drawn as heatmaps, grouped by role, plus live **quantization** (32/8/4/2-bit, simulated) with a prediction probe. |
| **6 · Glossary** | Every term, plain name first, technical name beside it, with "in real LLMs" notes citing published models. |
| **Code** (`#code`, linked from Basics) | The model's architecture at a glance, a syntax-highlighted viewer of the real `src/model/` source, what this demo is (and isn't), and the primary sources behind every real-world figure. |

## The model is real

`src/model/` contains a complete decoder-only transformer, written from scratch in TypeScript with no ML libraries. It follows the published design of open models like Llama, just shrunk (proprietary models such as GPT, Claude and Gemini don't disclose all their details):

- **Tokenizer:** byte-pair encoding (BPE) learned from the training text, starting from letters (not bytes, so unknown characters are dropped), with SentencePiece-style word markers and special tokens (`<sys>`, `<user>`, `<bot>`, `<end>`). 136 tokens.
- **Architecture (Llama-style):** token embeddings, 2 layers, 2 attention heads, 16-dim model, rotary position embeddings (RoPE), pre-norm RMSNorm, causal multi-head self-attention with output projection, SwiGLU feed-forward, residual connections, final norm, LM head. 9,552 parameters, 32-token context.
- **Training:** a small reverse-mode autograd engine (`autograd.ts`), cross-entropy loss, AdamW with weight decay, gradient clipping, warm-up + cosine learning-rate schedule, packed pre-training windows, SFT with loss masking, and DPO preference tuning against a frozen reference model (with a small extra term that keeps the chosen answer likely).
- **Inference:** prefill + decode with a KV cache, temperature, top-k and top-p sampling, stop tokens. When the 32-token window is full, the oldest token is dropped and the cache rebuilt.
- **Labs (`labs.ts`):** simulated symmetric per-tensor quantization (round, then compute on the rounded values) and averaged-embedding cosine similarity for the RAG search.

The toy dataset (40 short sentences about pets, plus 32 chat-formatted Q&A) lives in `src/model/corpus.ts`. It is deliberately tiny and synthetic, and labelled as such in the app.

This is a teaching model, not a replica of any commercial system. Big models differ in size, data, training recipes, modalities and serving, and proprietary ones don't publish all their details. The `#code` page lists what is live, what isn't, and the papers behind every real-world figure quoted in the app.

## Run it

```bash
npm install
npm run dev        # start the app
npm test           # tokenizer, gradient checks, KV-cache equivalence, sampling, quantization, cosine similarity
npm run lint       # oxlint
npm run pretrain   # re-train the two shipped models (≈20 s) after changing the corpus, tokenizer or model config
npm run build      # type-check + static build in dist/
```

The build is fully static (no server, no API keys) and works from any sub-path, so any static host works.

## Deploy (Cloudflare Workers Static Assets)

The live site is **https://learn-ai.wassim.dev**, served as a Cloudflare Worker with static assets (`wrangler.toml`: `[assets] directory = "./dist"`, the `learn-ai.wassim.dev` custom-domain route, and a tiny Worker script, `worker/index.ts`, that only handles the `/api/mau` analytics ping).

- **Deploys:** Cloudflare's Git integration watches this repository. Every push to `main` runs `npm run build` then `npx wrangler deploy` on Cloudflare's side. The footer shows the deployed commit hash, injected at build time by `vite.config.ts`.
- **CI:** `.github/workflows/ci.yml` runs tests and the build on every push and pull request. On `main`, a `production` job records a GitHub deployment pointing at the live URL. It doesn't call the site itself, because Cloudflare's bot protection on `wassim.dev` challenges datacenter IPs.
- **Manual deploy** from your machine: `npx wrangler login && npm run deploy`.
- Cache and security headers live in `public/_headers`.

## Privacy and analytics (monthly active users)

No cookies, no third-party trackers. To count **monthly active users (MAU)**, each browser sends one tiny ping per calendar month (`src/analytics.ts`); the browser only remembers *which month it last pinged*, not an ID. The Worker (`worker/index.ts`) writes one data point (month, UI language, country) to **Workers Analytics Engine**, with no IP address, user agent or identifier stored. Pings are skipped in development and when Do Not Track or Global Privacy Control is on.

Everything stays on Cloudflare's free tier: static assets are served without invoking the Worker (free and unlimited), and only `/api/mau` runs it, about once per visitor per month. Analytics Engine's free allowance is 100,000 writes and 10,000 queries per day. If a limit is ever hit, only the ping fails; the site keeps working.

Read the numbers with `npm run mau` (MAU per month), `npm run mau -- lang` or `npm run mau -- country`. It needs `CLOUDFLARE_ACCOUNT_ID` and a `CLOUDFLARE_API_TOKEN` with **Account Analytics: Read**. Analytics Engine keeps data for 3 months.

## Project layout

```
src/model/            the LLM: tokenizer, autograd, transformer, training, generation, labs (+ pretrained/*.json)
src/chapters/         Basics, Chat (+ ChatLabs), Train, Inside, Glossary, Code; play/ holds the board
src/components/       glossary terms (Term) and shared visualisations (viz)
src/glossary.ts       the list of glossary term ids
src/i18n/             every UI string, per language (en.tsx is the source; fr, es, de mirror it)
scripts/pretrain.ts   builds src/model/pretrained/*.json
scripts/mau.sh        queries monthly active users from Workers Analytics Engine
worker/index.ts       the Worker: serves the static build, records the anonymous MAU ping
```

## Contributing

Ideas, translations and corrections are welcome. Spotted something wrong, misleading or badly translated? [Open an issue](https://github.com/manekinekko/learn-ai/issues/new/choose) with the **Wrong or misleading information** form (or **Bug report** for things that break); the "Report a mistake" link in the app's footer goes there too.

Three rules keep the app honest:

1. Live model output (activations, attention, logits, probabilities, losses) must be computed by the real model, never faked. Anything that isn't live must say so.
2. Every technical term must have a plain-language explanation in the `glossary` section of `src/i18n/en.tsx` (and each translation), with its id listed in `src/glossary.ts`.
3. Claims about real models must be specific and sourced (add the source to the list in `src/chapters/Code.tsx`). Don't claim the toy model works "exactly like" GPT, Claude or Gemini.

See [`AGENTS.md`](AGENTS.md) for the full contributor guide (i18n, layout checks, pitfalls).

## Author

Created by **Wassim Chegham**, with Opus 5.5 and Gemini Neon.

## License

[MIT](LICENSE) © 2026 Wassim Chegham
