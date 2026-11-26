# Architecture Design: Unaccepted Cash-on-Pickup Order Auto-Cancellation (F108)

**Developer:** `rmValdez`  
**Date:** 2026-11-26  
**Target Repository:** `active_workspace/mapanytime-api` (`feat/expire-unaccepted-cash-orders`)  
**Issue Reference:** [FORHU/mapanytime-api#205](https://github.com/FORHU/mapanytime-api/issues/205)  
**Parent Requirements:** `F108` (`OPEN-FLAGS.md`), `ORD-1`–`ORD-4`, `INV-1`–`INV-4`  

---

## 1. Context & Lifecycle Gap

In MapAnytime's hyperlocal pickup model, buyers can place orders using cash-on-pickup (`PAYMENTMETHODTYPE.CASH`). Unlike card or e-wallet orders where payment must complete within 15 minutes, cash orders remain with payment status `PENDING` until the buyer physically collects the goods and the seller completes the order.

To prevent premature cancellation of cash orders scheduled for future pickup slots, `F108` originally excluded cash orders from the 15-minute unpaid sweeper (`expireStalePendingOrders`). However, as noted in `OPEN-FLAGS.md`:
> *"A cash order the seller never accepts now stays `PENDING` indefinitely. Its hold is still released by the reservation TTL sweeper at `pickupAt + 2h`, so no stock is trapped, but nothing closes the order itself."*

Because nothing closed the order, orders that were never prepared or accepted by the seller lingered as perpetual ghost orders in `PENDING` status, cluttering buyer order histories and seller active queues.

---

## 2. Invariant Rules & Expiration Conditions

### 2.1 Criteria for Unaccepted Cash Order Expiration

An order is classified as an **Unaccepted Expired Cash Order** if all of the following conditions are met:
1. `order.status == 'PENDING'` (the order was never accepted or transitioned to `PROCESSING` or `READY_FOR_PICKUP`).
2. The order has an associated payment row with `paymentMethod.type == 'CASH'` and `payment.status == 'PENDING'`.
3. The scheduled pickup window has passed:
   - **If `order.pickupAt != null`:** $\text{pickupAt} + \text{PICKUP\_GRACE\_MS} \le \text{now}$ (where $\text{PICKUP\_GRACE\_MS} = 2\text{ hours}$).
   - **If `order.pickupAt == null`:** $\text{createdAt} + \text{PICKUP\_GRACE\_MS} \le \text{now}$.

### 2.2 Atomic State Transitions & Side Effects

When an unaccepted cash order expires, the sweeper executes the following within an atomic database transaction:
1. **Order Status:** Transitions `orders.status` from `PENDING` to `CANCELLED` (with concurrency check `where: { id, status: 'PENDING' }`).
2. **Inventory Holds:** Explicitly releases any remaining reservation holds via `InventoryStockRepository.releaseOrderReservations(tx, order.id, 'EXPIRED')`.
3. **Payment Row:** Updates pending cash payment status to `FAILED` with `failureReason: 'Cash order expired: not accepted by seller within pickup window'`.
4. **Voucher Restoral:** If the buyer applied a `UserVouchers` row that is still associated with this cancelled order, flips its status back to `ACTIVE` (or unlocks it) so the buyer does not forfeit their voucher.
5. **Realtime Notifications:** Emits `order:cancelled` socket event to buyer (`emitNotificationToUser`) and registers audit log.

---

## 3. Scheduled Job Design

```
+-----------------------------------------------------------+
|                   node-cron Scheduler                     |
|                 (Runs Every 5 Minutes)                    |
+-----------------------------------------------------------+
                             |
                             v
+-----------------------------------------------------------+
|             withJobLock('unaccepted-cash-orders')         |
|                     (TTL: 250 seconds)                    |
+-----------------------------------------------------------+
                             |
                             v
+-----------------------------------------------------------+
|     OrderService.expireUnacceptedCashOrders(now)          |
|  1. Find orders matching expiration criteria             |
|  2. Atomic transaction per order:                        |
|     - updateMany(status: CANCELLED)                       |
|     - releaseOrderReservations(EXPIRED)                   |
|     - updatePayments(status: FAILED)                      |
|  3. Emit notifications & log audit trail                  |
+-----------------------------------------------------------+
```
