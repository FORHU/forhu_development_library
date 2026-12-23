---
title: Unpaid bookings lapse on a schedule and tell the booker
status: done
updated: 2026-12-23
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Unpaid bookings lapse on a schedule and tell the booker

## Status and resume point

- **State:** done. PR #864 merged into `staging` on 2026-12-22; issue #863 closed on 2026-12-23.
- **Done so far:** found while checking the booking flow against the "Events booking" canvas: an unpaid booking past its time to pay was only cancelled on a booking or payment read, so it kept its date; the booker was never told. Added a 5-minute job running `PaymentSvc.sweepExpiredPayments` and a `BOOKING_AUTO_CANCELLED` notice to the booker. Full suite 4867 passed on the local `_test` database; tsc, validate, validate:rbac, prettier pass; lint 0 errors (eyyannnn, 2026-12-21).
- **Next steps:** the team lead reviews and merges PR #864; then close #863 and mark this done.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (checkpoint 2026-12-21: PR https://github.com/FORHU/forhu_development_library/pull/217, merged into staging); `fox-passport-republic-api`: `fix/unpaid-booking-expiry` (worktree `scratchpad/api-unpaid`), PR https://github.com/FORHU/fox-passport-republic-api/pull/864
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-api#863` (https://github.com/FORHU/fox-passport-republic-api/issues/863); board status not set (token lacks the `project` scope)
- **Blockers and open questions:** none. Noticed, not changed: `BookingReminderService.cancelOverdueUnpaid` (unpaid at the event's start) changes only the booking's status and leaves its lines reserving; harmless because the date has passed.
- **Last verified:** 2026-12-21

## Deliverables & Architecture Reference

- [architecture.md](../../../../deliverables/eyyannnn/2026-12-21-unpaid-booking-expiry/architecture.md)
- [deliverables.md](../../../../deliverables/eyyannnn/2026-12-21-unpaid-booking-expiry/deliverables.md)
- [diagrams.md](../../../../deliverables/eyyannnn/2026-12-21-unpaid-booking-expiry/diagrams.md)
