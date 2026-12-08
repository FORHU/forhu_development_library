---
title: Design Custom Experience starts from the package, sends by email (app#467)
status: active     # active until State is done, then archived
updated: 2026-12-08
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Design Custom Experience starts from the package, sends by email (app#467)

## Status and resume point

- **State:** in progress (PR app#503 open to `staging`, awaiting CI and review)
- **Done so far:**
  - Decision (rmValdez, 2026-12-08): Citizens **may** choose providers (optional, but they must be able to); they can add or request things outside the app **by email**.
  - Found the modal was a mock: "Request Booking" waited 2 s and showed "Request Launched! … sent to the creators" without sending anything; estimate was `venuePrice × 2` ("Venue Base, 2 Nights"); it didn't know its package (rmValdez, 2026-12-08).
  - Rebuilt on `feat/custom-experience-providers`: package items preselected, its providers chosen and marked "In this package"; "See services (n)" per provider; "This event needs" chips + tab dots; optional-choice copy; request as a `mailto:support@foxpassport.com` email (package, providers or "the Event Foxer can choose", added, left out, notes); honest "Finish in your email… nothing booked or charged" screen; estimate = package + added. Logic in `customExperience.ts`; data hook keeps owner and category. Tests 6/6; `pnpm test` 1,674 passed; validate passed; ESLint 0 errors; tsc no errors in `src`. Browser: local build against dev listings via a temporary preview page (deleted, not committed). [PR app#503](https://github.com/FORHU/fox-passport-republic-app/pull/503) (`Closes #467`); board `In progress` (rmValdez, 2026-12-08).
- **Next steps:**
  1. Check CI; owner review and merge (manual). PR app#500 also edits `EventDetailView.tsx` (different lines); merge either first, the other may need `staging` merged in.
  2. Optional follow-ups: in-app request instead of email; notes box on phones.
  3. Note the decision on issue app#467 if rmValdez wants a comment there (it's in the PR).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `feat/custom-experience-providers`, pushed, clean.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#467` (https://github.com/FORHU/fox-passport-republic-app/issues/467), board status `In progress`; parent app#465.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-08

## Affected repositories

- `fox-passport-republic-app`

## Deliverables & Architecture Reference

Design in the PR description; shares the event-page package with [event-package-contents](../../../../deliverables/rmValdez/2026-12-08-event-package-contents/architecture.md) (app#465 family).
