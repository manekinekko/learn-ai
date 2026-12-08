---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Surface: Learn AI (whole app)

Mode: Read (explorable explanation) with Operate controls. Audience: non-specialists and developers who use LLMs daily but never saw inside one, in EN/FR/ES/DE. Job: understand every step from prompt to reply, then how chat assistants differ (and what hallucination, context windows, RAG, tool calling and quantization are). Constraints: live numbers are computed by the real 9,552-parameter model, and anything that isn't (3-dial model, published figures, scripted tool-calling walkthrough) is labelled; plain words first, technical term always visible and explained (glossary popover); claims about real models are specific and sourced on `#code`; keyboard stepping; reduced motion; mobile works with zero horizontal overflow in all four languages.

## Direction contract

THESIS: An LLM is a board game played one lap per token. The pipeline is a printed track of numbered squares around a central play area; the pawn (the token being predicted) moves square to square and every lap drops one new tile into the output tray. Refuses the category default: dark neural-glow nodes and gradient "AI" brains.

OWN-WORLD: Family board game, printed. Pale board-mint ground, near-black 2px keylines, white square cards topped with saturated phase bands (cobalt = read, violet = attend, orange = think, yellow = choose), letter tiles for tokens, a weighted spinner for sampling, chunky heavy grotesk numerals, hyperlegible body, tabular mono only for real numbers.

STORY: The learner types a prompt, steps square by square seeing real values, spins the sampler, watches the tile land, laps again; then learns basics (3-dial model), training, chat models (template, base vs chat, preference tuning, plus hallucination / context window / RAG / tool-calling labs), inspects every weight (with live quantization), and can read the real source on the Code page.

FIRST VIEWPORT (of the #play chapter; the site opens on Basics because the user asked to start with general concepts): Header with name and chapter tabs; the board fills the viewport: top row squares 1–5, bottom row 6–10 reversed, track arrows closing the loop; center play area shows the current square's live visual and its plain-language card; the prompt bar and a lap counter sit on the board's rim; Back/Next/Play/Write controls and the output tray of tiles open the play area. On desktop the whole board fits one screen.

FORM: Board game track (grounded list #6 of 7; donations: brick-instruction ghosted-previous/bright-new step state; cutting-bench state-as-mark not hue). Seed key db8c63a7.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
