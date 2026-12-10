---
title: A paid event booking is cancelled and refunded only once (api#670, audit INT-05)
status: archived
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# A paid event booking is cancelled and refunded only once (api#670)

## Status and resume point

- **State:** done (PR api#671 merged to `staging` 2026-12-10 08:55 UTC; deploys to dev with the next `staging` → `main` release)
- **IDE:** Claude Code (audit fix track, see [ide-work-split](../../../../tasks/rmValdez/ide-work-split.md)).
- **Done so far:**
  - Payments group of the audit, finished the same day on the owner's request ("lets finish all today", 2026-12-10). Issue api#670, board `In progress`. Worktree `_wt-api-int05`, branch `fix/cancel-refund-once` from `staging` `93c758b` (rmValdez, 2026-12-10).
  - `BookingRepo.claimPaidCancellation` cancels and frees dates once, only from `pending`/`confirmed`/`active`; `cancelWithRefunds` claims before any refund (409 `CANCEL_LOST` if it loses) and each Stripe refund has `idempotencyKey: booking-cancel-<booking>-<payment>`. New `tests/booking.cancel-refund-once.spec.ts` (4; all fail on old `staging`), 3 DB tests in `cancel-paid-frees-dates.integration.test.ts` (race: one winner), `refund.supplier-not-replaced.spec.ts` updated; validate, rbac, lint, tsc, build passed; 142 related specs passed (rmValdez, 2026-12-10).
  - Committed, pushed, PR https://github.com/FORHU/fox-passport-republic-api/pull/671 (`Closes #670`). DB specs don't run locally: the local test DB has migrations not yet applied; CI runs them (rmValdez, 2026-12-10).
- **Next steps:**
  1. CI on api#671 passed (Lint, Build & Test, with the new DB race tests; Vercel). The owner reviews and merges it. Then close api#670 and move it to Dev - Done.
  2. After release to dev: cancel a paid event booking twice quickly (two tabs); one refund only.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/cancel-refund-once` (worktree `_wt-api-int05`, committed and pushed; PR api#671).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#670` (https://github.com/FORHU/fox-passport-republic-api/issues/670), closed (merged to staging), board `Dev - Done`. From the [audit](../../../../tasks/rmValdez/independent-engineering-audit.md), INT-05.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

## Objective

Two cancels at once, or a cancel racing a check-in, can't refund twice or refund and pay out.

## Affected repositories

- `fox-passport-republic-api`: `booking.repository.ts`, `booking.service.ts`, specs.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-12-10-cancel-refund-once/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-12-10-cancel-refund-once/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-12-10-cancel-refund-once/diagrams.md)
