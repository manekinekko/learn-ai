# Product

<!-- impeccable:product-schema 1 -->

> Originally written from the brief alone; the facts below have since been confirmed by the owner through the build (stack, hosting, license, languages, chapters).

## Platform

web

## Stack

Vite + React + TypeScript, fully static build (no server, no API keys). Hosted on Cloudflare Workers Static Assets at https://learn-ai.wassim.dev, deployed by Cloudflare's Git integration on every push to `main`; GitHub Actions runs tests and the build. Open source on GitHub (`manekinekko/learn-ai`), MIT license.

## Users

People who use LLMs (chat assistants, coding copilots) but do not know what happens under the hood: developers, students, curious non-specialists. The first user is the owner, teaching himself; the end goal is a public open-source teaching tool, used in English, French, Spanish and German.

## Product Purpose

An explorable playground that shows, step by step and visually, what a language model does between "user sends a prompt" and "text comes back", then how chat assistants are built on top. It does this with a real, tiny model that runs and trains in the browser, so every live number on screen is the actual number the model used. Success: a newcomer can narrate the pipeline (tokenize → embed → position → attention → feed-forward → logits → softmax → sample → repeat) after one session, and knows what a chat template, fine-tuning, preference tuning, hallucination, context window, RAG, tool calling and quantization are.

## Positioning

Not a video or a static diagram: the learner types their own prompt into a model small enough that every weight fits on screen, watches each stage animate with the real values, trains the model themselves, tunes it with their own preferences, and can read the model's full source code in the app.

## Operating Context

Self-paced learning in a desktop browser (mobile must still work). Used in workshops, talks, and shared links. No account, no backend.

## Capabilities and Constraints

- Toy use case: a tiny BPE-token language model trained on 40 short English sentences about pets ("the cat sat on the mat"), plus 32 chat-formatted Q&A for the chat model.
- "Three parameters" in the original brief became two things: a separate, literal 3-parameter model on the Basics page (one score per word after "the cat"), and the real 9,552-parameter transformer that powers everything else.
- Everything runs client-side; training finishes in seconds in a Web Worker.
- UI in four languages (EN, FR, ES, DE). Everything the toy model reads or writes stays English.
- Chapters: Basics, The board, Chat models (with hallucination, context-window, RAG and tool-calling labs), Training lab, Inside the box (with live quantization), Math playground (interactive panels for the functions the model uses), Glossary, and a Code page.
- License: MIT.

## Evidence on Hand

The training corpus is authored for teaching and labelled as a toy dataset. Claims about real models are limited to published figures, each traceable to a primary source listed on the Code page (GPT-2, GPT-3, GPT-4 report, Llama 3, Gemma, Gemini 1.5, Mixtral, DeepSeek-V3, RoPE, InstructGPT, DPO, RAG, plus OpenAI, Anthropic and Hugging Face docs). Proprietary models' undisclosed details are described as undisclosed, never estimated as fact.

## Product Principles

1. Live numbers are real: computed by the model running in the page, never faked. Anything not computed live (the 3-dial model, published figures, the scripted tool-calling walkthrough) says so.
2. One idea per step; the learner controls the pace.
3. Show, then name: visual first, jargon second, with a plain-language analogy.
4. Honest about scale and differences: relate the toy back to what real LLMs do, without claiming it is the same recipe as GPT, Claude or Gemini.

## Accessibility & Inclusion

Keyboard-operable stepping, readable contrast, reduced-motion support, no information carried by color alone.
