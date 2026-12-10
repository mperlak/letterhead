---
name: Brochure
description: A product shown to a customer who reads by choice: a cover with one large picture and the key specs, the story it started from, an anatomy drawing with labeled parts, a wall of figures, a comparison, a customer story, the questions buyers ask and one next step.
---

# Brochure

The brochure carries a layout of its own: `brochure.css` and `brochure.js`
next to this file. `apply-template.mjs` puts them into the document in place
of the style's `style.css`; the brand and the style still give the colors,
fonts and radii through the tokens. Its home style is `magazine`, whose
signature moves it draws; in any other style it keeps the same composition
in that style's paint. Add document-level CSS only for what the markup below
lacks, never to restyle it (SKILL.md, law 8).

## Use when

A customer chooses whether to look closer at a product or a service, and
reads by choice: a product overview, a launch brochure, a "why this one"
piece for buyers. The reader's questions are "what is it", "how is it made",
"how does it compare", "who uses it" and "what do I do next". The source has
a picture or something to draw, a few numbers and a real story.

## Do not use when

- The reader decides on an offer with a scope, a price and terms: that is a
  `proposal`. A brochure may link to it.
- The document reports what was found or measured, for a decision: that is
  a `report`. A report in brochure dress reads as advertising, and the
  reader stops trusting the numbers.
- The pictures are the content and the text is a line per picture (rooms,
  variants, a portfolio): that is a `presentation`.
- The text is the product (an article, posts, emails to paste): that is a
  `content-kit`.
- The source has no pictures and no numbers. A brochure of adjectives is a
  landing page nobody asked for; write a one-page `proposal` or ask for the
  material.

## Build

```sh
node <skill>/scripts/apply-tokens.mjs <profile-dir> <file> [--style magazine]
node <skill>/scripts/apply-template.mjs brochure <file>
```

Both are safe to repeat. Write the body in the markup below, inside
`<main class="doc brochure">`. `example.html` next to this file is a worked
brochure with every element in it except the optional toggles (a fictional
bike maker, no tokens): read it before writing, take its markup, never its
content or numbers. Check the result with `check-document.mjs --render`.

**Pictures.** Photographs the user supplies go in as `<img>` with a `data:`
URI, `width`, `height` and an `alt` that says what the picture shows. Size
them first with `prepare-images.mjs <folder> --out <workdir> --max 1600`,
then embed the files it writes; keep the pictures under about 6 MB
together. Without photographs, draw the picture as inline SVG (`svg.art`)
painted with the classes below, and say in the caption that it is a
drawing. Never a grey box with "image" in it, never a stock photo the user
did not supply: the reader takes a picture in a brochure as the product.

## Headlines

Every headline is a normal sentence in sentence case, five to twelve words,
with no period at the end. Never a single word, never a slogan of three
adjectives. Mix the forms below, each at most once or twice per brochure, so
the headlines read like a person explaining the product:

- **A number as the headline.** The figure and what it measures:
  "11.8 kg with lights, rack and fenders". Use it where the number is the
  point, usually the numbers wall.
- **A plain benefit sentence.** What changes for the reader, in their
  words: "You oil it once a year, not every few weeks".
- **A customer's words.** A short line from the customer story, in quotation
  marks, as that section's headline: "“I stopped carrying a rag in my bag”".
  Only words a real customer said or wrote; the source must give them.
- **A plain statement** for the parts that explain: "It started with three
  ruined pairs of trousers", "Six parts that do the daily work".
- **Questions** appear only as the questions in the FAQ (`h3`), never as a
  section headline elsewhere.

The `h1` on the cover names the product and what it is for, in one
sentence. Each section's `p.kicker` is a plain topic in one or two words
("Anatomy", "Compared"); the layout numbers it.

## Structure

1. **Cover** (`header.doc-head`):
   - `div.topbar`: `.brand-mark` when the tokens carry a logo, otherwise
     `p.wordmark` with the brand name; `p.kicker` with the document type
     ("Product brochure"); the optional `div.toggles` (below).
   - `div.cover-text`: the `h1` and `p.lede` (two sentences: what it is and
     what the brochure shows). They sit side by side on a wide screen.
   - `dl.meta`: three fields at most. Published (the date), Model or Offer,
     and where to see or try it. The price goes in the spec strip.
   - `figure.hero`: one large product picture, `img` or
     `svg.art[role="img"][aria-label]`, then a one-line `figcaption`.
   - `dl.specs`: the spec strip, three or four key specs (`div > dt + dd`),
     each `dd` a short value with its unit: weight, the main part, the
     warranty, the price.
