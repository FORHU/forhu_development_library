---
title: Every event has an assigned venue (epic api#477)
status: archived     # active until State is done, then archived
updated: 2026-12-02
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Every event has an assigned venue (epic api#477)

## Status and resume point

- **State:** done (all tickets closed; api#482 delivered to `main` in api#558 and closed; epic api#477 closed 2026-12-02; constraints verified on `foxpassport_dev`, cards `To QA`)
- **Done so far:**
  - Rule recorded, code and local data audited, epic and six tickets created (rmValdez, 2026-11-25).
  - api#478 implemented on `fix/approved-events-admin-only` with tests (rmValdez, 2026-11-25).
  - api#483 merged, delivered by api#485; signed-out `GET /event-requests` on dev answers 401; #478 closed (rmValdez, 2026-11-25).
  - api#480 (seed data only) implemented on `fix/seed-event-venues`, all checks pass, PR open (rmValdez, 2026-11-25).
  - api#489 (api#480) merged to `staging`; #480 closed; local database seeded, backup at `~/foxpassportrepublic-backup-2026-11-25.sql` (rmValdez, 2026-11-25).
  - rmValdez accepted the four recommendations (2026-11-25): block booking a package without a venue but keep it visible; a person confirms each real record; no `events.venueId` column yet; a venue before a Foxer accepts a match.
  - api#500 (7 wrong-city packages, `pnpm seed:venues` script) and api#498 (owner fields in public listings, PR api#499) implemented, PRs open (rmValdez, 2026-11-25).
  - api#499 and api#502 merged and delivered (api#497); #498 and #500 closed (rmValdez, 2026-11-25).
  - api#481 implemented on `feat/event-venue-required`, all checks pass, draft PR api#504 (rmValdez, 2026-11-25).
  - api#479 audit run on the shared `foxpassport_dev` (read-only, via the API clone's `.env`): seeded data lacks venues (78 of 88 published seed packages, 110 seed events, 19 seed stamps); 0 published packages with an unavailable venue. Real records without a venue: 3 draft packages (`6d4fd1c8…`, `92ce4d85…`, `a9e73427…`; drafts may have none, they can't be submitted) and 3 cancelled events (`4d69d84e…`, `c726d9ee…`, `27ad5813…`; ended, nothing to book). `pnpm seed:venues` dry run: 78/110/19 → 0/0/0, 8 sample venues created, 7 package lines moved to their own city, users unchanged (170), rolled back (rmValdez, 2026-11-26).
  - Backup of `venues`, `event_template_venues`, `event_venue_transactions`, `passport_stamps` at `~/foxpassport_dev-venues-backup-2026-11-26.sql` (rmValdez's machine); `SEED_VENUES_APPLY=foxpassport_dev pnpm seed:venues` applied: 78/110/19 → 0/0/0; audit re-run confirms; api#479 closed, board `Dev - Done` (rmValdez, 2026-11-26).
  - api#504, app#440 and mobile#528 merged to `staging`; api#481 and app#427 closed, board `Merged at staging` (rmValdez, 2026-11-26).
  - api#482 implemented: stamp `venueId` NOT NULL, RESTRICT on stamp and package-line venue FKs, hand-written migration `20261126120000_venue_rule_constraints` (fills only from the booking's approved venue, else stops), user deletion refused with 409 `VENUE_IN_USE` (rmValdez chose "block"). Migration replayed + empty diff; 3293 tests pass; PR #509 CI green (rmValdez, 2026-11-26).
  - Decisions of 2026-11-26 recorded in [places-match-requests-stamps.md](../../requirements/places-match-requests-stamps.md); api#509 back to draft (on hold). Independent tasks: api#511 created, PRs api#512 and mobile#532; `CONTEXT.md` PR api#513; rebase comment on api#426. Found: direct venue bookings are live on web (decision says keep disabled; Q1) (rmValdez, 2026-11-26).
  - api#512, mobile#532 and api#513 merged to `staging`; api#511 closed, `Merged at staging` (rmValdez, 2026-11-26).
- **Next steps:**
  1. api#515 merged to `staging` 2026-11-26 (stamp venue optional again; deletion protection kept).
  2. #482 and this epic close only when api#522 (stamps per experience at a Venue or Place) is merged and verified; the Place work continues in [experiences-venue-or-place.md](experiences-venue-or-place.md) (epic api#517).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `feat/venue-db-constraints` (PR #509, draft, on hold); earlier `feat/event-venue-required` from `staging` `bd51168` (pushed, clean, PR #504, ready for review); earlier branches merged and kept.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** epic `fox-passport-republic-api#477` (`In progress`); `#482` open, PR #509 (CI green); `#478`, `#480`, `#481`, `#498`, `#500` and `fox-passport-republic-app#427` closed (merged to staging, `Merged at staging`); `#479` closed (`Dev - Done`).
- **Blockers and open questions:** none for api#482. Place design (who approves, what it stores, public display); api#509 on hold until then. Match-request issues drafted, not created (to include Place).
- **Last verified:** 2026-11-25

## Objective

Enforce the [event venue rule](../../requirements/event-venue-rule.md) in the API, database, seed data, web and mobile.

## Affected repositories

- `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-11-25-mandatory-event-venue/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-11-25-mandatory-event-venue/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-11-25-mandatory-event-venue/diagrams.md)
- **Dev audit:** [`audit.sql`](../../deliverables/rmValdez/2026-11-25-mandatory-event-venue/audit.sql)

## Acceptance criteria

As on epic api#477 and each ticket.
