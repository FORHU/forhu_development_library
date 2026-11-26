---
title: Unaccepted Cash-on-Pickup Order Auto-Cancellation (F108)
status: in progress
updated: 2026-11-26
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Unaccepted Cash-on-Pickup Order Auto-Cancellation (F108)

Saved in `workspace_knowledge/forhu/mapanytime/repositories/mapanytime-api/tasks/rmValdez/expire-unaccepted-cash-orders.md`.

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Created GitHub Issue `FORHU/mapanytime-api#205` and added to Project Board #32 in `In progress` (rmValdez, 2026-11-26).
  - Created task branch `feat/expire-unaccepted-cash-orders` from `origin/staging` in `active_workspace/mapanytime-api` (rmValdez, 2026-11-26).
  - Scaffolded feature deliverables package under `deliverables/rmValdez/2026-11-26-expire-unaccepted-cash-orders/` (`architecture.md`, `deliverables.md`, `diagrams.md`) (rmValdez, 2026-11-26).
- **Next steps:**
  - Implement `OrderService.expireUnacceptedCashOrders(now?: Date)` in `src/modules/orders/order.service.ts`.
  - Wire scheduled sweeper into `src/infrastructure/scheduler/index.ts`.
  - Implement unit test suite in `tests/unit/order.service.expire-cash-orders.test.ts`.
  - Validate with `npm run lint`, `npm run build`, and `npm test`.
  - Commit, push branch to origin, and open PR targeting `staging` (`Closes #205`).
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-api`: `feat/expire-unaccepted-cash-orders`
- **Issues:**
  - `FORHU/mapanytime-api#205` (https://github.com/FORHU/mapanytime-api/issues/205), board status `In progress`
- **PR Mode:** `auto`
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-26

## Objective

Close the `F108` lifecycle gap by automatically cancelling unaccepted cash-on-pickup orders once their scheduled pickup window plus 2-hour grace period (`pickupAt + 2h`) has passed without seller acceptance, releasing inventory holds and notifying users.

## Affected repositories

- `mapanytime-api`: Order service, scheduler, unit tests.
