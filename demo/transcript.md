# PaperBack — walkthrough transcript

**Video:** [`paperback-walkthrough.mp4`](paperback-walkthrough.mp4) · 1 min 48 s · 1280 × 720 · H.264 · **silent, with all narration burned in as on-screen captions** (transcribed below).
**Poster:** [`paperback-walkthrough-poster.jpg`](paperback-walkthrough-poster.jpg)
**Recorded:** 20 December 2026 from the local build of the same code deployed at
<https://thanamn.github.io/access-ed-hacks/>. It is a screen recording of the real app; the
caption strip, cursor highlight, printed-sheet frame and end card are recording overlays added by
[`tests/record-demo.mjs`](../tests/record-demo.mjs). Nothing was staged or mocked: the printed
sheet shown at 1:03 is the app's real A4 print output, and the offline reload at 1:28 is a real
reload with the browser network disabled.

| Time | Caption on screen | What is shown |
|---|---|---|
| 0:00 | **Most AI education tools ask learners to bring more technology.**<br>PaperBack asks the teacher to press print. | Landing page: “One sheet. Eight pages. Zero Wi-Fi.” |
| 0:07 | **A typical online lesson needs a device, Wi-Fi, an account, and power.**<br>A PaperBack zine needs one sheet of paper, one fold, and one cut. | “The PaperBack swap” contrast band |
| 0:15 | **The teacher pastes 80–160 words. PaperBack splits it into two reads and drafts two checks.**<br>Drafting uses a few lines of simple rules — not a model. | The maker loaded with the 96-word sample lesson and live sheet preview |
| 0:23 | **Start blank. Type a title and a short lesson — the checks draft themselves as you type.** | *Start blank* → title “The Water Cycle” and a two-paragraph lesson typed in → the two fill-in-the-blank checks auto-draft |
| 0:40 | **Or load the built-in 96-word sample: “Check Before You Share.”**<br>Fits on one sheet — auto-fit shrinks type from 11.5 pt to 8 pt if needed. | Clicking *Load sample*; the cover and preview update; “Fits on one sheet” badge |
| 0:46 | **Read pages 1–8: think first, read, check, read more, check again, teach it back.**<br>Page 8 holds the answers upside down — on purpose. | The *Read pages 1–8* tab, scrolled through all eight pages |
| 1:03 | **Print / Save PDF gives exactly one A4 or Letter page.**<br>The test suite checks page count and panel geometry on every run. | The app's actual A4 print output, one sheet, with fold and cut guides |
| 1:10 | **Fold long ways, short ways, then cut once through the two centre panels.**<br>Push the ends together, flatten — no glue, staples, or tape. | The illustrated fold guide |
| 1:22 | **No accounts, no cookies, no uploads — and after one visit, it reloads offline.** | Returning to the maker |
| 1:28 | **Offline reload: served from cache, and editing still updates the zine.**<br>Limits: paper isn’t screen-reader-first, checks are simple rules, and we haven’t tested with a class yet. | Browser goes offline, the maker reloads from its service-worker cache, and the title edit (“— offline”) updates the zine; then the Honest Edges section |
| 1:42 | *(end card)* One sheet. Eight pages. Zero Wi-Fi. — thanamn.github.io/access-ed-hacks — Built with AI help. Runs zero AI. Sample PDF, source and tests are in the repo. | Closing card |

## Full narration (plain transcript)

> Most AI education tools ask learners to bring more technology. PaperBack asks the teacher to
> press print.
>
> A typical online lesson needs a device, Wi-Fi, an account, and power. A PaperBack zine needs
> one sheet of paper, one fold, and one cut.
>
> The teacher pastes 80–160 words. PaperBack splits it into two reads and drafts two checks.
> Drafting uses a few lines of simple rules — not a model.
>
> Start blank. Type a title and a short lesson — the checks draft themselves as you type.
>
> Or load the built-in 96-word sample: “Check Before You Share.” Fits on one sheet — auto-fit
> shrinks type from 11.5 pt to 8 pt if needed.
>
> Read pages 1–8: think first, read, check, read more, check again, teach it back. Page 8 holds
> the answers upside down — on purpose.
>
> Print / Save PDF gives exactly one A4 or Letter page. The test suite checks page count and panel
> geometry on every run.
>
> Fold long ways, short ways, then cut once through the two centre panels. Push the ends
> together, flatten — no glue, staples, or tape.
>
> No accounts, no cookies, no uploads — and after one visit, it reloads offline.
>
> Offline reload: served from cache, and editing still updates the zine. Limits: paper isn’t
> screen-reader-first, checks are simple rules, and we haven’t tested with a class yet.
>
> One sheet. Eight pages. Zero Wi-Fi. Built with AI help. Runs zero AI.

## Re-recording it yourself

```powershell
npm run serve          # terminal 1
npm run record         # terminal 2 → raw .webm + timeline.json in your OS temp folder
ffmpeg -y -ss <lead-in> -i <raw.webm> -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -movflags +faststart -an demo/paperback-walkthrough.mp4
```

`npm run record` needs Chrome, Playwright's bundled ffmpeg binary (`npx playwright install ffmpeg`)
for video capture, and `ffmpeg` on PATH for the final H.264 encode. It prints the timeline and
lead-in at the end of the run.
