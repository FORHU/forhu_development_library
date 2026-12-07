---
title: A booking's status follows its payment and check-in (api#553)
status: done
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# A booking's status follows its payment and check-in (api#553)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - 26 HTTP tests (22 fail without the change); build, validate, validate:rbac and lint pass. Full suite 255 files, 3513 tests passed (eyyannnn, 2026-12-01)
  - PR [api#556](https://github.com/FORHU/fox-passport-republic-api/pull/556) → `staging`, linked, CI passed (eyyannnn, 2026-12-01)
- **Next steps:**
  1. Review of api#556. Independent; merge early (with api#542).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/booking-status-rules` (from `origin/staging` `f4ef94f`, worktree `active_workspace/api-booking-status`, pushed, clean)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#553` (https://github.com/FORHU/fox-passport-republic-api/issues/553), board status `Dev - Done`
- **Blockers and open questions:** The server total for payments is a separate drafted issue; its currency rule is Pending.
- **Last verified:** 2026-12-01

## Objective

Event, gear and service bookings change status by one set of rules, checked in the write.

## Affected repositories

- `fox-passport-republic-api`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-01-booking-status-rules/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-01-booking-status-rules/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-01-booking-status-rules/diagrams.md)
