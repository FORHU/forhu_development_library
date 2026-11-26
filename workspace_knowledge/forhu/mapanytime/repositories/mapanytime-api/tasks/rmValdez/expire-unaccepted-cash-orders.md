---
title: Unaccepted Cash-on-Pickup Order Auto-Cancellation (F108)
status: done
updated: 2026-11-26
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Unaccepted Cash-on-Pickup Order Auto-Cancellation (F108)

Saved in `workspace_knowledge/forhu/mapanytime/repositories/mapanytime-api/tasks/rmValdez/expire-unaccepted-cash-orders.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Created GitHub Issue `FORHU/mapanytime-api#205` and added to Project Board #32 in `In progress` (rmValdez, 2026-11-26).
  - Created task branch `feat/expire-unaccepted-cash-orders` from `origin/staging` in `active_workspace/mapanytime-api` (rmValdez, 2026-11-26).
  - Scaffolded feature deliverables package under `deliverables/rmValdez/2026-11-26-expire-unaccepted-cash-orders/` (`architecture.md`, `deliverables.md`, `diagrams.md`) (rmValdez, 2026-11-26).
  - Implemented `OrderService.expireUnacceptedCashOrders(now?: Date)` cancelling expired unaccepted cash orders past `pickupAt + 2h`, releasing inventory reservations, marking pending payments FAILED, and restoring user vouchers (rmValdez, 2026-11-26).
  - Integrated sweeper into `src/infrastructure/scheduler/index.ts` running every 2 minutes (rmValdez, 2026-11-26).
  - Added unit test suite in `tests/unit/order.service.expire-cash-orders.test.ts` (4/4 tests passing, 100% green) (rmValdez, 2026-11-26).
  - Validated local quality checks: ESLint clean, `tsc` clean, related test suites passing (rmValdez, 2026-11-26).
  - Committed changes (`2e8bb5b`) and pushed to `origin/feat/expire-unaccepted-cash-orders` (rmValdez, 2026-11-26).
  - Opened PR #206 to `staging` (`Closes #205`) (rmValdez, 2026-11-26).
- **Next steps:**
  - Await peer review and merge of PR #206 to `staging`.
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-api`: `feat/expire-unaccepted-cash-orders`
- **Issues:**
  - `FORHU/mapanytime-api#205` (https://github.com/FORHU/mapanytime-api/issues/205)
- **Pull Requests:**
  - `FORHU/mapanytime-api#206` (https://github.com/FORHU/mapanytime-api/pull/206)
- **PR Mode:** `auto`
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-26

## Objective

Close the `F108` lifecycle gap by automatically cancelling unaccepted cash-on-pickup orders once their scheduled pickup window plus 2-hour grace period (`pickupAt + 2h`) has passed without seller acceptance, releasing inventory holds and notifying users.

## Affected repositories

- `mapanytime-api`: Order service, scheduler, unit tests.
