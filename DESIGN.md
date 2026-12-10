---
name: Learn AI
description: How LLMs work, one lap at a time — a printed family board game played with a real, tiny language model.
colors:
  board: "#d6ead9"
  board-deep: "#bcdcc2"
  board-line: "#9cc6a5"
  paper: "#ffffff"
  paper-2: "#f3f8f4"
  ink: "#14201b"
  ink-2: "#3b4a43"
  ink-3: "#5b6a63"
  read: "#2456d6"
  read-soft: "#dbe5fb"
  attend: "#7a3fd1"
  attend-soft: "#ebe0fa"
  think: "#e8770e"
  think-soft: "#fde6cf"
  choose: "#f5c330"
  choose-soft: "#fdf1c7"
  neg: "#0f8a83"
  pos: "#c2357a"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', 'Atkinson Hyperlegible Next', sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 4rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Bricolage Grotesque', 'Atkinson Hyperlegible Next', sans-serif"
    fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  numeral:
    fontFamily: "'Bricolage Grotesque', 'Atkinson Hyperlegible Next', sans-serif"
    fontSize: "38px"
    fontWeight: 800
    lineHeight: 0.85
    letterSpacing: "-0.04em"
  title:
    fontFamily: "'Bricolage Grotesque', 'Atkinson Hyperlegible Next', sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  tile:
    fontFamily: "'Bricolage Grotesque', 'Atkinson Hyperlegible Next', sans-serif"
    fontSize: "18px"
    fontWeight: 800
    lineHeight: 1.1
  prompt:
    fontFamily: "'Bricolage Grotesque', 'Atkinson Hyperlegible Next', sans-serif"
    fontSize: "19px"
    fontWeight: 500
  body:
    fontFamily: "'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
  lede:
    fontFamily: "'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
  mono:
    fontFamily: "'Atkinson Hyperlegible Mono', ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    fontFeature: "'tnum'"
  formula:
    fontFamily: "'STIX Two Text', 'STIX Two Math', 'Cambria Math', math, serif"
    fontSize: "25px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  mark: "4px"
  chip: "5px"
  tile: "7px"
  field: "10px"
  square: "12px"
  rim: "14px"
  center: "16px"
  board: "22px"
  pill: "999px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
  s7: "48px"
  s8: "72px"
components:
  button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "9px 16px"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "9px 16px"
  button-read:
    backgroundColor: "{colors.read}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "9px 16px"
  button-choose:
    backgroundColor: "{colors.choose}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "9px 16px"
  button-small:
    rounded: "{rounded.pill}"
    padding: "5px 12px"
  segmented-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "5px 12px"
  chip:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "1px 10px"
  chip-hover:
    backgroundColor: "{colors.choose-soft}"
  input-text:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "10px 14px"
  term-chip:
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "1px 6px"
  term-chip-open:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  tile:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.tile}"
    rounded: "{rounded.tile}"
    padding: "6px 9px 4px"
  tile-focus:
    backgroundColor: "{colors.choose}"
  tile-new:
    backgroundColor: "{colors.choose}"
  tile-special:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.square}"
  square:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "22px 12px 8px"
  square-done:
    backgroundColor: "{colors.paper-2}"
  lap-counter:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.rim}"
    padding: "6px 16px"
  board:
    backgroundColor: "{colors.board-deep}"
    rounded: "{rounded.board}"
    padding: "{spacing.s4}"
  nav-tab-active:
    backgroundColor: "{colors.board}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "6px 12px 6px 6px"
  hero-cta:
    backgroundColor: "{colors.choose-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "1px 8px"
  hero-cta-hover:
    backgroundColor: "{colors.choose}"
  code-panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "12px 0"
---

# Design System: Learn AI

## Overview

**Creative North Star: "The Printed Board Game"**

Learn AI explains a language model as a family board game played one lap per token. Everything on screen is a printed game piece lying on a pale mint board: white cards with near-black keylines, squares topped by saturated phase bands, letter tiles for tokens, a yellow pawn, a weighted spinner, a lap counter. The surface is cheerful, flat-printed and tactile; pieces sit slightly lifted off the board and hop when they move.

