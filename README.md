# Learn AI with Wassim — LLMs explained visually

An open-source, interactive playground that shows **what a large language model (LLM) does, step by step**, using a real (tiny) model that runs entirely in your browser. The live demos are computed by that model; the 3-dial exercise, real-world figures and the tool-calling walkthrough are labelled as separate examples.

It is built for people who use ChatGPT, Claude, Gemini or Copilot but have never seen inside one. Plain words come first; the technical term is always shown next to it, and clicking any term explains it.

## What's inside

| Chapter | What you learn |
|---|---|
| **1 · Basics** | An LLM is a next-piece guesser. Live autocomplete, a literal **3-parameter language model** you can tune by hand or train with gradient descent, the scale of real models, and five core rules of text generation. |
| **2 · The board** | The full inference pipeline as a 10-square board game. One lap = one new token: prompt → BPE tokenizer → embeddings → multi-head causal attention (RoPE, RMSNorm) → SwiGLU feed-forward → stacked layers (with a logit-lens view) → logits → softmax/temperature → sampling (top-k, top-p, spinner wheel) → append + KV cache. |
| **3 · Chat models** | How chat assistants are made: the chat template and special tokens, a base model vs. a chat-tuned model answering the same prompt, system prompts, the three training stages (pre-training → SFT with loss masking → preference tuning), and **live DPO** where your clicks change the model. |
| **4 · Training lab** | Train a model from random weights in a Web Worker: loss curve, warm-up + cosine learning-rate schedule, predictions improving, and the embedding map organising itself. Then play with your model on the board. |
| **5 · Inside the box** | Every one of the model's 9,552 parameters, drawn as heatmaps, grouped by role. |
| **6 · Glossary** | Every term, plain name first, technical name beside it. |

## The model is real

`src/model/` contains a complete decoder-only transformer, written from scratch in TypeScript with no ML libraries. It follows the published design of open models like Llama, just shrunk (proprietary models such as GPT, Claude and Gemini don't disclose all their details):

- **Tokenizer:** byte-pair encoding (BPE) learned from the training text, with SentencePiece-style word markers and special tokens (`<sys>`, `<user>`, `<bot>`, `<end>`).
- **Architecture (Llama-style):** token embeddings, 2 layers, 2 attention heads, 16-dim model, rotary position embeddings (RoPE), pre-norm RMSNorm, causal multi-head self-attention with output projection, SwiGLU feed-forward, residual connections, final norm, LM head. 9,552 parameters, 32-token context.
- **Training:** a small reverse-mode autograd engine (`autograd.ts`), cross-entropy loss, AdamW with weight decay, gradient clipping, warm-up + cosine learning-rate schedule, packed pre-training windows, SFT with loss masking, and DPO preference tuning against a frozen reference model.
- **Inference:** prefill + decode with a KV cache, temperature, top-k and top-p sampling, stop tokens.

The toy dataset (short sentences about pets, plus chat-formatted Q&A) lives in `src/model/corpus.ts`. It is deliberately tiny and synthetic, and labelled as such in the app.

## Run it

```bash
npm install
npm run dev        # start the app
npm test           # gradient checks, KV-cache equivalence, tokenizer, sampling
npm run pretrain   # re-train the two shipped models (≈20 s) after changing the corpus or model
npm run build      # static build in dist/
```

The build is fully static (no server, no API keys) and works from any sub-path, so any static host works.

## Deploy (Cloudflare Pages, free)

The live site is **https://learn-ai.wassim.dev**. `.github/workflows/deploy.yml` deploys it automatically:

- **push to `main`** → tests, build, production deploy to Cloudflare Pages, and (idempotently) creates the Pages project, attaches `learn-ai.wassim.dev` and points its DNS record at the project (`scripts/cloudflare-setup.sh`);
- **pull request** → tests, build and a preview deploy; the preview URL is posted on the PR (skipped for forks, which have no secrets).

One-time setup, in the GitHub repository's **Settings → Secrets and variables → Actions**:

| Secret | Value |
|---|---|
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare dashboard → any zone → right sidebar “Account ID” |
| `CLOUDFLARE_API_TOKEN` | My Profile → API Tokens → Create custom token with: **Account · Cloudflare Pages · Edit**, **Zone · DNS · Edit** and **Zone · Zone · Read** (zone: `wassim.dev`) |

Manual deploy from your machine: `npx wrangler login && npm run deploy`. Project settings live in `wrangler.toml`; cache and security headers in `public/_headers`.

## Project layout

```
src/model/        the LLM: tokenizer, autograd, transformer, training, generation
src/chapters/     the six chapters (play/ holds the board)
src/components/   glossary terms and shared visualisations
src/glossary.ts   the list of glossary term ids
src/i18n/         every UI string, per language (en.tsx is the source; fr, es, de mirror it)
scripts/          pretrain.ts builds src/model/pretrained/*.json
```

## Contributing

Ideas, translations and corrections are welcome. Two rules keep the app honest:

1. Every number shown must be computed by the real model, never faked.
2. Every technical term must have a plain-language explanation in the `glossary` section of `src/i18n/en.tsx` (and each translation), with its id listed in `src/glossary.ts`.

## Author

Created by **Wassim Chegham**.

## License

[MIT](LICENSE) © 2026 Wassim Chegham
