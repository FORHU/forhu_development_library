---
title: Maps page venue list stops jumping to the top (app#363)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Maps page venue list stops jumping to the top (app#363)

## Status and resume point

- **State:** done (merged into `staging`: `app#374` (2026-11-23); archived by rmValdez, 2026-12-10)
- **Done so far:** Linked app#363 (assigned to As3l) and moved it from `To-Do` to `In progress` on the board. Created `fix/maps-venue-list-scroll-reset` from `origin/staging` at `b46c6fd3`. The clone was on `feat/reset-password-visibility-toggle` (clean tree), which was left as it was. (As3l, 2026-11-20)
- Implemented per deliverables.md (scope revised by As3l: manual Prev/Next only, no infinite scroll):
  - removed the auto-pagination sentinel;
  - `VenuesMap` reports `reason` (`user`/`selection`/`resize`) and the page refetches the list only on `user`;
  - added `listQueryRef` for searched-location paging and a stale-page guard;
  - near-me paging is sliced on the client;
  - mobile scroll is restored.
  
  Added `VenuesMapPageClient.test.tsx` (6 tests). (As3l, 2026-11-20)
- Checks:
  - type-check, lint (0 errors) and validate passed;
  - the new tests passed;
  - full `pnpm test` has one unrelated failure (`src/__tests__/data/permissions.test.ts`, which compares the app's list against the local API clone: 31 vs 30 entries);
  - local `pnpm build` compiled and generated every route, then exited 1 on Next.js's own security-version check (unrelated).
  
  `/code-reviewer`: pass. (As3l, 2026-11-20)
- Committed `5448fd59`, pushed, and opened PR #374 to `staging`, linked to #363 via `addCloseIssueReferences`. CI passed. (As3l, 2026-11-20)
- **Next steps:** 1. Browser check at desktop and phone widths (acceptance criteria in deliverables.md). 2. The lead reviews and merges PR #374 (manual).
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/maps-venue-list-scroll-reset` (from `origin/staging` at `b46c6fd3`), pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/374, Open (Awaiting review), CI pass (Lint, Build & Test, 4m14s).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#363` (https://github.com/FORHU/fox-passport-republic-app/issues/363), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

On `/venues/map`, the Available Venues list keeps its scroll position. Pages change only when the user clicks Previous or Next. Selecting a venue, the map moving to a selected venue, resizing, and switching between map and list don't reset the list. Near Me and a searched location page through the right results.

## Affected repositories

- `fox-passport-republic-app`:
  - `src/features/venue/components/VenuesMapPageClient.tsx`
  - `src/shared/components/ui/VenuesMap.tsx`
  - new test `src/features/venue/components/__tests__/VenuesMapPageClient.test.tsx`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-20-maps-venue-list-scroll-reset/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-20-maps-venue-list-scroll-reset/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-20-maps-venue-list-scroll-reset/diagrams.md)

## Requirements

- **In scope:**
  - Remove auto-pagination.
  - Keep manual Previous/Next.
  - Selection and resize camera moves no longer refetch the list.
  - Keep the list's scroll position when switching views on mobile.
  - Near Me and searched-location pagination load the right results.
- **Out of scope:**
  - The API (`GET /venues` by viewport and `GET /venues/near` are unchanged).
  - A pan or zoom by the user still loads page 1 of the new area (expected).

## Acceptance criteria

See [deliverables.md](../../../../deliverables/As3l/2026-11-20-maps-venue-list-scroll-reset/deliverables.md#acceptance-criteria).
