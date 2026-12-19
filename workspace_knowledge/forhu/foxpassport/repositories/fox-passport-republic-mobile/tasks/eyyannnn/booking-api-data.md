---
title: Booking: price lines, Supplier answers and start time
status: archived
updated: 2026-12-18
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Booking: price lines, Supplier answers and start time

## Status and resume point

- **State:** done (PR #697 merged into `staging` 2026-12-18, CI pass)
- **Done so far:** Review lists every price line from the package `breakdown` (api#264); Waiting for Suppliers shows "n of n agreed" and one row per Supplier from `GET /bookings/:id`; packages get a start time (6-hour booking). Full CI on Flutter 3.47.7: 2555 tests pass; PR CI pass (eyyannnn, 2026-12-17).
- **Next steps:** none for this task. Follow-up: test on the iPhone. Supplier days and the pay-by deadline wait on api#815; people you follow, package reels and package length on api#816.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/booking-api-data` (stacked on `feat/booking-polish` #695), pushed, PR https://github.com/FORHU/fox-passport-republic-mobile/pull/697
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-mobile#696` (https://github.com/FORHU/fox-passport-republic-mobile/issues/696); board status not set (token lacks the `project` scope) Closed (merged to staging): mobile#696 (eyyannnn, 2026-12-18).
- **Blockers and open questions:** Supplier days and the pay-by deadline wait on api#815; people you follow, package reels and package length on api#816 (team decision).
- **Last verified:** 2026-12-18

## Objective

Show booking data the API already sends: every price line, each Supplier's answer, and a start time for packages.

## Affected repositories

- `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-17-booking-api-data/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-17-booking-api-data/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-17-booking-api-data/diagrams.md)

## QA outcomes

Pending (iPhone test).
