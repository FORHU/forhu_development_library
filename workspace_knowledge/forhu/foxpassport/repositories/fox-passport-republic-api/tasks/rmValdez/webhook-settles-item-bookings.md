---
title: Stripe's payment success confirms Gear and Service bookings (api#666, audit INT-03)
status: archived
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Stripe's payment success confirms Gear and Service bookings (api#666)

## Status and resume point

- **State:** done (PR api#667 merged to `staging` 2026-12-10 08:55 UTC; deploys to dev with the next `staging` → `main` release)
- **IDE:** Claude Code (audit fix track, see [ide-work-split](../../../../tasks/rmValdez/ide-work-split.md)).
- **Done so far:**
  - Payments group of the audit, finished the same day on the owner's request ("lets finish all today", 2026-12-10). Issue api#666, board `In progress`. Worktree `_wt-api-int03`, branch `fix/webhook-settles-item-bookings` from `staging` `93c758b` (rmValdez, 2026-12-10).
  - `settleSucceededIntent` asks `PayableRepo.find` what the id is; gear and service bookings go through their own `confirmPayment` with `requesterId: null` (the signed webhook). A charge on a cancelled one is an `AppError` 409, logged for a person. New `tests/payment/settle-item-intent.spec.ts` (13; 10 fail on old `staging`); validate, rbac, lint, tsc, build passed; 111 related specs passed (rmValdez, 2026-12-10).
  - Committed, pushed, PR https://github.com/FORHU/fox-passport-republic-api/pull/667 (`Closes #666`). DB specs don't run locally: the local test DB has migrations not yet applied; CI runs them (rmValdez, 2026-12-10).
- **Next steps:**
  1. CI on api#667 passed (Lint, Build & Test; Vercel). The owner reviews and merges it. Then close api#666 and move it to Dev - Done.
  2. After release to dev: pay a gear booking with a Stripe test card, close the tab before the success page, and check the booking is paid and confirmed.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/webhook-settles-item-bookings` (worktree `_wt-api-int03`, committed and pushed; PR api#667).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#666` (https://github.com/FORHU/fox-passport-republic-api/issues/666), closed (merged to staging), board `Dev - Done`. From the [audit](../../../../tasks/rmValdez/independent-engineering-audit.md), INT-03.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

## Objective

A Gear or Service booking paid by card is confirmed even when the browser's success page never loads.

## Affected repositories

- `fox-passport-republic-api`: `payment.service.ts`, `asset-booking.service.ts`, `service-booking.service.ts`, new spec.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-12-10-webhook-settles-item-bookings/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-12-10-webhook-settles-item-bookings/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-12-10-webhook-settles-item-bookings/diagrams.md)
