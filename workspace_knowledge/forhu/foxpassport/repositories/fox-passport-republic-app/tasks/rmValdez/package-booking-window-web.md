---
title: Priority and public booking dates on packages, web (app#538)
status: active     # active until State is done, then archived
updated: 2026-12-11
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Priority and public booking dates on packages, web (app#538)

## Status and resume point

- **State:** in progress (PR open, waiting for review; not merged)
- **IDE:** Claude Code (own task, follow-up of api#675).
- **Done so far:**
  - Issue created after the owner's review (consistent web/mobile behaviour, API-defined identity verification only, boundary and stale-state tests, packages only); board `To-Do` (rmValdez, 2026-12-11).
  - Built on `feat/package-builder-contents` (app#469) in worktree `active_workspace/_wt-app-538`, branch `feat/package-booking-window`, commit `99d60ec4` (rmValdez, 2026-12-11):
    - Builder: `BookingWindowFields` in `EventDetailsForm` (create and edit pages); store `priorityOpenAt` / `publicOpenAt` (persisted); sent on draft save, publish and the edit page's save; the edit page loads each package's own dates (`useHostEventEdit`), checked that `GET /event-templates?ownerId` returns them.
    - Package page: `useBookingOpening` in `EventBookingSidebar` (desktop and sticky bar) and `MobileEventDetail`: notice and Reserve disabled until open for the viewer; computed after mount (no hydration mismatch). Verified = `user.identityVerifiedAt` only.
    - Rule and wording in `src/features/event/utils/bookingWindow.ts`, the same as mobile#646 and the API. Refusals keep the API's message (existing booking-page toast).
    - Retired `early_bird` / `priority_access` removed from `passportData.ts`.
  - Checks on `99d60ec4`: validate, type-check, lint (0 errors, 85 warnings as the base), test (269 files; permissions parity against the API's `staging` list via `API_REPO_DIR`, the local API clone is on an old branch), build: all passed. New tests: `src/__tests__/event/bookingWindow.test.ts`, `bookingWindowUi.test.tsx` (22).
  - [PR app#541](https://github.com/FORHU/fox-passport-republic-app/pull/541) opened, **stacked**: base `feat/package-builder-contents` (app#469, [PR app#540](https://github.com/FORHU/fox-passport-republic-app/pull/540)) so its diff is only app#538. CI: BLOCKED (expected checks missing): `ci.yml` runs only on PRs into `main` / `staging`, so it runs once app#541 is retargeted. Base app#540 CI `Lint, Build & Test` passed (rmValdez, 2026-12-11).
- **Next steps:**
  1. Owner reviews PR app#541 (after or with app#540).
  2. When app#540 merges: rebase `feat/package-booking-window` onto `origin/staging`, retarget app#541 to `staging`, rerun the five checks and CI.
  3. After merge and release to dev: check a package with both dates as a verified and an unverified Citizen.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `feat/package-booking-window` (`99d60ec4`, pushed, clean) in `active_workspace/_wt-app-538`.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#538` (https://github.com/FORHU/fox-passport-republic-app/issues/538), board `In progress`. Follows api#675; mobile counterpart mobile#646.
- **Blockers and open questions:** depends on app#540 merging first.
- **Last verified:** 2026-12-11

## Objective

Event Foxers set a package's priority (verified Citizens) and public opening dates in the builder; Citizens see on the package page when booking opens for them, with Reserve held back until then. The API remains the authority.

## Affected repositories

- `fox-passport-republic-app`

## Deliverables & Architecture Reference

Design and rules: [api#675 deliverables](../../../../deliverables/rmValdez/2026-12-11-priority-booking-window/architecture.md) (no separate package: this implements the existing API contract).
