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

- **State:** in progress (audit of code done; privacy fix api#478 live on dev)
- **Done so far:**
  - Rule recorded, code and local data audited, epic and six tickets created (rmValdez, 2026-11-25).
  - api#478 implemented on `fix/approved-events-admin-only` with tests (rmValdez, 2026-11-25).
  - api#483 merged, delivered by api#485; signed-out `GET /event-requests` on dev answers 401; #478 closed (rmValdez, 2026-11-25).
- **Next steps:**
  1. rmValdez runs `audit.sql` on the shared dev database (api#479) and answers the four decisions.
  2. rmValdez approves [seed-venue-draft.md](../../deliverables/rmValdez/2026-11-25-mandatory-event-venue/seed-venue-draft.md) (78 packages: 42 good, 23 acceptable, 13 with no suitable venue); then seed data (api#480), API enforcement (api#481; coordinate with eyyannnn on api#426 and epic api#458), web and mobile (app#427), constraints (api#482).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/approved-events-admin-only` from `staging` `7d8bef4` (merged, kept).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** epic `fox-passport-republic-api#477` (`To-Do`); `#478` closed (`Merged at staging`); `#479` to `#482` and `fox-passport-republic-app#427` (`To-Do`).
- **Blockers and open questions:** the dev audit and the four decisions block everything after api#478.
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
