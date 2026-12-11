---
name: Magazine
description: The product magazine: warm linen paper with sand bands, near-black ink, heavy tight grotesk headlines, numbered tracked kickers, one hot orange signal. Dark mode turns the paper near black and keeps the orange.

# The colors below are the light theme. The dark theme is defined only in
# tokens.css next to this file. All colors are OKLCH.
colors:
  background: "oklch(0.9620 0.0110 84)"
  foreground: "oklch(0.1750 0.0060 60)"
  card: "oklch(0.9780 0.0080 84)"
  card-foreground: "oklch(0.1750 0.0060 60)"
  popover: "oklch(0.9780 0.0080 84)"
  popover-foreground: "oklch(0.1750 0.0060 60)"
  primary: "oklch(0.6650 0.1950 41)"
  primary-foreground: "oklch(0.1750 0.0060 60)"
  secondary: "oklch(0.9250 0.0180 80)"
  secondary-foreground: "oklch(0.2400 0.0080 62)"
  muted: "oklch(0.9350 0.0150 82)"
  muted-foreground: "oklch(0.4500 0.0120 70)"
  accent: "oklch(0.9200 0.0400 52)"
  accent-foreground: "oklch(0.4300 0.1300 40)"
  destructive: "oklch(0.5200 0.1900 28)"
  destructive-foreground: "oklch(0.9800 0.0060 84)"
  border: "oklch(0.8500 0.0130 80)"
  input: "oklch(0.8500 0.0130 80)"
  ring: "oklch(0.6650 0.1950 41)"
  chart-1: "oklch(0.6650 0.1950 41)"
  chart-2: "oklch(0.3000 0.0080 62)"
  chart-3: "oklch(0.5500 0.0120 70)"
  chart-4: "oklch(0.7600 0.0250 78)"
  chart-5: "oklch(0.4800 0.0700 230)"
  sidebar: "oklch(0.9500 0.0130 82)"
  sidebar-foreground: "oklch(0.1750 0.0060 60)"
  sidebar-primary: "oklch(0.6650 0.1950 41)"
  sidebar-primary-foreground: "oklch(0.1750 0.0060 60)"
  sidebar-accent: "oklch(0.9200 0.0400 52)"
  sidebar-accent-foreground: "oklch(0.4300 0.1300 40)"
  sidebar-border: "oklch(0.8500 0.0130 80)"
  sidebar-ring: "oklch(0.6650 0.1950 41)"

typography:
  display:
    fontFamily: "var(--font-display)"
    fontSize: "clamp(2.75rem, 8.5vw, 5.75rem)"
    fontWeight: 800
    lineHeight: 0.98
  heading:
    fontFamily: "var(--font-display)"
    fontSize: "clamp(2rem, 5.2vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1
  title:
    fontFamily: "var(--font-display)"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "var(--font-sans)"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "var(--font-label)"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
  mono:
    fontFamily: "var(--font-mono)"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5

rounded:
  sm: "2px"
  md: "4px"
  lg: "6px"
  xl: "8px"

spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "2rem"
  xl: "4.5rem"

components:
  button-primary:
    backgroundColor: "{colors.foreground}"
    textColor: "{colors.background}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.6rem 1.25rem"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.6rem 1.25rem"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-foreground}"
    rounded: "{rounded.md}"
    padding: "1.5rem"
  input-text:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.75rem"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.muted-foreground}"
    typography: "{typography.label}"
  nav-link-hover:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
---

# Magazine

## 1. Overview

> "One large picture, a few honest numbers, and one thing in orange."

Magazine is the style for marketing material a customer reads by choice:
a product brochure, a launch overview, a lookbook, a "why this one"
explainer for a buyer. It reads like a product magazine: a cover
with one large picture, headlines that are plain sentences, drawings with
labeled parts and numbers that carry the argument. It is the
home style of the `brochure` template and also lays out every other
template's shared markup.

Key characteristics:

- Warm linen paper; every second section sits on a full-width sand band.
- Archivo at 800 with tight tracking for the title and the headlines;
  Inter for reading.
- Small uppercase kickers, widely letter-spaced, numbered by the style
  ("01  Performance"), on a hairline rule.
- One hot orange: one or two key numbers, one shape per picture, one
  short bar.
- Rejects: cards with shadows, gradients, icon rows, more than one accent.

## 2. Colors

Neutral group: near-black ink on linen (`--background`), a darker sand
for the bands (`--tint`), a muted brown-grey for leads and captions.
Signal group: `--primary` is the hot orange fill (a bar, a dot in a
picture, a chart bar), with ink on it, never white: white on this orange
drops under 4.5:1. Text in the signal color reads `--tint-ink`, a deeper
orange that clears 4.5:1 on the paper and on the band. In the dark theme
both turn brighter and the ink on the fill stays dark.

