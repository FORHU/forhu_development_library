---
title: Short booking reference, architecture
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Short booking reference: architecture (mobile#496)

## Cause

`BookingReceipt.reference` is the booking's `ticketCode`, or its id when there is none. The API gives venue and event bookings a code (`BKG-` + 10 hex, `TKT-` + 8 hex) but item (gear/service) bookings none, so their confirmation showed the 36-character UUID, wrapped and left-aligned (`item_booking_page.dart`).

## Change

- `shortReference(String)` in `booking_models.dart`: a UUID becomes `#` + its first 8 characters in capitals; anything else is unchanged. `BookingReceipt.shownReference` uses it; `reference` keeps the full value.
- Item "You're booked" (`ItemBookedView`, now public for tests): a centred "Reference" label and a centred, selectable reference on its own line.
- Venue/event result views show `shownReference`.

## Collisions

- API: none.
- Merges cleanly with every open mobile PR of mine. Separately found: mobile#536 and #538 conflict on one import line in `role_application.dart` (keep both).
