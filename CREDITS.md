# Credits

PaperBack was made for **AccessED Hacks 2026** and **Dev Winter of Creativity 2026** by the
submitter (`thanamn`) working with an AI coding assistant (OpenCode), on 20 December 2026.
See the AI disclosure in [README.md](README.md) and the submission packs.

## Original work

- Concept, bright zine-club visual design, the Lesson Checkup, Lesson Clock, evidence section and
  learning-spine cues, HTML/CSS/JS, copy, tests and screenshots were created on 20 December 2026
  for this project. No pre-existing app code, template or theme was used.
- The three sample mini-lessons — **“Check Before You Share,” “The Water Cycle,” and “Fixed or
  Growth Mindset”** — were written for this project and are released under
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The growth-mindset text refers to
  Carol Dweck’s well-known fixed/growth mindset concepts in our own original wording.
- The zine illustration is built with HTML/CSS and an inline SVG mark; there are no stock
  images or third-party illustrations.

## Research sources (cited, not bundled)

The learning-science claims shown on the site and in [`RESEARCH.md`](RESEARCH.md) come from
published research articles, cited with DOIs and checked against publisher records on
20 December 2026. No article text, figures or datasets are reproduced. The sources are:

Clinton-Lisell & Litzinger (2026); Agarwal, Nunes & Blunt (2021); Adesope, Trevisan &
Sundararajan (2017); Kobayashi (2024); Fiorella & Mayer (2013); Butterfield & Metcalfe (2006);
Bunce, Flens & Neiles (2010); Karpicke, Butler & Roediger (2009); Dunlosky et al. (2013);
Cepeda et al. (2006); Delgado et al. (2018); Slamecka & Graf (1978); Levy (2020); and Scheper
(2023). Full citations are in `RESEARCH.md`.

## Fonts (bundled locally, SIL Open Font License 1.1)

Font files were downloaded from Google Fonts and are served from `assets/fonts/` — the app
makes no requests to Google at runtime. Full license texts sit next to the font files.

| Font | Used for | Authors / source | License |
|---|---|---|---|
| **Atkinson Hyperlegible Next** (regular, bold, italic) | body, lesson text, UI | Copyright 2020–2024 The Atkinson Hyperlegible Next Project Authors — Braille Institute of America; https://github.com/googlefonts/atkinson-hyperlegible-next | SIL OFL 1.1 |
| **Instrument Serif** (regular, italic) | display headings, zine titles | Copyright 2022 The Instrument Serif Project Authors; https://github.com/Instrument/instrument-serif | SIL OFL 1.1 |
| **DM Mono** (regular) | labels, kickers, page numbers | Copyright 2020 The DM Mono Project Authors; https://www.github.com/googlefonts/dm-mono | SIL OFL 1.1 |

Atkinson Hyperlegible Next was designed by the Braille Institute for low-vision readers; it is
bundled alongside the other fonts so that all three still load when the maker is offline.

## The folding method

The single-sheet, eight-page mini-zine (fold, one cut, push ends in) is a long-standing
public-domain papercraft format taught by many zine makers, libraries and educators. The
imposition used here was checked against public folding guides and verified in print-to-PDF
output (page order and single-page fit). It has **not** yet been printed and folded on paper by
the maker, which is an honest next step before classroom use. No other project's artwork or
text was copied.

## Development tools (not part of the runtime app)

| Tool | Version | License | Purpose |
|---|---|---|---|
| Playwright + bundled test browser | 1.66.1 | Apache-2.0 | end-to-end tests, screenshot capture, PDF generation, walkthrough screen recording (`recordVideo`) |
| FFmpeg (system install + Playwright's bundled encoder) | current | LGPL/GPL (system build) | H.264 encode of the silent captioned walkthrough (`demo/paperback-walkthrough.mp4`) |
| Google Chrome (the tester's installed browser) | current | proprietary | test runtime (`channel: 'chrome'`) |
| axe-core | 4.14.1 | MPL-2.0 | automated accessibility checks in tests |
| Python `http.server` + `pypdf` | 3.12 | PSF / BSD-3-Clause | local static server; PDF page-count spot checks during development |

These are dev-only dependencies. The deployed site is plain static files with zero runtime
dependencies and zero third-party requests.

## Walkthrough video

The 2 min 11 s walkthrough in `demo/` is a screen recording of the real local app, captured with
Playwright and encoded with FFmpeg. All narration is original text shown as on-screen captions
(transcript in `demo/transcript.md`). The caption strip, cursor highlight, printed-sheet frame
and end card are presentation overlays created for the recording. No stock footage, music, or
third-party media is used.
