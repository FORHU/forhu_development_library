---
created_by: eyyannnn
updated_by: []
updated: 2026-12-22
---

# Book a Provider's gear or service step by step: architecture

Mobile only (`fox-passport-republic-mobile#764`, PR #765). No API change.

## Design

- **Page:** `ItemBookingPage` keeps its state and logic: pricing (`_reprice`), clash check (`_loadConflicts`), blocked days, and `_book` (create once, pay with the Stripe sheet). On top of that it now has:
  - `_ItemStep { when, details, review, pay }`;
  - `_go` and `_back`, with `PopScope` so system Back goes one step back;
  - `_fromDetails`, which checks the address or location;
  - `_fromReview`, which checks sign-in;
  - `_agreed` for the terms.
- **New widgets:** `presentation/widgets/item_booking_steps.dart` holds:
  - `ItemStepHeader`: Close or Back, the title, "n of 3" and the bar, matching the event booking's header;
  - `ItemSummaryCard`;
  - `ItemEditRow`;
  - `ItemPayStep`: the total, the breakdown link, Secured by Stripe, card rows that open the sheet, and the terms.
- **Shared pieces reused:** `PayTermsCheckbox`, `openWebApp('/terms')`, `BookingCalendar`, and `ItemBookedView`.

## Collision analysis

| Work | Overlap | Handling |
|---|---|---|
| mobile#742 (rmValdez, package price quote) | 3 lines in `_book` and 1 import | `_book` untouched; at most a one-line import merge |
| mobile#732 (Codex, citizen cancel) | `item_booking_detail_page.dart`, not this page | none |
| mobile#749 (rmValdez, change price) | ticket detail page | none |
| api#857 (several sessions per service booking) | the service date model | out of scope; still one session per booking |
| mobile#757 and #758 (Justieean, Foxer profiles) | entry points only | route unchanged |
