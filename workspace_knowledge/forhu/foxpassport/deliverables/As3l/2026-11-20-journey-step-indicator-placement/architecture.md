---
title: Journey card step indicator moved off the photo (app#377) — architecture
status: active
updated: 2026-11-20
created_by: As3l
updated_by: []
---

# Journey card step indicator moved off the photo (app#377) — architecture

## How it works today

- The landing page's "How it works" journey (`src/features/landing/journey/JourneyHero.tsx`) shows one stop card per step, pinned to a place on the map.
- The card's photo area holds three overlays:
  - a `Step N of 5` pill (top left);
  - the photo carousel's play/pause and dots (top right);
  - the stop title and place (bottom).
- Because the pill sits on the photo next to the carousel dots, it reads as a carousel control.
- `pinPad(h, w)` estimates the card's height (`photo + 235`, `+60` below 640px wide) to decide how low the place sits on screen, so the card clears the site header. Its photo term mirrors the photo's CSS height (`22svh`, 7–14.5rem).

## Change (app only)

- **Step row.** The pill moves out of the photo into a header row at the top of the card, on the card's own surface:
  - `Step N of 5` in the accent label style (`text-accent`; the light theme already darkens it to `#4A6B10`);
  - a five-segment progress bar (`aria-hidden`), filled up to the current step.

  The segments are flat bars in the accent colour, unlike the carousel's white dots on black, so the two read differently.
- **Photo height.** The photo is shorter by the row's height: `h-[calc(22svh-2.25rem)] max-h-49 min-h-36`. On screens 818px or taller, the card's total height is unchanged. On shorter screens, the 9rem floor keeps room for a two-line title under the carousel controls.
- **Card estimate.** `pinPad` now counts the row and the new photo bounds: `card = 36 + clamp(h*0.22 - 36, 144, 196) + 235 (+60)`.

## Collisions and integration

- No open app PR touches `src/features/landing/journey/` (checked 7 open PRs on 2026-11-20).
- **Rendering, caching and auth:** none. This is a client-only layout change.
- **Pre-existing, unrelated:** the light theme logs a hydration mismatch on `PlaneGlyph`'s colour, which is chosen on the client. It also happens without this change, and the dark theme has none.

```mermaid
flowchart TB
  C[Stop card] --> R["Step row: Step N of 5 + 5 segments"]
  C --> P["Photo: carousel controls (top right), title + place (bottom)"]
  C --> B["Body: tagline, feature tiles, See packages, credit"]
  PP["pinPad(h, w)"] -. estimates height of .-> C
```
