# REWIND — A Career in Motion · Vidhi Verma

A cassette-tape portfolio. The cassette is the navigation:
**Side A — The Work** (tracklist + case-study drawer) and
**Side B — My Story** (intro, timeline, education, skills, contact).

**Stack:** plain HTML + CSS + JavaScript. No build step — open
`index.html`, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Files

| File | Purpose |
|---|---|
| `index.html` | Everything: cassette hero, Side A tracklist + Intro Mix, Side B story, and all seven case-study drawer panels. |
| `styles.css` | Design system. Palette variables at the top — Warm Ivory `#F5F0E6`, Deep Burgundy `#702D42`, Muted Butter `#E9D99B`, Dusty Blue `#AFC5D2`, Warm Chocolate `#49372F`. |
| `script.js` | Side A/B switching (with flip animation), play/pause + tape counter, prev/next track, reel-drag skipping, case drawer (Esc/backdrop close), animated metrics, Intro Mix player logic. |
| `Vidhi-Verma-CV.pdf` | Downloadable CV (overwrite this file to update it everywhere). |
| `audio/intro-mix.mp3` | The Intro Mix narration (~97s) in Vidhi's own ElevenLabs cloned voice, as provided. |
| `favicon.svg` | Cassette-reels favicon. |

## Adding the Intro Mix recording

`audio/intro-mix.mp3` is present (~97 seconds): narration in Vidhi's
own ElevenLabs instant voice clone, as provided by Vidhi.
`audio/status.json` is `"ready": true`, so the Side A player — and the
cassette's main play button, which is synced with it — play the
narration with real progress/duration controls. No autoplay, ever.
To replace the recording, generate a new MP3 in ElevenLabs and save
it over `audio/intro-mix.mp3` (see `audio/README.txt`); if you remove
it, set `"ready": false` and the player honestly reports it is in
production.

## Updating content

- **Tracks & cases:** edit the `.track-row` buttons (Side A) and the
  matching `.case-detail[data-detail="…"]` panel in `index.html`.
  Keep result figures exactly as documented in the CV.
- **Side B:** story, timeline, education, capabilities, tools and
  contact blocks are all in the `#sideB` section of `index.html`.
- **Cassette label text:** edit `.cassette-label` in `index.html`.
- **Metrics animation:** numbers live in `data-count` attributes on
  `.counter` spans inside the drawer panels.

## Accuracy notes

- Track 07 (THE CITY, UNFILTERED) is an independent speculative
  concept for Simple Energy — labelled as such everywhere it appears.
  It is not work commissioned or executed by Simple Energy.
- Visuals marked “reconstructed” are editorial mockups built for this
  portfolio; original internal/confidential assets are not shown.
- Event work is described as marketing/promotion/coordination, not
  event production. No results are invented for campaigns where the
  source material provides none.
