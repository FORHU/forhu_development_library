---
title: A cancelled paid booking frees its dates, architecture
status: active
updated: 2026-12-03
created_by: eyyannnn
updated_by: []
---

# A cancelled paid booking frees its dates: architecture (api#545)

## Builds on

- Calendars follow a booking's lines (`EventVenueTransaction`, `EventAssetTransaction`, `EventServiceTransaction`): a line in `pending_provider_confirmation`, `pending` or `approved` holds its dates (`RESERVING_TRANSACTION_STATUSES`).
- #539 (api#543): an unpaid booking that is cancelled or lapses frees its lines (`BookingRepo.cancelUnpaid`).

## The two questions in the issue

- **Who keeps the rest of a partial refund, and does cancelling lines change money?** Payouts are created only when a booking completes (`BookingSvc.afterStatusChange` → `PayoutSvc.createPayoutsForEventBooking`), and the Event Foxer's commission is worked out there too. A cancelled booking never completes, so no payout or commission comes out of it whatever its lines say. Cancelling its lines changes no money. What the policy doesn't refund stays in the platform's balance, as today; paying a share of it to the Suppliers would be a separate decision.
- **Which other endings free the date?** A citizen cancelling a paid booking (`cancelWithRefunds`, paid branch) and the Event Foxer declining a match (`MatchSvc.declineMatch`, which refunds and cancels). Not changed: a no-show after the start (`settleForReview`, the date has passed), the host decline (unpaid only, frees its lines already), and standalone gear and service bookings (their own models).

## Change

- `BookingRepo.cancelAndFreeDates(id)`: in one transaction, cancels the reserving lines (lines before the booking, the order Supplier answers take, so no deadlock) when the booking is `pending` or `confirmed`, then cancels the booking. `active` keeps its lines; `completed` is left as it is.
- Used by the paid branch of `cancelWithRefunds` and by `declineMatch`.
- `tools/free-stuck-cancelled-dates.ts`: counts cancelled bookings whose lines still hold dates; `--apply` frees them. Dry run by default. Local dev database (2026-12-03): 7 bookings, 13 lines (7 venue, 2 gear, 4 service).

## Collisions

- api#584, #586, #591 change other parts of `booking.service.ts` and `booking.repository.ts`.
- api#582's agreement sweep and api#596 also cancel unpaid bookings; they use `cancelUnpaid`, unchanged.
