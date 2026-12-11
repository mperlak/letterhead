# README hero: before / after

The image at the top of the repo README
(`examples/screenshots/hero-before-after-{light,dark}.webp`) shows one
document twice, with the same text. Both sides are real runs, and neither
file is edited by hand.

- **Left, `before-codex.html`: Codex without the skill.** Codex CLI 0.173,
  model `gpt-6.1-terra` (default reasoning), in a clean home with no
  `AGENTS.md`, skills or plugins, given `NOTES.md` and `PROMPT-plain.md`.
  50 s, 6,972 tokens. The image labels it "Codex, no skill". It has no dark
  theme, so the dark hero shows it light.
- **Right, `after-codex.html`: letterhead on that file.** Claude Code with
  this repo as a plugin (`claude-opus-5-5`), the `arkona` profile placed in
  `.letterhead/brands/` beforehand, prompt `PROMPT-restyle.md`: put it on
  Arkona's letterhead and keep the text exactly as it is. 68 s, $0.80,
  summary in `runs/restyle-summary.json`. A sentence-by-sentence comparison
  of the visible text finds no change; `check-document.mjs`: 0 errors,
  0 warnings, 1 info.

Why this pair (11 December 2026). The earlier hero put a hand-made
illustration of a generic agent document (purple gradients, emoji tiles)
next to a real letterhead run. It was removed: it was not a model run, and
independent runs write different text, so the two sides did not read as the
same document. Four plain runs from `PROMPT-plain.md` were compared (Claude
Opus, Claude Haiku, Codex `gpt-6.2-sol`, Codex `gpt-6.1-terra`); terra has
the most generic look, so it is the left side. The text is kept on purpose,
so the order of sections is Codex's, not the status-update template's.

Rebuild the hero with `bash examples/hero/build-hero.sh` (defaults to
`before-codex.html` and `after-codex.html`; labels and caption are in
`compose.html`).

## The model runs (record)

Two runs of the same agent on the same task: same notes, same prompt, same
model; the only difference is whether the letterhead skill is available.
Neither output HTML is edited by hand.

## Inputs

| File | What it is |
|---|---|
| `arkona-site.html` | Homepage of Arkona, a fictional Bornholm outdoor-furniture maker. Used as the brand evidence: spruce-green primary on buttons, links and nav, Fraunces + Work Sans from Google Fonts, an inline SVG wordmark in the header. |
| `NOTES.md` | Raw weekly status notes from a fictional agency (Fieldwork Digital) to Arkona about a webshop + ERP order-sync migration. Dates follow the 2026 calendar (corrected on 2026-10-05; see Run log). |
| `PROMPT.md` | The one prompt both runs get, verbatim. It pre-approves the shape gate and the teach confirmation, so both runs finish without a second turn. |

## Commands

```sh
bash examples/hero/run.sh /tmp/letterhead-hero-runs      # both runs, ~minutes each
cp /tmp/letterhead-hero-runs/before/status-update.html examples/hero/before-run.html
cp /tmp/letterhead-hero-runs/after/status-update.html  examples/hero/after.html
cp -R /tmp/letterhead-hero-runs/after/.letterhead/brands/arkona examples/hero/brand
bash examples/hero/build-hero.sh                          # screenshots + compose + cwebp
node letterhead/scripts/check-document.mjs examples/hero/after.html
```

What `run.sh` runs in each fresh directory (copies of `arkona-site.html` and
`NOTES.md` only, outside any repo, so no project `CLAUDE.md` or existing
`.letterhead/` profile leaks in):

```sh
# before: every skill disabled
claude -p "$(cat PROMPT.md)" --model opus --plugin-dir <repo> --disable-slash-commands \
  --permission-mode acceptEdits --allowedTools "Read Write Edit Bash Skill" \
  --output-format stream-json --verbose

# after: identical, without --disable-slash-commands
claude -p "$(cat PROMPT.md)" --model opus --plugin-dir <repo> \
  --permission-mode acceptEdits --allowedTools "Read Write Edit Bash Skill" \
  --output-format stream-json --verbose
```

`--plugin-dir <repo>` loads this repo the way the Claude Code plugin install
does (`letterhead:letterhead`). The transcript of each run is kept as
`transcript.jsonl` next to its output; `summarize.mjs` prints the model, the
skills invoked, the letterhead scripts run, turns, duration and cost.

`build-hero.sh` captures each document's first screen at 1200 x 1500 CSS px,
2x, in light and dark (prefers-color-scheme; a document without a dark theme
is shown as it renders under a dark preference), lays them side by side with
`compose.html` and encodes 2400 px wide WebP with `cwebp -q 82`. It uses
Playwright's cached `chrome-headless-shell` (or `CHROME=`).

## Run log

### Current `after.html` (2026-10-05, second run)

`NOTES.md` was corrected to the 2026 calendar before this run: the
weekday-labelled dates moved one day earlier so each weekday stays true
(retest Mon 5 Oct, price tier Wed 7 Oct, decision Fri 9 Oct, content freeze
19 Oct, cutover 27 Oct to Mon 2 Nov, go-live Mon 2 Nov; the dependent dates
29 Sep and 13 Oct moved with them). Only the after side was rerun:
`bash examples/hero/run.sh <dir> after`, model `opus` (resolved to
`claude-opus-5-5`), `--setting-sources project,local`, Artifact tools
disallowed. Summary: `runs/after-summary.json`.

| Side | Attempts | Wall time | Skills invoked | Tool calls | Cost |
|---|---|---|---|---|---|
| after | 1 | 193 s | `letterhead:letterhead` only | 21 | $1.33 |

The run taught the brand (`brand-evidence.mjs --save-logo`,
`brand-tokens.mjs --embed-fonts`, `brand-sheet.mjs`, profile in `brand/`,
also copied to `examples/brands/arkona/`), wrote the document from the
`status-update` template, ran `apply-tokens.mjs` and `check-document.mjs`,
and needed no second turn. `check-document.mjs` on `after.html`: 0 errors,
0 warnings, 0 info. Fraunces and Work Sans are embedded as woff2 data URIs.
The same session then wrote `examples/documents/implementation-plan--arkona.html`
and `checklist--arkona.html` (see `examples/README.md`), so `after.html` is
byte-identical to `examples/documents/status-update--arkona.html`.

### Record: `before-run.html` (2026-10-05, first run, old notes)

`before-run.html` is kept as the historical record of the first pair of runs,
made from the **old** `NOTES.md`, whose weekdays matched the 2025 calendar
("Mon 6 Oct", "Fri 10 Oct", go-live "Mon 3 Nov"). It was not rerun with the
corrected notes, so its dates differ from `after.html`.

| Side | Attempts | Wall time | Skills invoked | Tool calls | Cost |
|---|---|---|---|---|---|
| before | 1 | 97 s | none (0 available) | 8 | $0.67 |
| after (superseded) | 1 | 206 s | `letterhead:letterhead` only | 28 | $1.43 |

`check-document.mjs` on `before-run.html`: 15 errors, 2 warnings (headings
without stable ids, among others). Both first runs flagged the 2025 weekdays
and kept the dates as written, which is why the notes were corrected.

Without the skill the model still put the document in Arkona's brand, because
the prompt says "in their brand" and gives it the site. The differences are
mostly ones a screenshot does not show: a dark theme (only the letterhead
output has one), fonts embedded in the file (`before-run.html` loads Google
Fonts), labeled metadata at the title, and heading ids that survive the next
version.