Spend the orange like a highlighter. One or two key figures, one shape in
a picture, one bar in a chart. A page with four orange things has
none.

## 3. Typography

Archivo, a grotesk with a heavy end, sets the title, the headlines and the
kickers; Inter sets the body. Display lines are set tight (-0.035em) and
large; headlines are sentences in sentence case, five to twelve words, set
in two or three lines. Leads under a
headline are one step up from body size and muted. Kickers are 12 px,
uppercase, tracked at 0.18em. Numbers in tables are tabular.

### Signature moves

Use at least one; a brochure in this style uses all of them.

- **The cover plate.** The head opens with a top bar (the brand on the
  left, the document type on the right, a hairline under both), then the
  title at display size and a muted lede, then one large picture on sand
  and a strip of three or four key specs on hairlines.
- **The numbered kicker.** A section that opens with `p.kicker` gets its
  two-digit number from the style ("01  Performance") on a hairline rule.
  Write the kicker as a topic word; the style adds the number, so never
  type "01" yourself.
- **The sentence headline.** Headlines are plain sentences, set large and
  heavy: a number with what it measures, a benefit in the reader's words, or
  a customer's line in quotation marks. Never a single word with a period.
  The explanation follows in a muted `p.lede`.
- **The anatomy callout.** A large line drawing of the product with
  numbered ink markers on thin leader lines, and the same numbers in a list
  of parts below. One part of the drawing may be orange.
- **The sand band.** In a long piece, every second section that opens
  with a kicker runs on a full-width sand band, so the page reads as a
  sequence of spreads. The style draws bands only when four or more
  sections open with a kicker; a shorter document stays on plain paper.
- **The numbers wall.** Big figures in a grid between hairlines, each with
  a muted caption; one or two of them in the signal color. In shared markup,
  `p.figure strong` is the single key figure and `div.summary` opens under
  one short orange bar.
- **The hot word.** In shared markup, one `<em>` in one headline turns
  orange, upright. Once per document, and not with a numbers wall.

### Dense documents

A status update, a report or a proposal is read for its facts, not leafed
through. The style keeps its moves there and turns the volume down:

- **Working sections stay small.** A section without a kicker (TL;DR,
  Done, Next, Sources) gets a plain 1.75rem heading and no number. Give a
  section a kicker only when it is a part of the argument.
- **No bands in a short document.** Fewer than four kicker sections means
  plain paper throughout.
- **The title is capped.** Without a cover picture the `h1` stops at
  4rem, and the metadata row keeps a clear gap under it, lede or not.
- **The report keeps its own layout.** `report.css` replaces this
  `style.css`; the style reaches it through tokens in `tokens.css`
  (`--report-kicker-*`, `--report-heading-*`), which put the finding
  kickers on a hairline and set the headings heavy. The report's kickers
  carry their own number ("Finding 2"), so the style adds none there. Other styles leave
  those tokens unset, so their reports do not change.
- **The sign-off reads as a sentence.** `footer.doc-close .from` is set in
  sentence case at body size, not as a tracked label.

## 4. Elevation

None. Hairlines (1px ink) open sections and divide numbered rows; the bands
and the dark closing panel (`section.ask`) separate the large parts.
Corners nearly square (2 to 8 px).

## 5. Components

- **Buttons:** rare; ink-filled rectangles with tracked uppercase labels.
- **Containers:** bands and hairlines, not cards.
- **Numbered rows:** `ol.steps` and `ol.recs` as rows of a big number and
  a short text between hairlines.
- **Tables:** open, ruled, tabular numbers, uppercase muted headers.
- **The ask:** a full-width dark panel in `--surface-inverse` that stays
  dark in the dark theme.
- **Chart palette:** chart-1 is the signal, the rest are ink and sand
  shades with one cool blue for comparison.

## 6. Do's and Don'ts

Do:

- Write headlines as sentences the next paragraph proves.
- Give every number its unit and its source in the sentence.
- Let pictures run large; caption them in one small line.

Don't:

- Don't color a second word, a heading or a link in orange "for energy".
- Don't put white text on the orange.
- Don't type section numbers into kickers or headings; the style counts.
- Don't write one-word headlines ("Lighter."): they read as a template
  and give a reviewer nothing to comment on.
- Don't use this style for contracts, and in a report keep the headlines
  as findings, not slogans: a report in advertising dress loses the
  reader's trust in its numbers.
