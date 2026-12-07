---
title: Match requests take every record id (api#618)
status: done       # active until State is done, then archived
updated: 2026-12-07
created_by: rmValdez   # who created this task record
updated_by: []                  # everyone who changed it after it was created; add yourself, never remove anyone
owner: rmValdez        # who is working on it now; change it when someone takes over
---

# Match requests take every record id (api#618)

## Status and resume point

- **State:** done (PR #619 merged into `staging` 2026-12-07 06:25 UTC; #618 closed, `Dev - Done`)
- **Done so far:**
  - Found by the mobile#534 live check against a local API (rmValdez, 2026-12-07); issue api#618 created under epic api#517. A second finding (no `paid` history step) was dropped: the hourly sweep (`match-request-sweep.job.ts`, minute 25) records it; the check read the history before it ran (rmValdez, 2026-12-07).
  - Fix and test written on `fix/match-request-ids` (uncommitted): `recordId` rule in `match-request.controller.ts`, `tests/match-request.ids.spec.ts` 4 passed; `validate`, `validate:rbac`, `lint` (0 errors, 6 pre-existing warnings), `build` passed (rmValdez, 2026-12-07).
  - Full `pnpm test`: 294 files, 4,017 tests passed. Live on a local API from this branch: a request to the sign-up Foxer `mr534-foxer@mr-test.local` → `awaiting_foxer`; unknown `foxerId` → 404 `Foxer not found` (rmValdez, 2026-12-07).
  - Commit `2207be4` pushed; [PR api#619](https://github.com/FORHU/fox-passport-republic-api/pull/619) to `staging` (`Closes #618`), CI `Lint, Build & Test` and Vercel passed (rmValdez, 2026-12-07).
- **Next steps:**
  1. After the next release: send a request to a sign-up Event Foxer on the dev site.
  2. Follow-up, not in #618: `booking/attendee.controller.ts` validates `userId` as a UUID too.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/match-request-ids` from `origin/staging` `c41f062`, pushed, clean; PR #619 merged into `staging`, branch kept.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#618` (https://github.com/FORHU/fox-passport-republic-api/issues/618), closed (merged to staging), board status `Dev - Done`. Epic api#517.
- **Blockers and open questions:** none. Follow-up: `booking/attendee.controller.ts` validates `userId` as a UUID too (same bug class, not in this issue).
- **Last verified:** 2026-12-07

## Objective

Let match requests reach every Event Foxer, whatever made their account, and take seeded records' own ids.

## Affected repositories

- `fox-passport-republic-api`: request validation.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-07-match-request-ids/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-07-match-request-ids/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-07-match-request-ids/diagrams.md)

## Requirements

- **In scope:** `foxerId`, `templateId`, `venueId`, `placeId`, quotation `listingId` on `/v1/match-requests`.
- **Out of scope:** other endpoints' `.uuid()` checks; Better Auth id format.

## Implementation notes

## QA outcomes

- 2026-12-07: five checks passed (see Status); live recheck on a local API passed.

## Known limitations
