---
title: Event payouts skip declined and replaced lines (api#660) - architecture
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Architecture: event payouts skip declined and replaced lines (api#660)

## Before

`PayoutSvc.createPayoutsForEventBooking` (run when an event booking is
completed, `booking.service.ts`) loads the booking's `included` gear, service
and venue lines and pays each one's `agreedPrice` to its provider. For venue
lines, investor revenue shares are split out first (`splitForInvestors`).

A line's `status` was never checked. A Supplier who declines gets `rejected`
(`transaction-status.service.ts`). A replaced Supplier's line is set to
`cancelled`, and a new line is created for the replacement
(`event-edit.service.ts`). Both old lines stay `included: true`, so both were
paid. The Event Foxer's commission (`eventFoxerCommission`) already skipped
them through `UNPAID_LINE_STATUSES` (`rejected`, `cancelled`).

## After

The three supplier loops iterate `earning(lines)`, meaning the lines not in
`UNPAID_LINE_STATUSES`. That one set now decides both the Event Foxer's
commission and the supplier payouts. Investor shares on a venue line are
computed inside the venue loop, so they're skipped too.

Not changed:
- `isDirectVenueBooking` still reads the booking's shape (unfiltered lines);
- `pending` and `pending_provider_confirmation` lines are still paid, as
  before;
- the Event Foxer's payout, payment references and the paid date.

## Out of scope

- Reversing payouts already sent to declined or replaced Suppliers.
- The other audit findings (INT-02 to INT-05).
