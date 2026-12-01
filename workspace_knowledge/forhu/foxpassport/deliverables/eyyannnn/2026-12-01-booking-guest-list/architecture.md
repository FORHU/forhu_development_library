---
title: Booking guest list, architecture
status: active
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
---

# Booking guest list: architecture (mobile#559)

## Design

Screens 3, 4 and the guest list part of 7 of the [public events design](../2026-12-01-public-events-guest-lists/architecture.md), without public or private.

## Change

- `lib/shared/guests/`: model, repository, controllers, the list pages and the add sheet. Shared because booking and tickets both use it.
- While booking (guests step): kept on the phone, as there is no booking yet. Saved with `PUT /bookings/:id/attendees` once the booking is paid or requested.
- `unsavedGuestsProvider` keeps them by booking id until the server has them. A retry reads the list first and sends only what is missing. Signing out forgets them.
- From a ticket: `GET /bookings/:id`, `POST /bookings/:id/attendees`, `DELETE /bookings/attendees/:id`. Controls only for the citizen who booked, and not on a closed list.
- Next is off while the list is longer than the booked guests.

## Collisions

- Needs api#542 before release: until then the API lets others add guests and doesn't limit the list.
- Not built: closing the list (`finalize`), so a list stays open and the host sees only guests on a closed list.

## Limits

- Unsaved guests are in memory: closing the app before a retry loses them.
- Leaving an unpaid booking (payment cancelled) loses the guests picked; they can be added from its ticket.
