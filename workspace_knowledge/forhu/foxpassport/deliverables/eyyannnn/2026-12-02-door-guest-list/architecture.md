---
title: Guest list for the door team, architecture
status: active
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
---

# Guest list for the door team: architecture (mobile#565)

## Change

- Check-in page (`spaces`): when a booking's code is accepted, the API's answer already carries the booking as the door may see it (`bookingForDoor`: names, answer, checked in on a closed list; none on an open one; `attendeeCount`). If the booking has guests, open the door list with that booking's id.
- Door list page (in `lib/shared/guests/`, so `spaces` imports no other feature): reads `GET /bookings/:id` through `GuestsRepository.fetch`; shows each guest's name, answer and checked in; an open list says there is nothing to show yet. Never an email or phone, even if an older API sends one.
- Check a guest in: scan or type the guest's own code, `PATCH /bookings/attendees/check-in` (`{ ticketCode }`), then refresh the list. 404 (wrong code), 403 (not allowed) and 409 (already in) show the API's message, never raw error text.
- Re-entering a booking's code is safe: the API returns the settled booking again without a second payout, so the door can reopen a list.

## Collisions

- Builds on mobile#560 and #564 (merged): reuses `Guest`, `BookingGuests`, `_GuestRow`'s host mode.
- `CheckInResult` gains the booking id and guest count; its other readers keep working.

## Limits

- A guest's code typed in the booking field is refused as an invalid code (the API keeps the two codes apart). Not changed here.
- No list of the day's bookings per event; the door starts from a code.
