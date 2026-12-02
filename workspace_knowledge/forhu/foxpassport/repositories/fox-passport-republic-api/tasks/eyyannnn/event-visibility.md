---
title: Public or private events (api#547)
status: done
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Public or private events (api#547)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge, after api#542)
- **Done so far:**
  - Table, routes and limits; 12 tests; build, validate, validate:rbac and lint pass; migration matches the schema (eyyannnn, 2026-12-01)
  - Full suite 256 files, 3509 tests passed (one timeout in an earlier run); PR [api#548](https://github.com/FORHU/fox-passport-republic-api/pull/548) → `staging`, linked, CI passed, trial merges clean (eyyannnn, 2026-12-01)
- **Next steps:**
  1. Review of api#548, merge after api#542; run the migration first.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/event-visibility` (from `origin/staging` `f4ef94f` with api#542 merged in, pushed, clean)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#547` (https://github.com/FORHU/fox-passport-republic-api/issues/547), board status `Dev - Done`
- **Blockers and open questions:** merge after api#542. Showing events publicly needs the team's agreement (api#478).
- **Last verified:** 2026-12-01

## Objective

The citizen who booked can store whether an event is private or should become public, without showing it to anyone.

## Affected repositories

- `fox-passport-republic-api`: booking, booking edit request, new booking-visibility module.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-01-event-visibility/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-01-event-visibility/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-01-event-visibility/diagrams.md)