Density is high but sorted: the board is a fixed track of ten numbered squares around a central play area, and each square's live visual sits inside that center. Explanation pages (Basics, Chat models, Training lab, Inside the box, Glossary, and the Code page) use the same pieces laid out as a printed rules sheet rather than a dashboard. Plain words lead; the technical term always travels beside them as a small outlined chip that opens an explanation card.

The world refuses the category default for "AI": no dark neural glow, no gradient brains, no node-and-edge nebulae. Depth comes from keylines and a short printed lift, never from glow.

**Key Characteristics:**
- Mint board ground with a faint printed dot grid; white paper pieces on top.
- 2px near-black keylines on every piece; the board itself takes a heavier 3px rim.
- Four phase hues (cobalt read, violet attend, orange think, yellow choose) used as bands and heads, never as general accents.
- Heavy grotesk numerals as the loudest type; hyperlegible body; tabular mono only for real numbers.
- State shown as a mark as well as a hue: stamped ticks, ghosted earlier pieces, yellow new/focus tiles, dashed masked cells.

## Colors

A pale mint board, white paper, near-black ink, and four saturated phase hues that colour-code the pipeline, plus a separate teal/magenta pair reserved for signed values.

### Primary
- **Cobalt Read** (read): the "read" phase band (squares 1–3, 10) and also the system's one interactive accent — the main "Next square" button, links, focus outlines, native accent-color, term hover underline. Its soft tint (read-soft) fills read-phase active squares and decode notes.

### Secondary
- **Violet Attend** (attend): the attention phase (square 4), chat-model stage numbers and the chat-model reply band. Soft tint (attend-soft) is its active-square fill.
- **Orange Think** (think): the feed-forward phase (squares 5–6) and the base-model band. Soft tint (think-soft) backs warning notes.

### Tertiary
- **Yellow Choose** (choose): the choosing phase (squares 7–9), and the game's "this one" colour — the pawn, the newly placed tile, focus tiles, highlighted bar labels, slider thumbs, text selection, the lap number. Soft tint (choose-soft) is chip hover and generated-text highlight.
- **Value Teal** (neg) and **Value Magenta** (pos): a diverging pair for signed numbers only — vector strip cells, heatmaps, signed bars. Teal is negative, magenta positive, fading through white at zero.

### Neutral
- **Board Mint** (board): page ground and the board's central play area, under a 22px dot grid of ink at 7% opacity.
- **Board Deep** (board-deep): the board surface, slider tracks, scrollbar tracks.
- **Board Line** (board-line): dashed in-card dividers, chart gridlines, hover borders.
- **Paper** (paper) and **Paper Wash** (paper-2): every card, square, tile and field; paper-2 marks a visited square and chip rest state.
- **Ink** (ink): keylines, primary text, primary button, lap counter, special tokens, the pawn's outline.
- **Ink 2 / Ink 3** (ink-2, ink-3): secondary text, hints and captions; ink-3 for placeholders, visited-square numerals and the stamped tick.

### Named Rules
**The Phase Is Not An Accent Rule.** Read, attend, think and choose belong to the pipeline. A new surface uses a phase hue only to say "this belongs to that phase"; cobalt is the single exception, doubling as the interactive accent.

**The Values Are Not Phases Rule.** Numbers are coloured with the teal/magenta pair only, so a magenta cell can never be mistaken for a step of the board.

**The Yellow Means This One Rule.** Yellow marks the piece the learner should look at now: the pawn, the new tile, the focused row. Don't spend it on decoration.

## Typography

**Display Font:** Bricolage Grotesque 500/800 (with Atkinson Hyperlegible Next)
**Body Font:** Atkinson Hyperlegible Next 400/700 (with system-ui)
**Label/Mono Font:** Atkinson Hyperlegible Mono 400/600 (with ui-monospace)
**Math Font:** STIX Two Text 400 + italic (with STIX Two Math, Cambria Math, `math`), formulas in the Math playground only

All four are self-hosted via @fontsource, Latin subset only (STIX Two Text also loads its Greek subset for σ, θ, η, ε, π).

**Character:** A chunky, slightly quirky grotesk prints the numbers and titles like a game box; a hyperlegible humanist sans carries the teaching so a newcomer never squints.

