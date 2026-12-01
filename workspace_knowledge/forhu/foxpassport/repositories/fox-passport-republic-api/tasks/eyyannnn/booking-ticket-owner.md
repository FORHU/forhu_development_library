---
title: A booking's ticket is for the citizen who booked (api#552)
status: done
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# A booking's ticket is for the citizen who booked (api#552)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - 9 HTTP tests (8 fail without the change); build, validate, validate:rbac and lint pass. Full suite 257 files, 3519 tests passed (eyyannnn, 2026-12-01)
  - PR [api#554](https://github.com/FORHU/fox-passport-republic-api/pull/554) → `staging`, linked, CI passed (eyyannnn, 2026-12-01)
- **Next steps:**
  1. Review of api#554. Merge after api#551.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/booking-ticket-owner` (from `origin/staging` `f4ef94f` with `fix/guest-list-views` merged in, `9eef86f`, pushed, clean)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#552` (https://github.com/FORHU/fox-passport-republic-api/issues/552), board status `Dev - Done`
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-01

## Objective

A booking's ticket code and payment id reach only the citizen who booked it and admins.

## Affected repositories

- `fox-passport-republic-api`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-01-booking-ticket-owner/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-01-booking-ticket-owner/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-01-booking-ticket-owner/diagrams.md)