2. **The problem** (`section`): the story the product started from. Kicker,
   `h2`, then `div.story` with two or three short paragraphs: who had the
   problem, what they tried, what they wanted instead. Real names and dates
   from the source; no "imagine a world where".
3. **Anatomy** (`section`): kicker, `h2`, `p.lede`, then `figure.anatomy`
   with one large drawing or photograph of the product. Numbered markers
   sit on short leader lines to the parts (see The elements). Below it,
   `ol.parts` names the same parts in the same order, each `li > h3[id] + p`.
   Four to seven parts.
4. **Numbers wall** (`section`): kicker, `h2` (usually the number
   headline), `p.lede` saying how the numbers were measured, then
   `ul.numbers` of four to six `li > strong + span`. The figure in `strong`,
   what it measures and on what in `span`. `li.hot` puts one or two of them
   in the signal color, never more.
5. **Comparison** (`section`): kicker, `h2` (often the benefit sentence),
   `p.lede` naming what you compare against ("a typical steel city bike
   with a chain"), then `table` in `.table-wrap`: `th scope="row"` for the
   property, one column for this product (`.ours` on its `th` and cells),
   one for the alternative. Five to eight rows, then `p.note` with where the
   alternative's values come from. Never a named competitor unless the
   source names it and gives its figures.
6. **Customer story** (`section`): kicker, `h2` with the customer's words in
   quotation marks, then `div.customer`: a `figure` with the customer's
   picture (supplied, or a drawing that says it is one) and a `div` with a
   `blockquote` of three to five sentences and `p.from` (`strong` with the
   name, then role and how long they have used the product).
7. **Questions and next step:**
   - `section` with kicker, `h2` and `div.faq`: four to six `div > h3[id] + p`,
     the questions buyers ask, each answered in one to three sentences. The
     answers stay open, so a reviewer can comment on any of them; for a long
     list, `details > summary` works too, but print and comments then see
     only what is open.
   - `section.ask`: the dark closing panel. Kicker, `h2` with the action
     ("Book a 30-minute test ride"), `p.lede`, then `dl.contact` with two
     to four ways to act (`div > dt + dd`): a link, a place, hours, an email.
     One action; a brochure that ends in four options ends in none.
8. `footer.doc-close`: one line with the brand and the date. A sample or a
   fictional brand says so here.

Sections are counted only when they open with `p.kicker`. Every second
section sits on the full-width band, starting with the problem, and the
closing panel is always dark.

## The elements

- **`figure.hero`**: the cover picture. Wide (about 2:1), the product whole
  and large in it. A drawn picture says so in its caption.
- **`dl.specs`**: three or four `div > dt + dd` on hairlines, two per row on
  a phone. Values short enough for one line on a wide screen.
- **`figure.anatomy`**: one `svg.art` holding the product drawing (or an
  `<image>` of the user's photograph), then the callouts on top: a
  `path.line.thin` per leader line from the part to its marker, a small
  `circle.ink` where the line touches the part, then per part
  `circle.marker` with `text.marker-no` (the number) and `text.callout`
  (the part's name, two words at most). Put markers in the empty space
  around the product, left or right of it, so no label crosses a line. On a
  phone the callout words hide and the markers grow; `ol.parts` carries the
  names there.
- **`ol.parts`**: the layout numbers the items in the same order as the
  markers. Keep the marker numbers and the list order in step.
- **`ul.numbers`**: three columns on a wide screen, two on a phone. Figures
  short: "30,000 km", "€0.09", "1 service". The `span` names the source of
  the figure when it is a measurement.
- **`table`**: `thead th.ours` gets a heavy underline, `td.ours` bold
  values. No colors in the table.
- **`div.customer`**: picture left, words right; stacked on a phone.
- **`svg.art` classes**: `paper`, `sand`, `shade`, `mid`, `ink`, `hot`
  (fills) and `line`, `line thin`, `line hot` (strokes). They paint from the
  tokens, so a drawing follows the brand and the theme. Keep `hot` to one
  shape per picture. A drawing on a band turns its `sand` to paper.

## Toggles (optional): two languages, two unit systems

Off by default: the worked example has none. Use them only when the readers
really split: a brochure for two markets, a product sold in metric and
imperial countries. Everything stays in the HTML; `brochure.js` flips an
attribute on `<html>` and the CSS shows one copy. Put the bar in
`div.topbar`, after the kicker:

```html
<div class="toggles" hidden>
  <div role="group" aria-label="Language" data-toggle="lang"><button type="button" data-value="1" data-code="en" aria-pressed="true">EN</button><button type="button" data-value="2" data-code="pl" aria-pressed="false">PL</button></div>
  <div role="group" aria-label="Units" data-toggle="units"><button type="button" data-value="metric" aria-pressed="true">km, kg</button><button type="button" data-value="imperial" aria-pressed="false">mi, lb</button></div>
</div>
```

- **Language:** the first language in `span.l1` (or any element with
  `class="l1"`), the second in `.l2` with its own `lang` attribute, side by
  side, in every heading, paragraph, label and caption. `<html lang>` is the
  first language. Heading ids come from the first language only, and one
  `h2` holds both spans: two `h2` elements would be two sections to comment
  on.
- **Units:** `<span class="u-m">11.8 kg</span><span class="u-i">26.0 lb</span>`,
  converted by you, rounded the way the source rounds.
- **Without the script** the bar stays hidden and the document reads whole
  in the first language and metric units; print shows what is on screen.
  The script hides a group whose copies are missing, keeps nothing between
  visits (the review frame forbids storage) and writes no text.

**Toggles and comments.** Markloop and similar tools anchor a comment to a
quote and its occurrence in all of the page's text, hidden copies included.
A comment written while the second language is shown points at text that is
hidden for a reader in the first language, so its pin has nowhere to sit,
and a reply may fix one language and not the other. For a review round,
send one language: write `.l2` only after the first language is approved,
or ask reviewers to comment with the toggle on the first language. The unit
copies are short and safe to comment around; a quote of the number itself
lands on the metric copy.

## Hierarchy contract

The cover picture is the first thing the eye meets, then the `h1`, then
each section's headline. Leads, captions, part texts and answers are muted.
The signal color appears on one or two figures of the numbers wall and at
most one shape per picture (on the anatomy drawing, the part the brochure
is about). Nothing else is orange: not links, not headings, not buttons,
not the table.

## Mobile contract

First phone screen: the top bar, the `h1`, the lede and the metadata. The
second: the cover picture and the spec strip in two columns. The story
reads in one column; anatomy callout words hide and the numbered markers
stay; the parts, the numbers (two per row), the customer story and the
questions stack. Only the comparison table may scroll, inside its
`.table-wrap`.

## Review contract

Stable ids per SKILL.md § Review-ready contract on every `h2` and `h3`,
derived from the first language: the parts and the questions each get one,
so a comment can point at "Carbon belt" or "What happens if the belt
breaks?". The layout counts the kicker and part numbers, so inserting a
section renumbers nothing in the text; the anatomy markers are numbered by
hand, so keep them in step with `ol.parts`. With toggles, read the note
above before sending a version for comments.

## Failure modes

**The slogan brochure.** "Lighter." "Quieter." "Smarter." Headlines of one
word read as a template, and nobody can comment on what they claim. Write
the sentence the word stands for.

**The adjective brochure.** "Innovative, premium, sustainable" and not one
number. Each section needs a fact the source gives; a section without one is
cut.

**Orange everywhere.** Headings, links, buttons and every figure in the
signal color, so nothing stands out. One or two figures on the wall, one
shape per picture.

**Placeholder pictures.** Grey boxes or a stock photo of some other
product. Use the user's pictures, a drawing that says it is one, or no
picture.

**Labels that float.** Anatomy markers with no leader line, or numbers that
do not match the parts list. Every marker touches its part through a line,
and the list follows the same order.

**A straw-man comparison.** The alternative's column filled with the worst
values anyone could find. Compare against a typical product and say where
its values come from.

**A made-up customer.** A quote the source does not give, under an
invented name. Without a real customer, drop the section; a fictional sample
brand says it is fictional in the footer.

**A report in brochure dress.** Findings set as headlines with orange
figures. If the reader has to trust the numbers to decide, write a
`report`.