### Hierarchy
- **Display** (800, clamp(2.4rem, 5vw, 4rem), 1.05, -0.02em): chapter titles; the board page uses a tighter clamp(1.9rem, 3vw, 2.6rem) so the board fits the first screen.
- **Headline** (800, clamp(1.8rem, 3.4vw, 2.6rem)): section heads within a chapter.
- **Numeral** (800, 38px on squares, 52px on the chance card, 64px on the rules sheet, 0.85 line-height, -0.04em): square numbers, stage numbers, the lap count. The loudest element on any surface.
- **Title** (800, 19–22px): chance-card heads, glossary words, popover heads.
- **Tile** (800, 18px, 15px in the tray, up to 28px for the placed word): every token, always in a tile.
- **Prompt** (500, 19px): the prompt field — the learner's own words in the display face.
- **Body** (400, 17px / 16px under 720px, 1.5): explanation copy, max 66–70ch; lede at 19px in ink-2.
- **Label** (700, 13px, ink-2, sentence case): field labels, captions, chip text.
- **Mono** (400/600, tabular numerals): only real computed numbers — probabilities, values, token ids, counts.
- **Formula** (STIX Two Text 400, 25px / 20px under 720px, 1.6): typeset equations in the Math playground's formula box; variables italic, function names (softmax, cos, ln) upright. Never for prose or computed numbers.

### Named Rules
**The Numbers Are Real Rule.** Mono appears only where a value was computed by the model. Never set prose, labels or UI chrome in mono.

**The Plain Word Leads Rule.** A concept is written in plain words first; its technical name follows as an outlined term chip, never the other way round.

## Layout

Pages sit in a 1320px max container with 24px gutters (16/12px under 720px) and a 72px bottom margin. Spacing runs on an 8-step scale (4, 8, 12, 16, 24, 32, 48, 72px); 12 and 16px do most of the work inside pieces, 24px between pieces.

The board is the signature layout: a five-column grid with squares 1–5 across the top, 10–6 reversed along the bottom, and the play area spanning the middle row, joined by printed arrows between squares and curved track arrows closing the loop on each side. The prompt bar and lap counter sit on the board's rim above it. On desktop (≥1100px wide and ≥720px tall) the board fits one screen, with the stage scrolling inside the center and a "More below" cue. The stage itself is a two-column grid: the chance card (260–340px) beside the live visual.

Chapter pages are single-column rules-sheet flows: section heads, 66–68ch prose, then full-width labs in cards, with dashed board-line rules between sections. Repeated groups use auto-fill grids (glossary at minmax(300px, 1fr)) or three-up stage rows joined by ink arrowheads. The Basics hero is the one two-column exception: title and lede on the left, the live autocomplete card on the right, stacking under 1040px.

Single-column and mobile grids use `minmax(0, 1fr)` tracks, never bare `1fr`, so a long French or German word or button label wraps instead of widening the page.

Breakpoints step at 1180px (nav hints hide), 1100/1000/980px (board and lab grids collapse), 860px (header stacks; chapter nav becomes a 3-column grid and stops sticking), 720px (base size 16px), and 600px.

## Elevation & Depth

Depth is a printed lift: pieces are flat paper with a keyline, raised just off the board by a two-part shadow (a crisp 2px ink line plus a soft drop). Hover raises a piece 2px and deepens the shadow; press pushes it down 1px and removes the shadow, like pressing a counter onto the table. Moving pieces (pawn, spinner) carry a soft drop-shadow filter instead.

### Shadow Vocabulary
- **Lift** (`box-shadow: 0 2px 0 rgba(20,32,27,0.08), 0 6px 16px -6px rgba(20,32,27,0.28)`): every resting card, square, tile, button, chance card.
- **Lift High** (`box-shadow: 0 3px 0 rgba(20,32,27,0.1), 0 14px 30px -10px rgba(20,32,27,0.4)`): hover, the current square, focus tiles, the board itself, explanation popovers.
- **Piece Drop** (`filter: drop-shadow(0 4px 4px rgba(20,32,27,0.35))`): the pawn; the spinner wheel uses a deeper 0 8px 10px variant.

### Named Rules
**The Printed Lift Rule.** Shadows are short, ink-tinted and offset downward only. No glows, no coloured shadows, no blur halos.

## Shapes

