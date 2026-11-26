# Deliverables: Unaccepted Cash-on-Pickup Order Auto-Cancellation (F108)

**Developer:** `rmValdez`  
**Date:** 2026-11-26  
**Target Repository:** `active_workspace/mapanytime-api` (`feat/expire-unaccepted-cash-orders`)  
**Issue Reference:** [FORHU/mapanytime-api#205](https://github.com/FORHU/mapanytime-api/issues/205)  
**Pull Request:** [FORHU/mapanytime-api#206](https://github.com/FORHU/mapanytime-api/pull/206)  
**Status:** Completed (Verified)  

---

## 1. Deliverables Checklist

| ID | Component | Description | Status | Verification Detail |
| :--- | :--- | :--- | :--- | :--- |
| **D1** | **Order Expiration Sweeper Method** | Add `OrderService.expireUnacceptedCashOrders(now?: Date)` querying `PENDING` cash orders past `pickupAt + 2h`. | **DONE** | Queries `PENDING` cash orders, cancels order atomically, releases inventory hold, marks payment `FAILED`. |
| **D2** | **Notification & Audit Integration** | Emit `order:cancelled` notification to buyer and log audit entry. | **DONE** | Uses `emitNotificationToUser` and records `ORDER_EXPIRED_UNACCEPTED_CASH` in `AuditLogs`. |
| **D3** | **Scheduler Job Registration** | Wire `expireUnacceptedCashOrders` into `src/infrastructure/scheduler/index.ts` with Redis locking. | **DONE** | Scheduled every 2 minutes (`*/2 * * * *`) in worker background scheduler. |
| **D4** | **Unit Test Suite** | Add comprehensive unit tests in `tests/unit/order.service.expire-cash-orders.test.ts`. | **DONE** | 4/4 tests passing (100% green); verifies grace period calculation, concurrent state update handling, and side-effect executions. |
| **D5** | **CI Gate & Pull Request** | Run `npm run lint`, `npm run build`, `npm test`, commit, push, and open PR targeting `staging`. | **DONE** | PR #206 open to `staging` (`Closes #205`), ESLint clean, `tsc` clean. |

---

## 2. Verification Criteria

- Cash orders with `pickupAt + 2 hours < now` that remain in `PENDING` status are transitioned to `CANCELLED`.
- Cash orders scheduled for future pickup times (`pickupAt + 2 hours > now`) remain `PENDING`.
- Orders already accepted (`PROCESSING`, `READY_FOR_PICKUP`) are never cancelled by this sweeper.
- Non-cash orders (Stripe, Xendit, PayMongo) continue to be managed by the 15-minute unpaid sweeper.
- Inventory holds are cleaned up and pending payment records marked `FAILED`.
