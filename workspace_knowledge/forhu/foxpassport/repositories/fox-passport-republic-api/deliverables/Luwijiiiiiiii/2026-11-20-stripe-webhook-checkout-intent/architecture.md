---
title: Stripe webhook acknowledges Checkout payment intents (api#413), architecture
status: active
updated: 2026-11-20
created_by: Luwijiiiiiiii
updated_by: []
---

# Stripe webhook acknowledges Checkout payment intents (api#413)

## How it works

`PaymentSvc.handleStripeEvent` sends `payment_intent.succeeded` to `settleSucceededIntent`, which settles a **booking** payment using `metadata.bookingId`. Intents that Stripe Checkout creates (`StripeAdapter.createCheckout`: Event checkout, partnership/sponsorship checkout) have no `bookingId`. Before the fix, `BookingRepo.findPaymentContext(undefined)` threw a `PrismaClientValidationError`. That error is not an `AppError`, so it was rethrown, mapped to 400 by `fromPrisma`, and Stripe retried the delivery for 3 days.

The fix: when `metadata.bookingId` is missing or empty, log it and return. The webhook answers 200 and nothing is read or written. These payments are settled by `checkout.session.completed`, which this change does not touch.

## How it collides / integrates with the project

- **Layers:** service only (`src/modules/payment/payment.service.ts`). No controller, route, schema or migration change.
- **Shared state:** none. The early return happens before any repository call.
- **Edge cases:** an intent with a `bookingId` takes exactly the old path, so the existing settle tests are unchanged. An empty-string `bookingId` is treated as missing.
- **Risk:** a booking intent that lost its metadata would now be acknowledged instead of retried. The API always sets `bookingId` on booking intents, so this is not expected; the log line records the intent id.
- **Security / RBAC:** none. The webhook signature check in the controller is unchanged.

## Data flow

```mermaid
sequenceDiagram
  participant S as Stripe
  participant C as Webhook controller
  participant P as PaymentSvc
  participant B as BookingRepo
  S->>C: payment_intent.succeeded (signed)
  C->>P: handleStripeEvent
  alt metadata.bookingId present
    P->>B: findPaymentContext(bookingId)
    P-->>C: settled
  else no bookingId (Checkout intent)
    P-->>C: logged, nothing to settle
  end
  C-->>S: 200
```
