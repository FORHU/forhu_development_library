---
title: A booking's status follows its payment and check-in, architecture
status: active
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
---

# A booking's status follows its payment and check-in: architecture (api#553)

## Cause

The status routes took any status from either side, gear and service payments were not checked with Stripe, and status writes were not guarded.

## Change

- `utils/booking-status.ts` holds the rules; repositories put them in the `where` of the write.
- Confirmed only by payment; gear and service payments are verified with Stripe (succeeded, for this booking, covers the total).
- Completing: host, check-in helpers or the listing's owner, from confirmed or active. Arrival needs confirmed.
- Check-in, cancelling and disputes are won once; refunds follow the cancellation.
- Completed event bookings can't be cancelled.
- No migration.

## Collisions

- Trial-merged clean with api#426, #542, #543, #544, #548, #551, #554.
