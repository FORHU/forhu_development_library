---
title: Bookings only for your own event (api#672) - architecture
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Architecture: bookings only for your own event (api#672)

## Before

`createBooking`'s existing-event branch (`POST /bookings/create`, `/draft` with `eventId`) loaded any event and booked it for the caller. With `priority_access` the booking was created `confirmed`, unpaid. A confirmed booking is what `PlaceRepo.findEventParticipation` treats as a confirmed guest (a private Place's address revealed), and what `checkInAndSettle` completes (payouts made).

## After

- The branch refuses an event whose `clientId` isn't the caller (403) before anything is created.
- Bookings are always created `pending`; only payment confirms (`settleBooking`).
- Unchanged: the venue branch, `bookFromTemplate` (event created for the booker), early bird, and match flows (`BookingRepo.createWithIds`).

## Out of scope

The `priority_access` benefit (proposed: Early Access to Bookings, see the task record). SEC-02 to SEC-05.
