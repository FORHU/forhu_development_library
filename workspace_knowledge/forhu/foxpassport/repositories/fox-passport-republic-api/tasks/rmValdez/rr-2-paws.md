---
title: RR-2 Paws (Top rated by star rating, Foxer card fields)
status: archived
updated: 2026-11-11
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# RR-2 Paws (Top rated by star rating, Foxer card fields)

## Status and resume point

- **State:** done
- **Done so far:**
  - Branch `feat/rr-2-paws` from `origin/staging` `8ac2413`; api#299 moved to `In progress` on board #29. (rmValdez, 2026-11-11)
  - A1 and A2 (`799ba2c`), pushed; [api PR #312](https://github.com/FORHU/fox-passport-republic-api/pull/312) open to `staging` (`Part of #299`). Top rated ranks by `pawsRankingScore` (Bayesian), ties on completed bookings; `LEADERBOARD_PAWS_PRIOR` (5) and `LEADERBOARD_TOP_RATED_MIN_BOOKINGS` (3) in `config.ts`, env-backed until RR-8. Rows and the public reputation gain `paws`, `foxerSince`, `isVerified` (plus the existing `reviewCount`, `completedBookings`); `rankTitle` removed from Foxer rows (clients cope); `starRating` kept. `FoxerOperationalMetrics.avgRating` added; Trust untouched (Ian's D8). (rmValdez, 2026-11-11)
    - Checks: validate, validate:rbac, lint, build pass; test 149 files, 1927 passed; one teardown log error from `booking.settle-for-review.spec.ts` (unrelated; clean on its own twice).
  - Merged `origin/staging` into the branch (`5c6bc63`): one conflict in `leaderboard.service.ts` with Ian's #308 (citizen board removed). Kept both sides: his removal and this branch's Paws helper. Dropped the now-unused imports. Checks after: validate, validate:rbac, lint, build pass; test 154 files, 1973 passed. Pushed. (rmValdez, 2026-11-11)
  - api PR #312 merged to `staging` 2026-11-11 08:26 UTC. (rmValdez, 2026-11-11)
  - A3 on `feat/rr-2-specialty-filter` (from `staging` `b0e6684`), `a315093`, pushed; [api PR #323](https://github.com/FORHU/fox-passport-republic-api/pull/323) open (`Closes #299`). `GET /leaderboard/foxers?specialty=<slug>`, matched as search does (RR-3); in the cache key; echoed in the response. New `leaderboard-specialty.integration.test.ts`. Checks: validate, validate:rbac, lint, build pass; test 158 files, 1990 passed. (rmValdez, 2026-11-11)
  - api PR #323 merged to `staging` 09:02 UTC and released to `main` in #325 (09:32 UTC); api#299 closed as completed, board `Dev - Done`. A1 to A3 done; checks and CI passed on every PR. (rmValdez, 2026-11-11)
- **Next steps:** none. Follow-ups, outside this task: remove the uncalled `RewardService.calculateRank`; move the two leaderboard settings from the environment to the database when RR-8 adds admin settings.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `feat/rr-2-paws` (PR #312, merged); `feat/rr-2-specialty-filter` (PR #323, open)
- **PR mode:** `auto` (none recorded; default) (visibility: `ready`)
- **Issues:** `fox-passport-republic-api#299` (https://github.com/FORHU/fox-passport-republic-api/issues/299), closed (merged to staging), board status `Dev - Done`; PRs #312 and #323 merged, released in #322 and #325
- **Blockers and open questions:** none. The `leaderboard.service.ts` overlap with Ian's #308 is resolved.
- **Last verified:** 2026-11-11 (issue state, board status and PR merges checked with `gh`)

`done` means the acceptance criteria are met and the required verification was performed. If
implementation is finished but checks remain, the task stays `in progress` or `blocked`.

## Objective

Paws from the [rewards spec](../../../../requirements/xp-and-coins.md) section 7: Top rated ranks by the Bayesian star rating, and Foxer rows and profiles carry the card fields. Deliverables A1 to A3 in [deliverables.md](../../../../deliverables/2026-11-11-rewards-revision/deliverables.md).

## Affected repositories

- `fox-passport-republic-api`: leaderboard, Foxer Score metrics, public Foxer reputation, config

## Requirements

- **In scope:** A1, A2, A3.
- **Out of scope:** the Foxer Score's Trust part (RR-1 D8), specialties themselves (RR-3), the admin settings screens (RR-8), client screens (RR-4 J3, RR-5 E2).

## Acceptance criteria

From api#299: 4.9 from 100 reviews ranks above 5.0 from 1; Foxers below the minimum completed bookings don't appear in Top rated; `paws`, `reviewCount`, `completedBookings`, `foxerSince`, `isVerified` returned with these names and types; `pnpm validate`, `validate:rbac`, `lint`, `test` and `build` pass.

## Testing requirements

The five API checks, reported as passed, failed, pre-existing or blocked; `pnpm test` against a real `_test` database.