Rounded rectangles everywhere, with radius growing with the piece: 4px marks, 5px term chips and bars, 7px tiles, 10px fields and notes, 12px squares and cards, 14px rim pieces, 16px play area, 22px board. Buttons, chips, segmented controls and loop steps are full pills; the pawn, knobs and neurons are circles. Speech bubbles take one tight corner (16 16 16 4px).

Borders are the form language: 2px solid ink on every piece, 1.5px on chips and heatmap cells, 3px on the board rim. Dashed lines mean "secondary or absent": dashed board-line dividers inside cards, dashed borders on unknown tiles and masked heatmap cells (with a diagonal hatch). Arrows are drawn as clipped ink polygons, chevrons as rotated keyline corners.

## Components

### Buttons
Printed game pieces you press.
- **Shape:** full pill (999px), 2px ink keyline, 700 weight at 15px, optional 18px inline SVG icon.
- **Default:** paper with ink text and the Lift shadow.
- **Primary:** ink fill, paper text (Start, chapter-end calls to action). **Read:** cobalt fill, white text (the main step forward). **Choose:** yellow fill.
- **Hover / Active / Focus:** lift 2px to Lift High; press 1px down with no shadow; 3px cobalt focus outline at 2px offset. Disabled at 45% opacity.
- **Small / Icon:** 5px 12px at 14px; icon-only at 9px 10px.
- **Segmented:** keyline pill tray on paper; the pressed option fills ink.

### Chips
- **Example chips:** 1.5px ink pill on paper wash, 13px bold; hover fills choose-soft.
- **Term chip:** inline outlined label (1.5px currentColor, 5px radius, 0.74em bold) after a dotted-underlined plain word. Opening it fills the chip ink and shows a paper popover card (360px, Lift High, display-face head, dashed divider before the "real models" note).

### Cards / Containers
- **Corner Style:** 12px. **Background:** paper. **Border:** 2px ink. **Shadow:** Lift. **Padding:** 16px (24px horizontal on rules sheets).
- **Chance card:** a playing card whose head is a full phase-colour band with a 52px numeral and title (white text on read/attend, ink on think/choose), body copy below, a dashed-divided "in real models" footer.
- **Rules sheet:** one card of numbered rows split by dashed board-line rules, 64px cobalt numerals in an 84px column.

### Inputs / Fields
- **Text:** paper, 2px ink keyline, 10px radius, 10px 14px padding, 17px; the prompt field uses the display face at 19px.
- **Select:** same field with an inline ink chevron.
- **Range:** board-deep track with ink keyline, yellow circular thumb with ink keyline and Lift.
- **Disclosure:** native details with a rotating keyline chevron.

### Navigation
Sticky paper header with an ink bottom keyline: the logo lockup, then chapter tabs, then the EN/FR/ES/DE language switcher (a small segmented pill, 13px) at the right. The lockup is "Learn" at 24px display 800 (19px on phones) followed by "AI" spelled as two letter tiles: a paper **A** tile (the text so far) and a yellow **I** tile (the token just placed), with 2.5px ink keylines and hand-drawn 3px-stroke letters (an outlined A, an I with crossbars). The yellow tile sits slightly higher and overlaps the paper one, like a piece just placed. The tiles are sized in em (1.42em) and shifted down 0.11em so the A tile's outline meets the text baseline. The yellow tile rests tilted 8°; on hover or keyboard focus it hops 2px and tilts to 12°. The favicon is the same pair of tiles on a transparent background, filling the icon. Each tab is a numbered keyline badge plus label and small hint; hover takes paper-wash with a board-line border, the current page takes board mint with an ink border and an ink-filled number. Under 860px the header stacks and tabs become a 3-column grid; hints hide under 1180px. The Code page (`/code`) is not a tab; it is reached from the Basics hero and has its own "Back to Basics" button.

### Hero highlight and call-to-action
The Basics title highlights one word ("visually") as a yellow, keylined, slightly rotated (−1.5°) sticker with the Lift shadow. The lede ends on its own line with "Try it." followed by a link styled as a choose-soft tile (ink keyline, 7px radius, bold ink text) that turns full yellow on hover; it opens the Code page.

