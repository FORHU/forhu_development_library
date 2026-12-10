---
title: Pay Now bookings refund on cancel (api#663) - deliverables
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Deliverables: Pay Now bookings refund on cancel

1. [x] Issue api#663 from audit INT-02; board `In progress`.
2. [x] Booking payment lookups read every invoice that bills the booking.
3. [x] Spec `tests/payment.booking-payments-checkout.spec.ts`: 4 of 6 fail on the old code, all pass on the fix.
4. [x] Checks and PR api#664 to `staging` (`Closes #663`).
5. [ ] After release to dev: Pay Now, cancel, and a Stripe refund is created by the policy.
