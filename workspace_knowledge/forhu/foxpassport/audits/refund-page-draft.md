---
title: Refund page, draft facts
status: draft
updated: 2026-12-29
created_by: rmValdez
updated_by: []
---

# Refund page, draft facts

For [item 5](legal-readiness-checklist.md#5-refund-policy) of the legal checklist. **Not published and not approved.** It says what the system does today, read from API `08e47513`, so the owner and a lawyer can decide what the page should promise.

## What the system does today

| Question | Today |
|---|---|
| Which rules apply? | The cancellation policy of the listing, as it was when the customer booked |
| No policy on the listing? | Full refund any time before the start; nothing after |
| Can a customer cancel after the start? | Events: no. Gear and services: not once the booking is over |
| Several providers in one event? | Where the customer hired each provider for their own event, each provider's part follows that provider's policy |
| The provider cancels gear or a service? | Full refund, whatever the policy says |
| A provider of an event drops out and isn't replaced in time? | The customer can cancel for a full refund, whatever the policy says |
| The booking was changed earlier? | The percentage applies to what is still booked, not to the first price |
| Which amount is the percentage of? | The full amount paid, including any platform fee |
| Where does the money go? | Back to the card or wallet that paid, through Stripe |
| How long does it take? | Our email says 5 to 10 business days, depending on the bank |
| Does the customer see the amount first? | Yes, an estimate before cancelling |
| How does a customer report a problem? | Gear and services: "report a problem" until the booking is completed; an admin decides. Events: no report step was found in the refund code |

## The four standard policies

From the [sample data](https://github.com/FORHU/fox-passport-republic-api/blob/08e47513/prisma/seeder/cancellation-policy.seeder.ts). Admins can change them; check production before publishing.

| Policy | Full refund | Half refund | No refund |
|---|---|---|---|
| Flexible | 24 hours or more before | Less than 24 hours before | After the start |
| Moderate | 72 hours or more before | 24 to 72 hours before | Less than 24 hours before |
| Strict | 7 days or more before | 2 to 7 days before | Less than 48 hours before |
| Non-Refundable | Never | Never | Always |

## To decide before publishing

1. **Owner:** keep the "FoxPassport Guarantee" with clear rules, or remove it? No rule in the system carries it out.
2. **Owner:** until when can a customer report a problem? For gear and services, the payout rule gives 3 days at most ([api#984](https://github.com/FORHU/fox-passport-republic-api/issues/984)).
3. **Owner:** how does a customer report a problem with an event?
4. **Owner:** may we promise "5 to 10 business days"? The bank decides, not us.
5. **Lawyer:** is "Non-Refundable" allowed when the customer cancels, and what must we refund whatever the policy says?

Sources: [`refund.service.ts`](https://github.com/FORHU/fox-passport-republic-api/blob/08e47513/src/modules/refund/refund.service.ts), [`booking.service.ts`](https://github.com/FORHU/fox-passport-republic-api/blob/08e47513/src/modules/booking/booking.service.ts), [`event-checkout.service.ts`](https://github.com/FORHU/fox-passport-republic-api/blob/08e47513/src/modules/payment/event-checkout.service.ts), [`asset-booking.service.ts`](https://github.com/FORHU/fox-passport-republic-api/blob/08e47513/src/modules/asset-booking/asset-booking.service.ts).
