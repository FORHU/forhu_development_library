---
title: One outstanding balance per booking
status: active
created: 2026-12-03
created_by: rmValdez
updated: 2026-12-03
updated_by: []
---

# One outstanding balance per booking

A platform-wide payment rule, set by rmValdez on 2026-12-03 while fixing api#562 and api#563. **A booking has one outstanding balance, regardless of how many payment interfaces exist.** It is the source of truth for every payment feature, current and future (Guest Management, split payments, ₱0 bookings, overnight stays).

1. **Only the booker pays.** Attendees, guests and providers can't pay for someone else's booking.
2. **One ledger.** Every way of paying (today: the normal booking payment by PaymentIntent, and the event page's Pay Now by Stripe Checkout) reads and writes the same record of what the booking has paid.
3. **Fully paid → refused.** No interface accepts a payment for a booking with nothing owed.
4. **Partly paid → only the remaining balance.** Never the full amount again.
5. **One attempt at a time.** An unfinished attempt is checked at the payment provider before another starts: processing or succeeded → the new one is refused; cancelled or expired → allowed; opened but never paid → cancelled, then allowed. Never cancelled blind.
6. **Settled once.** A successful payment runs one settlement step that confirms the booking and approves its venue, gear and service lines. A repeated webhook or retry changes nothing.
7. **Enforced by the API.** Web and mobile reflect the API's answers; hiding a button is not enough.
8. **Prevent, don't refund.** Duplicate collection is prevented, so no automatic duplicate refund is needed.

Implementation: [payment settlement design](../deliverables/rmValdez/2026-12-03-payment-settlement/architecture.md) (api#562, api#563).
