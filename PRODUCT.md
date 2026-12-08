# Product

<!-- impeccable:product-schema 1 -->

> Facts marked *(inferred)* come from the original brief only; the owner was unavailable for the init interview and should confirm them.

## Platform

web

## Stack

delegated *(inferred)*: Vite + React + TypeScript, fully static build (no server, no API keys), so it can be hosted free on GitHub Pages and forked easily.

## Users

People who use LLMs (chat assistants, coding copilots) but do not know what happens under the hood: developers, students, curious non-specialists. The first user is the owner, teaching himself; the end goal is a public open-source teaching tool.

## Product Purpose

An explorable playground that shows, step by step and visually, what a language model does between "user sends a prompt" and "text comes back". It does this with a real, tiny model that runs and trains in the browser, so every number on screen is the actual number the model used. Success: a newcomer can narrate the pipeline (tokenize → embed → position → attention → feed-forward → logits → softmax → sample → repeat) after one session.

## Positioning

Not a video or a static diagram: the learner types their own prompt into a model small enough that every weight fits on screen, watches each stage animate with the real values, and can train the model themselves and see the predictions change.

## Operating Context

Self-paced learning in a desktop browser (mobile must still work). Used in workshops, talks, and shared links. No account, no backend.

## Capabilities and Constraints

- Toy use case *(inferred)*: a tiny word-level language model trained on a small corpus of short sentences about pets ("the cat sat on the mat").
- "Three parameters" in the brief is interpreted *(inferred)* as: a model small enough to see every weight, plus three headline knobs the learner can turn (embedding size, temperature, training steps). Open decision for the owner.
- Everything runs client-side; training must finish in seconds.
- Language: English *(inferred)*.
- License: open source; exact license undecided (MIT assumed for scaffolding, owner to confirm).

## Evidence on Hand

None beyond the brief. The training corpus is authored for teaching and must be labelled as a toy dataset. No claims about real model sizes beyond widely published public facts.

## Product Principles

1. Every number shown is real: computed by the model running in the page, never faked.
2. One idea per step; the learner controls the pace.
3. Show, then name: visual first, jargon second, with a plain-language analogy.
4. Honest about scale: always relate the toy back to what real LLMs do differently.

## Accessibility & Inclusion

Keyboard-operable stepping, readable contrast, reduced-motion support, no information carried by color alone.
