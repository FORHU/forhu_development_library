---
title: Tell guests when the system cancels an unpaid booking (api#596)
status: done
updated: 2026-12-10
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Tell guests when the system cancels an unpaid booking (api#596)

## Status and resume point

- **State:** done (PR api#643 merged into `staging` 2026-12-10).
- **Done so far:**
  - Branch `fix/tell-guests-system-cancel` from `origin/staging`; card moved to In progress (eyyannnn, 2026-12-10)
  - Four cancellation paths call `tellGuestsCancelled`. The issue lists three; the reminder sweep (unpaid when the event starts) is the fourth and is included. 63 related tests, tsc, eslint, validate pass (eyyannnn, 2026-12-10)
  - Whole suite: 4108 of 4110, the 2 failures a test fake missing `bookings` (fixed; 228 payment and related tests pass). Committed, pushed, PR api#643, card Dev - Done (eyyannnn, 2026-12-10)
- **Next steps:** none for this task.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/tell-guests-system-cancel` (pushed; PR api#643)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#596` (https://github.com/FORHU/fox-passport-republic-api/issues/596), closed (merged to staging), board status `Merged at staging`
- **Blockers and open questions:** none.
- **Library:** [forhu_development_library#201](https://github.com/FORHU/forhu_development_library/pull/201), merged into `staging` 2026-12-10.
- **Last verified:** 2026-12-10

## Objective

Guests of a booking the system cancels learn their ticket no longer works.

## Deliverables & Architecture Reference

[deliverables/eyyannnn/2026-12-10-guests-told-system-cancel](../../../../deliverables/eyyannnn/2026-12-10-guests-told-system-cancel/)
