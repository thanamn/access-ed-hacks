# PaperBack — walkthrough transcript

**Video:** [`paperback-walkthrough.mp4`](paperback-walkthrough.mp4) · 2 min 11 s · 1280 × 720 · H.264 · **silent, with all narration burned in as on-screen captions** (transcribed below).
**Poster:** [`paperback-walkthrough-poster.jpg`](paperback-walkthrough-poster.jpg)
**Recorded:** 20 December 2026 from the local build of the same code deployed at
<https://thanamn.github.io/access-ed-hacks/>. It is a screen recording of the real app; the
caption strip, cursor highlight, printed-sheet frame and end card are recording overlays added by
[`tests/record-demo.mjs`](../tests/record-demo.mjs). Nothing was staged or mocked: the printed
sheet shown at 1:12 is the app's real A4 print output, the checkup numbers are computed live, and
the offline reload at 1:53 is a real reload with the browser network disabled.

| Time | Caption on screen | What is shown |
|---|---|---|
| 0:00 | **Most AI education tools ask learners to bring more technology.**<br>PaperBack asks the teacher to press print — backed by reading and retrieval research. | Landing page: “One sheet. Eight pages. Zero Wi-Fi.” |
| 0:07 | **A typical online lesson needs a device, Wi-Fi, an account, and power.**<br>A PaperBack zine needs one sheet of paper, one fold, and one cut. | “The PaperBack swap” contrast band |
| 0:15 | **Paper isn’t magic. It wins where the page holds still.**<br>2026 network meta-analysis, 56 studies: paper’s edge is largest when screens force scrolling. | The evidence section and its lead study card |
| 0:22 | **The teacher pastes 80–160 words. PaperBack splits it into two reads and drafts two checks.**<br>Drafting uses a few lines of simple rules — not a model. | The maker with the default 96-word sample and live sheet preview |
| 0:29 | **Start blank. Type a lesson — the checks draft themselves, and the checkup reads it as you go.**<br>Plain rules: word count, Flesch–Kincaid, chunk balance, check coverage. | *Start blank* → title “The Water Cycle” and a two-paragraph lesson typed in → checks auto-draft → the checkup shows live tune-ups (29 words, uneven chunks 18 / 11) |
| 0:47 | **Or open a ready-made lesson — and watch the checkup turn clean.**<br>Pace, readability, chunk balance and check coverage in one glance. | Clicking *The Water Cycle*; checkup shows 92 words, Grade 4.3, 45 / 47, 2 / 2, “Looks ready to print.” Then back to *Check Before You Share* |
| 0:56 | **Read pages 1–8: think first, read, check, read more, check again, turn, then teach it back.**<br>Answers wait upside down on page 8, with a one-week re-test. | The *Read pages 1–8* tab, scrolled through all eight pages including the new “Your job” mission box, “How sure?” pills and back-cover cues |
| 1:12 | **Print / Save PDF gives exactly one A4 or Letter page.**<br>The test suite checks page count and panel geometry on every run. | The app's actual A4 print output, one sheet, with fold and cut guides |
| 1:20 | **Run the room: a six-beat, 10-minute clock paces two checks, a turn and a teach-back.**<br>Start it and the current beat moves with the timer. | The Lesson Clock running (01:29), then stepping to Beat 2 with the active card highlighted |
| 1:28 | **Fold long ways, short ways, then cut once through the two centre panels.**<br>Push the ends together, flatten — no glue, staples, or tape. | The illustrated fold guide |
| 1:40 | **Every panel is a deliberate move: retrieval, teaching expectancy, confidence before answers, spacing.**<br>Sources, effect sizes and honest caveats are on the page and in RESEARCH.md. | The “learning spine, panel by panel” strip and evidence note |
| 1:48 | **No accounts, no cookies, no uploads — and after one visit, the maker reloads offline.** | Returning to the maker |
| 1:53 | **Offline reload: served from cache, and editing still updates the zine.**<br>Limits: research-informed, not research-proven; a checkup is a copy editor, not a judge. | Browser goes offline, the maker reloads from its service-worker cache, the title edit (“— offline”) updates the zine; then the Honest Edges section |
| 2:05 | *(end card)* One sheet. Eight pages. Zero Wi-Fi. — thanamn.github.io/access-ed-hacks — Built with AI help. Runs zero AI. · Research notes, sample PDF, source and tests are in the repo. | Closing card |

## Full narration (plain transcript)

> Most AI education tools ask learners to bring more technology. PaperBack asks the teacher to
> press print — backed by reading and retrieval research.
>
> A typical online lesson needs a device, Wi-Fi, an account, and power. A PaperBack zine needs one
> sheet of paper, one fold, and one cut.
>
> Paper isn’t magic. It wins where the page holds still. 2026 network meta-analysis, 56 studies:
> paper’s edge is largest when screens force scrolling.
>
> The teacher pastes 80–160 words. PaperBack splits it into two reads and drafts two checks.
> Drafting uses a few lines of simple rules — not a model.
>
> Start blank. Type a lesson — the checks draft themselves, and the checkup reads it as you go.
> Plain rules: word count, Flesch–Kincaid, chunk balance, check coverage.
>
> Or open a ready-made lesson — and watch the checkup turn clean. Pace, readability, chunk
> balance and check coverage in one glance.
>
> Read pages 1–8: think first, read, check, read more, check again, turn, then teach it back.
> Answers wait upside down on page 8, with a one-week re-test.
>
> Print / Save PDF gives exactly one A4 or Letter page. The test suite checks page count and panel
> geometry on every run.
>
> Run the room: a six-beat, 10-minute clock paces two checks, a turn and a teach-back. Start it
> and the current beat moves with the timer.
>
> Fold long ways, short ways, then cut once through the two centre panels. Push the ends together,
> flatten — no glue, staples, or tape.
>
> Every panel is a deliberate move: retrieval, teaching expectancy, confidence before answers,
> spacing. Sources, effect sizes and honest caveats are on the page and in RESEARCH.md.
>
> No accounts, no cookies, no uploads — and after one visit, the maker reloads offline.
>
> Offline reload: served from cache, and editing still updates the zine. Limits:
> research-informed, not research-proven; a checkup is a copy editor, not a judge.
>
> One sheet. Eight pages. Zero Wi-Fi. Built with AI help. Runs zero AI.

## Re-recording it yourself

```powershell
npm run serve          # terminal 1
npm run capture        # refresh screenshots used by the print overlay and README
npm run record         # terminal 2 → raw .webm + timeline.json in your OS temp folder
ffmpeg -y -ss <lead-in> -i <raw.webm> -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -movflags +faststart -an demo/paperback-walkthrough.mp4
```

`npm run record` needs Chrome, Playwright's bundled ffmpeg binary (`npx playwright install ffmpeg`)
for video capture, and `ffmpeg` on PATH for the final H.264 encode. It prints the timeline, and
the lead-in is the point where the first caption appears (trim slightly before it).
