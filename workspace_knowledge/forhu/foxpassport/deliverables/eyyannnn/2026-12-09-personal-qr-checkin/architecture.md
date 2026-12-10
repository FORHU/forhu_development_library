---
title: Personal QR and check-in by it (api#605) - architecture
status: draft
created_by: eyyannnn
updated: 2026-12-09
---

# Architecture

Repository: fox-passport-republic-api. Follow-up: mobile#580 (app side), web page for `<site>/u/<code>`.

## Design (from api#605, decided 2026-12-03)
- Citizen gets a random personal code (not the account id), unique. QR is the link `<site>/u/<code>`.
- Only the citizen can replace the code; the old one stops working immediately. No admin endpoint.
- `GET` public profile by code returns name and photo only.
- Door check-in takes the personal code. Event: the staff member's event if given; else the person's event whose window (12 h before start to 12 h after end) is open at a venue or event the staff member may check in; two open at once returns both to pick from; none returns "Not on an event here today".
- Same rules as api#583: paid booking, inside the window, once only, staff allowed on that event.
- The person's place: own booking, invited guest, or joined a free event.
- Checking in marks a pending invitation accepted; booking counts as attended (completed, payout released) on the first check-in.
- Booking-code and guest-ticket-code check-in are removed.

## Collision analysis (to confirm while building)
- `ticketCode` on two models (`prisma/schema/booking.prisma` lines 26, 88): stop reading it for check-in; drop the column only if nothing else uses it.
- `checkInAttendeeByTicketCode` and the booking's own check-in in `booking.service.ts`; public-event join path in `public-event.service.ts`.
- Invitation acceptance from api#610 (invitation module).
- Door guest list views (api#566 mobile) show ticket codes: check before removal.
