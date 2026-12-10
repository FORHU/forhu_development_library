---
title: Journey card step indicator moved off the photo (app#377)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Journey card step indicator moved off the photo (app#377)

## Status and resume point

- **State:** done (merged into `staging`: `app#381` (2026-11-23); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Linked app#377 (assigned to As3l) and moved it from `To-Do` to `In progress` on the board. (As3l, 2026-11-20)
  - Created `fix/journey-step-indicator-placement` from `origin/staging` at `b46c6fd3`. The clone was on `fix/bookings-calendar-month-grid` (clean tree), which was left as it was. (As3l, 2026-11-20)
  - Implemented per deliverables.md:
    - moved the step pill into a header row above the photo, with five progress segments;
    - shrank the photo by the row's height, with a 9rem floor;
    - updated `pinPad` to match.
    
    (As3l, 2026-11-20)
- **Checks:**
  - Passed: `pnpm type-check`, `pnpm exec eslint` on the file.
  - No tests: there are no landing tests.
  - Skipped (localized markup change): validate, build, full test.
  - Browser check with Playwright against the dev server: light and dark themes at 1440×900, 1366×768, 768×1024, 375×667 and 390×844. No overflow, and the row stays below the site header.
  - Seen during the browser check, unrelated: a hydration mismatch on `PlaneGlyph`'s colour in the light theme.
  
  (As3l, 2026-11-20)
- Committed `b30c8e26`, pushed, and opened PR #381 to `staging`, linked to #377 via `addCloseIssueReferences`. CI passed. (As3l, 2026-11-20)
- **Next steps:** The lead reviews and merges PR #381 (manual).
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/journey-step-indicator-placement` (from `origin/staging` at `b46c6fd3`), pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/381, Open (Awaiting review), CI pass (Lint, Build & Test, 4m11s).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#377` (https://github.com/FORHU/fox-passport-republic-app/issues/377), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

On the landing page's journey cards, the "Step N of 5" indicator sits outside the photo carousel, so it reads as process progress rather than a slideshow control. Spacing, hierarchy and responsiveness are kept.

## Affected repositories

- `fox-passport-republic-app`: `src/features/landing/journey/JourneyHero.tsx`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-20-journey-step-indicator-placement/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-20-journey-step-indicator-placement/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-20-journey-step-indicator-placement/diagrams.md)

## Requirements

- **In scope:**
  - Move the step indicator off the photo.
  - Make it read as process steps.
  - Keep the card's height plan (`pinPad`) accurate.
  - Responsive at phone, tablet and desktop sizes.
- **Out of scope:**
  - The feature tiles around the card.
  - The bottom stepper (the "On the night" labels).
  - The `PlaneGlyph` hydration warning.

## Acceptance criteria

See [deliverables.md](../../../../deliverables/As3l/2026-11-20-journey-step-indicator-placement/deliverables.md#acceptance-criteria).
