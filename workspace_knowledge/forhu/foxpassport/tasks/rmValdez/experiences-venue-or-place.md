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

- **State:** in progress (phases 0–2 merged to `staging`; phase 3: api#522 implemented on `feat/place-stamps`, uncommitted, database tests and migration not yet run)
- **Done so far:**
  - Product decisions recorded and architecture approved (rmValdez, 2026-11-26): [requirements](../../requirements/places-match-requests-stamps.md), [architecture](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/architecture.md).
  - Phase 0: `CONTEXT.md` (api#513, corrected by api#516); venue deletion protection (api#509 merged; api#515 makes the stamp venue optional again); both migrations applied to the local and shared staging databases; epic api#517 and 14 issues created (rmValdez, 2026-11-26).
  - **api#522 implemented, uncommitted** on `feat/place-stamps` (fast-forwarded to `staging` `8269225`): stamp gets `eventId`, `placeId`, `locationType` (`StampLocationType` venue/place), `locationName`/`locationCity` snapshot; unique (`passportId`, `eventId`); CHECK exactly one of Venue/Place matching the type; Place and Event FKs RESTRICT. Hand-written migration `20261201100000_stamp_per_experience` (nullable, backfill from booking/event/venue/place, stops without deleting on a stamp with no location or a duplicate Citizen/event pair, then constraints; down steps in its header). `issueStamp(bookingId, { byReview })` stamps only a checked-in, `completed`, unrefunded booking; `settleForReview` passes `byReview: true` (payout and XP kept, no stamp); a completion without check-in no longer stamps; a lost unique race is ignored. Public profile and feed stamp selects return the new fields; seeder writes them. Tests: new `tests/passport.issue-stamp.spec.ts` (unit) and `tests/stamp-per-experience.integration.test.ts`; fixtures updated in milestone, venue-constraints, venue-required, settle-for-review specs. Checks: `tsc` pass, `validate` pass, `validate:rbac` pass, `lint` pass (0 errors, 6 earlier warnings), `build` pass, the 2 unit specs pass (14 tests); full `pnpm test` **blocked**: no `.env.test.local` on this machine (the suite would fall back to `foxpassport_dev_test` on the shared server); the local test database `foxpassportrepublic_test` (`local_postgres`, port 5433) exists and is at `20261127140000` (rmValdez, 2026-12-01).
  - Seeded activity: left to api#524's shared check (marked in `issueStamp`).
- **Next steps:**
  1. Create `active_workspace/fox-passport-republic-api/.env.test.local` with `DATABASE_URL=postgres://<user>:<password>@localhost:5433/foxpassportrepublic_test` (from `local_postgres`); `DATABASE_URL=<that> pnpm exec prisma migrate deploy`; then `pnpm test`, fix failures; `/code-reviewer`; commit and open the PR to `staging` (`Closes #522`; #482 and epic #477 close after it is verified).
  2. Before the shared staging database: count stamps without a location and duplicate Citizen/event pairs on `foxpassport_dev` (read-only), back up `passport_stamps`, apply.
  3. Then api#523 milestones and api#524 seed marker.
  4. Phases 4–7 ([plan](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/deliverables.md)).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `feat/place-stamps` (checked out, at `staging` `8269225`, api#522 work uncommitted; origin still at `eb22d0b`).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** epic `fox-passport-republic-api#517` (https://github.com/FORHU/fox-passport-republic-api/issues/517) and children api#518–#521 closed (merged to staging, `Merged at staging`); api#522 `In progress`; api#523–#527, app#444–#445, mobile#533–#534 `To-Do`.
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
