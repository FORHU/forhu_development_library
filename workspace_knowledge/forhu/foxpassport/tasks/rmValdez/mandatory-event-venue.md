---
title: Every event has an assigned venue (epic api#477)
status: active     # active until State is done, then archived
updated: 2026-11-25
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Every event has an assigned venue (epic api#477)

## Status and resume point

- **State:** in progress (audit of code done; api#478 on the staging site; seed data api#480 in review)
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
- **Next steps:**
  1. rmValdez runs `audit.sql`, then `pnpm seed:venues` (dry run first), on the shared staging database (api#479). api#504 must not reach `main` before this.
  2. Ask eyyannnn about api#426 and epic api#458; then mark api#504 ready and merge it.
  3. Decide how a Foxer adds a venue to a match request with no package (it can't be accepted now).
  4. app#427, then api#482.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/approved-events-admin-only` from `staging` `7d8bef4` (merged, kept); `fix/seed-event-venues` from `staging` `06b1906` (pushed, clean).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** epic `fox-passport-republic-api#477` (`In progress`); `#478` closed (`Merged at staging`); `#480` closed (`Merged at staging`); `#498`, `#500` closed (`Merged at staging`); `#479`, `#481`, `#482` and `fox-passport-republic-app#427` (`To-Do`).
- **Blockers and open questions:** the staging database audit and the four decisions block everything after api#480. `foxpassport.com` expired 2026-11-25; rmValdez chose to leave it for now.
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
