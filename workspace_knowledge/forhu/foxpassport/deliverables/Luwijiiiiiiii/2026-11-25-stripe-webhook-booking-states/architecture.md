---
title: Stripe Webhook Booking States Architecture
status: active
updated: 2026-11-25
created_by: Luwijiiiiiiii
updated_by: []
---

# Stripe Webhook Booking States: Architecture & Collision Analysis

Issue `fox-passport-republic-api#362`. Branch `fix/stripe-webhook-booking-states` in `fox-passport-republic-api` (from `origin/staging` `06b1906`).

## 1. How it works today (traced on `origin/staging`, 2026-11-25)

One route, `POST /v1/payments/webhook` → `PaymentController.handleWebhook` (`src/modules/payment/payment.controller.ts`). It verifies the signature against either secret, then dispatches:

| Event | Handler | Idempotency log | Effect |
|---|---|---|---|
| `checkout.session.completed` | `WebhookSvc.handlePaymentSuccess` | yes | Invoice paid, voucher redeemed, payouts |
| `checkout.session.expired` | `WebhookSvc.handleCheckoutExpired` | yes | Checkout `expired`; Invoice left open for retry |
| `payment_intent.succeeded` | `PaymentSvc.settleSucceededIntent` | yes | Payment `pending` → `paid`; Booking `pending` → `confirmed` |
| `payment_intent.payment_failed` | `PaymentSvc.handleStripeEvent` | **no** | **Log only** |
| `charge.refunded` | `PaymentSvc.markChargeRefunded` | **no** | Payment → `refunded`, **only when fully refunded** |
| `refund.updated` | `RefundSvc.handleWebhookRefundFailed` / `Succeeded` | **no** | Refund status; on success Payment → `refunded` **even for a partial refund**; email + notification |
| `account.updated`, `charge.dispute.*` | `PaymentSvc.handleStripeEvent` | yes | Out of scope |

Direct bookings (Asset / Service / Venue) pay with a PaymentIntent created by `POST /v1/payments/create-intent` (`metadata.bookingId`). The PaymentIntent id is linked to the `Payment` row only when it succeeds. Event and Sponsorship checkout use Stripe Checkout Sessions against an `Invoice` and have no `Booking`.

## 2. Gaps and the agreed fix (owner decision 2026-11-25)

1. **Failed payment.** `payment_intent.payment_failed` marks the booking's payment `failed` (found by PaymentIntent id, else the booking's `pending` payment via `metadata.bookingId`). The booking stays `pending` (unpaid). A declined card can be retried on the same PaymentIntent, so `settleSucceededIntent` must also settle a `failed` payment to `paid`; today it only settles `pending`.
2. **Partial vs full refund.** `charge.refunded` and `refund.updated` (succeeded) set the payment to `partially_refunded` or `refunded` by comparing the amount refunded with the amount paid.
3. **Full refund and the booking.** The booking status is **not** changed (owner decision). Our own cancellation flow already cancels it; a refund made in the Stripe dashboard on a booking that is still `pending`/`confirmed`/`active` is logged as `[PAYMENT-ATTENTION]` for a person.
4. **Repeats.** `payment_intent.payment_failed`, `charge.refunded` and `refund.updated` run inside `WebhookSvc.processEventWithIdempotency`, so a redelivery changes nothing (no duplicate refund email or notification).
5. **Expired.** No code change. `checkout.session.expired` applies only to Event / Sponsorship invoices; there is no booking or Payment row to update, and the Invoice stays open on purpose. The direct-booking equivalent of "abandoned" is the payment expiry sweep (`sweepExpiredPayments`).

## 3. Collisions and boundaries

- No schema change: `PaymentStatus` already has `failed` and `partially_refunded`.
- Shared with Central Payment: `charge.refunded`/`refund.updated` also arrive for invoice payments; lookups stay by `providerReference`, and Central Payment's own invoice-status writes (`event-checkout.service.ts`, `partnership-checkout.service.ts`) are not touched.
- Payout queries count `paid` and `partially_refunded` (`payout.service.ts`); a payment moving from `refunded` to `partially_refunded` would make it count again, so a payment already `refunded` is never moved back.
- Wrapping in the idempotency log changes the failure mode: a throw now answers 5xx and Stripe retries. Handlers must only throw for transient errors.
- No open PR in api touches these files (checked 2026-11-25).

```mermaid
sequenceDiagram
  participant S as Stripe
  participant C as PaymentController
  participant W as WebhookSvc (idempotency)
  participant P as PaymentSvc / RefundSvc
  participant D as DB
  S->>C: POST /v1/payments/webhook (signed)
  C->>C: verify signature
  C->>W: processEventWithIdempotency(event.id)
  alt already processed
    W-->>C: skip
  else new
    W->>P: handle event
    P->>D: Payment status / Booking status
    W->>D: mark processed
  end
  C-->>S: 200 {received:true}
```
