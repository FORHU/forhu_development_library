---
title: Refund claims (api#786, #787, #788)
status: in review
updated: 2026-12-15
created_by: eyyannnn
updated_by: []
---

# Refund claims

## Problem

Three paths read a row, check its state, call Stripe to refund, then write the new state. Two requests at the same moment both pass the check and both refund.

| Path | Check that races | Issue |
|---|---|---|
| `EventCheckoutSvc.cancelEvent` | event status is not `cancelled` | api#786 |
| `BookingEditRequestSvc.approve` | request is `pending` | api#787 |
| `RefundSvc.retryRefund` | refund is `failed` | api#788 |

Booking cancellation already does this right (api#670): it claims the booking in the database before any money moves, and sends the refund with an idempotency key.

## Design

Each path now **claims its row with one conditional update before Stripe is called**. The update only matches while the old state still holds, so exactly one request wins; the other gets a 409 (or the existing "no longer pending/failed" error) and sends nothing. Each Stripe refund also carries an **idempotency key** as a second guard.

| Path | Claim | Idempotency key | If Stripe refuses |
|---|---|---|---|
| cancelEvent | `event.eventStatus` not `cancelled` -> `cancelled`, after every check that can refuse the cancellation | `event-cancel-<event>-<invoice item>` | the line is recorded `failed` (as before), so an admin can retry it |
| booking edit approve | request `pending` -> `approved` | `booking-edit-refund-<request>` (and `booking-edit-delta-<request>` for a price rise) | the claim is released back to `pending` so the provider can approve again; the key makes a second try reuse any refund that did go out |
| retryRefund | refund `failed` -> `pending` | `refund-retry-<refund>-<updatedAt>` | back to `failed`, only when Stripe itself refused |

Also in api#788: a failed gear or service refund has no Payment row, so retry used to refuse it. It now refunds against the booking's own `paymentTransactionId`.

## Not changed

- No schema change and no migration.
- A claim is not rolled back after money went out: a later database error leaves the event cancelled and the refund rows to be reconciled, as booking cancellation does.
- Refunds still use `toStripeCents` (x100); see api#785's notes on zero-decimal currencies.
