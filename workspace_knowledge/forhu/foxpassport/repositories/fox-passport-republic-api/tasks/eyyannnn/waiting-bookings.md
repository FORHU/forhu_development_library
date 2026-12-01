---
title: Keep a booking open while it waits for an answer (api#539)
status: done
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Keep a booking open while it waits for an answer (api#539)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - Waiting bookings kept, 24 hours to pay after the last answer, dates freed when an unpaid booking ends (eyyannnn, 2026-12-01)
  - 11 database tests (7 fail without the fix); build, validate, validate:rbac, lint pass (eyyannnn, 2026-12-01)
  - Full suite 253 files, 3473 tests passed; trial merge clean against `staging`, api#426 and api#542; PR [api#543](https://github.com/FORHU/fox-passport-republic-api/pull/543) → `staging`, linked, CI passed (eyyannnn, 2026-12-01)
- **Next steps:**
  1. Review of api#543; on merge, card to Merged at staging.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/waiting-bookings` (`204cfbd`, pushed), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#539` (https://github.com/FORHU/fox-passport-republic-api/issues/539), board status `Dev - Done`
- **Blockers and open questions:** 24 hours to pay confirmed by eyyannnn (2026-12-01). One-off fix for dates already stuck: count first (read-only), needs access. Paid cancellations don't free their lines either: reproduced, api#545.
- **Last verified:** 2026-12-01

## Objective

A booking waiting for an owner or Supplier is not cancelled for non-payment, and an unpaid booking that ends frees its dates.

## Affected repositories

- `fox-passport-republic-api`: payment, booking and transaction-status modules.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-01-waiting-bookings/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-01-waiting-bookings/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-01-waiting-bookings/diagrams.md)
