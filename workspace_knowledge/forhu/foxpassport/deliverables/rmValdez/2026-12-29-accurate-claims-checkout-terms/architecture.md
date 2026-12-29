---
title: Accurate claims and checkout terms: architecture
status: active
updated: 2026-12-29
created_by: rmValdez
updated_by: []
---

# Architecture

Web only. No API, database or price change.

- **Policy source:** the API saves `cancellationPolicySnapshot` on the booking when payment starts, and refunds by it. `PaymentTerms` reads the booking after the payment has started and shows those rules.
- **Holding payment:** `StripePaymentForm` takes `payDisabled` and `beforePay`. Its submit also stops while held, so the venue checkout's own button can't pass it.
- **Not covered:** payments for a change to an existing booking.
- **Ratings:** the card uses the profile's rule: the average from 5 reviews up, else nothing.
- **Collisions:** none found on 2026-12-29; no other open Web PR except the release (app#641).
