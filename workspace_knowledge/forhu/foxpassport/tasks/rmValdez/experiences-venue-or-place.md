---
title: Experiences at a Venue or a Place (epic api#517)
status: active     # active until State is done, then archived
updated: 2026-12-01
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Experiences at a Venue or a Place (epic api#517)

## Status and resume point

- **State:** in progress (phases 0–2 merged to `staging`; phase 3: api#522 merged to `staging` (PR api#541), not yet on `main` or the shared database; api#523 (PR api#544) and api#524 (PR api#555) merged to `staging`; phase 3 code complete, shared-database steps left)
- **Done so far:**
  - Product decisions recorded and architecture approved (rmValdez, 2026-11-26): [requirements](../../requirements/places-match-requests-stamps.md), [architecture](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/architecture.md).
  - Phase 0: `CONTEXT.md` (api#513, corrected by api#516); venue deletion protection (api#509 merged; api#515 makes the stamp venue optional again); both migrations applied to the local and shared staging databases; epic api#517 and 14 issues created (rmValdez, 2026-11-26).
  - **api#522 implemented, uncommitted** on `feat/place-stamps` (fast-forwarded to `staging` `8269225`): stamp gets `eventId`, `placeId`, `locationType` (`StampLocationType` venue/place), `locationName`/`locationCity` snapshot; unique (`passportId`, `eventId`); CHECK exactly one of Venue/Place matching the type; Place and Event FKs RESTRICT. Hand-written migration `20261201100000_stamp_per_experience` (nullable, backfill from booking/event/venue/place, stops without deleting on a stamp with no location or a duplicate Citizen/event pair, then constraints; down steps in its header). `issueStamp(bookingId, { byReview })` stamps only a checked-in, `completed`, unrefunded booking; `settleForReview` passes `byReview: true` (payout and XP kept, no stamp); a completion without check-in no longer stamps; a lost unique race is ignored. Public profile and feed stamp selects return the new fields; seeder writes them. Tests: new `tests/passport.issue-stamp.spec.ts` (unit) and `tests/stamp-per-experience.integration.test.ts`; fixtures updated in milestone, venue-constraints, venue-required, settle-for-review specs. Checks: `tsc` pass, `validate` pass, `validate:rbac` pass, `lint` pass (0 errors, 6 earlier warnings), `build` pass, the 2 unit specs pass (14 tests); full `pnpm test` **blocked**: no `.env.test.local` on this machine (the suite would fall back to `foxpassport_dev_test` on the shared server); the local test database `foxpassportrepublic_test` (`local_postgres`, port 5433) exists and is at `20261127140000` (rmValdez, 2026-12-01).
  - Seeded activity: left to api#524's shared check (marked in `issueStamp`).
  - Code review found held Tokens (milestones, challenges) treated "has its own stamp" as attended, which one-stamp-per-event would break for a second booking and for admin-reviewed ones; fixed: attended = checked in or stamped (`milestone.repository.ts`), with a test (rmValdez, 2026-12-01).
  - `.env.test.local` created (gitignored) for `foxpassportrepublic_test`; migration applied locally, `prisma migrate diff` empty; `pnpm test` 3474/3475 (the failure, `favorite.integration.test.ts` race test, is intermittent and untouched: 3 reruns pass); validate, rbac, lint, build pass. Committed `4a8227b`, [PR api#541](https://github.com/FORHU/fox-passport-republic-api/pull/541) to `staging` (`Closes #522`), CI passing (rmValdez, 2026-12-01).
  - PR api#541 merged to `staging` by rmValdez (04:21 UTC); api#522 closed, board `Dev - Done` (rmValdez, 2026-12-01).
  - **api#523** on `feat/place-milestones` (`f25691f`), [PR api#544](https://github.com/FORHU/fox-passport-republic-api/pull/544) "Part of #523": cities count the stamp's `locationCity` at Venues and Places (case/spacing-insensitive, shared `src/utils/stamp-cities.ts`, also used by achievements); venues = Venues only (seeded name becomes "Commercial venues visited"); new `places` counter and `private_places` milestone (tiers 1/5/10/25/50, 0 Tokens until an admin sets them). Migrations `20261201110000_milestone_places_counter` (enum value alone) and `20261201110100_private_places_milestone`. Checks: validate, rbac, lint, build pass; `pnpm test` 3489/3489; CI passing. #523 stays open for its seeded-exclusion criterion (api#524). Mobile shows a plain number for the new counter until phase 6 labels it. Migrations also applied to rmValdez's local `foxpassportrepublic` database (rmValdez, 2026-12-01).
  - **api#524** on `feat/seed-marker` (`f13aaa5`, pushed, stacked on `feat/place-milestones` because PR #544 was still open): `isSeed` on User, Venue, EventTemplate ("package"), Event, Booking; migration `20261201120000_seed_marker` marks `seed-` ids only, never users; `withSeedMarker` marks what the seeders create; `pnpm seed:mark-users` (dry run by default) marks existing seeded accounts, leaving any with app-made bookings for a person to check. One rule (`src/utils/seed-activity.ts`, `SeedRepo.isRealActivity`): no Tokens (`RewardService.grant`), stamps or badges; excluded from milestones, achievements, Foxer score, leaderboard, organizer analytics and admin booking totals. Checks: validate, rbac, lint (0 errors), build pass; `pnpm test` 3503/3503. Local `foxpassportrepublic` migrated; mark-users dry run: 153 candidates, 153 would be marked, rolled back (rmValdez, 2026-12-01).
  - PRs api#544 and api#555 merged to `staging` by rmValdez (09:36 UTC); api#523 and api#524 closed, board `Dev - Done`. `staging` also gained eyyannnn's api#548 migration `20261201120000_booking_public_listing` (same timestamp as `..._seed_marker`; independent, applies first by name) (rmValdez, 2026-12-01).
- **Next steps:**
  1. Before the next delivery to `main`: on `foxpassport_dev` (read-only) count stamps without a location and duplicate Citizen/event pairs, back up `passport_stamps`; after the deploy, dry-run `pnpm seed:mark-users` there and have a person check the list before applying (QA accounts on `@example.com`/`@foxers.ph` stop earning rewards and leave the leaderboard once marked).
  2. #482 and epic #477 close once api#522 is verified on the shared database.
  3. Phases 4–7 ([plan](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/deliverables.md)).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `feat/seed-marker` (merged via PR #555, kept); `feat/place-milestones` (merged via PR #544, kept); `feat/place-stamps` (merged via PR #541, kept).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** epic `fox-passport-republic-api#517` (https://github.com/FORHU/fox-passport-republic-api/issues/517) and children api#518–#521 closed (merged to staging, `Merged at staging`); api#522 closed (merged to staging, `Dev - Done`); api#523, api#524 closed (merged to staging, `Dev - Done`); api#525–#527, app#444–#445, mobile#533–#534 `To-Do`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-01

## Objective

Every experience happens at a Venue or a Place; stamps are experience-based; match requests need acceptance before payment; Event Coordinator is a Provider specialty; seeded activity never earns rewards.

## Affected repositories

- `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/diagrams.md)