### Code panel
The Code page's source viewer is the one dark surface: an ink panel with a 2px keyline and 12px radius, 13.5px mono at 1.55 line height, line numbers in a 48px gutter, and a faint white row hover. Its syntax colours are a code-only palette, deliberately outside the phase hues so code never reads as a pipeline step: comments #8aa396 (italic), strings #8ee6a8, keywords #c9a6ff, types #8cc2ff, numbers #ffd466, function names #ffb169. File tabs use the segmented control. Below it, a paper card lists what the demo is and isn't, and the primary sources as plain links.

### Footer
"The back of the game box": a paper strip with an ink top keyline, laid out in three columns inside the 1320px container (two under 980px with the brand spanning both, one under 560px).
- **Brand column:** the same logo lockup at 22px, a one-line honest pitch (15px ink-2, max 48ch), and a choose-soft tile link, "What's live, what isn't, and our sources →", to the Code page. The link turns full yellow on hover and its arrow nudges right.
- **Chapters column:** a 19px display heading, then every chapter with its numbered keyline badge (the current page's badge inks in) plus the Code page with a code-icon badge.
- **Project column:** source code, "Report a mistake" (opens the GitHub issue-template chooser) and the MIT license, each with a drawn lucide icon.
- **Suggest a fix:** a quiet fixed pill in the bottom-right corner (paper, 2px ink keyline, 13px bold ink-2 label with a pencil icon, 80% opacity, Lift shadow). Hover or focus turns it choose-soft at full opacity and lifts it 2px; under 560px it shows the icon only. It opens the current page's text on GitHub in the reader's fork.
- **Chapters column:** two columns of four links (number badge + label), so the footer stays about as tall as the brand column.
- **Bottom row:** under a dashed board-line rule, the 13px credits line ("Made by Wassim Chegham", the name linking to wassim.dev) and the build hash (mono) linking to that commit.

### Board Square (signature)
A paper card with a 14px phase band across the top (ink rule beneath), a 38px numeral, a bold plain name and a small technical name. Visited squares turn paper-wash with an ink-3 numeral and a stamped tick; the current square takes its phase's soft tint, rises 3px to Lift High and gets a 3px ink outline. Square 1 carries the board's own small "START" print in its band. Printed ink arrows connect neighbours.

### Letter Tile (signature)
Every token is a tile: paper, keyline, 7px radius, display 800 text with an optional tiny id beneath. States: **new** (yellow, drops in with a tilt), **focus** (yellow, raised), **ghost** (45% opacity, no shadow), **special** (ink fill for `<user>`, `<bot>`, `<end>`), **unknown** (dashed, struck through).

### Pawn, Lap Counter and Spinner
The yellow pawn with ink outline hops square to square (520ms). The lap counter is an ink tile on the rim with a 40px yellow numeral that pops in. The sampler is a weighted spinner wheel with ink-keylined slices, an ink pointer and a 2.4s decelerating spin.

### Data visuals
Vector strips (keyline strip of value cells), signed bars with a centre zero line, heatmaps of 1.5px-keylined cells, and line charts with dashed board-line grid and mono ticks. Highlighted rows get a yellow label and a 3px ink outline; muted rows drop to 40%.

## Do's and Don'ts

### Do:
- **Do** put every piece on paper with a 2px ink keyline and the Lift shadow; raise to Lift High only for hover, the current item, or a popover.
- **Do** draw every token as a letter tile, and mark the one to look at in yellow.
- **Do** show state with a mark as well as a hue: a stamped tick for visited, ghosting for earlier, dashed border for unknown or masked.
- **Do** write the plain word first and attach the technical term as an outlined chip with an explanation popover.
- **Do** set computed numbers in Atkinson Hyperlegible Mono with tabular numerals, and nothing else.
- **Do** honour reduced motion: every animation and transition collapses to 1ms.

### Don't:
- **Don't** use dark neural-glow nodes, gradient "AI" brains, glows or coloured shadows.
- **Don't** colour values with phase hues, or phases with the teal/magenta value pair.
- **Don't** use a phase hue as a generic accent; cobalt is the only colour that also means "interactive".
- **Don't** set prose or UI labels in mono, or labels in uppercase; the "START" printed on square 1 is the board's only uppercase.
- **Don't** let information depend on colour alone.
- **Don't** use bare `1fr` grid tracks for single-column or mobile layouts; use `minmax(0, 1fr)`.
