---
title: Door team guest list at check-in Feature Architecture
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Door team guest list at check-in Feature Architecture

Feature in `fox-passport-republic-app` on branch `feat/door-guest-check-in` (from `origin/staging` `40f09cb7`). No issue is linked (the developer chose not to create one). Item 3 of the booking guest list work; items 1–2 (guest list on a booking, closing it) are on `staging` (app#459, app#460).

## 1. Overview and objective

After a booking's code is accepted at check-in, the door team sees that booking's guests: name, answer, and checked in or not. Each guest is checked in by scanning or typing their own code, never by tapping their name. On an open list, the page says there is nothing to show yet. Emails and phone numbers are never shown. Someone who isn't allowed sees a friendly refusal, not raw error text.

The door team: the event owner, their Organizers and Check-in Helpers, and the venue's staff on the day of the event.

## 2. Existing state (verified 2026-12-04)

- **Web:** no call to `PATCH /bookings/attendees/check-in`; the scanner dropped the booking id after `PATCH /bookings/check-in`. Mobile already calls it (`lib/shared/guests/guests_repository.dart`).
- **API (`origin/staging`), no change needed:**
  - `PATCH /bookings/check-in` returns `bookingForDoor(booking)`: `id`, `isGuestListLocked`, `attendeeCount`, door-filtered `attendees`. A repeat scan of a settled booking returns 200 (idempotent).
  - `GET /bookings/:id` (`getBookingForViewer`): names, answers and check-in state on a closed list for anyone with `booking:check-in`; `attendees: []` on an open one; 404 for anyone not allowed.
  - `PATCH /bookings/attendees/check-in` `{ ticketCode }` → `{ bookingId, id, firstName, lastName, inviteStatus, checkedIn }`; 404 unknown code; 403 not allowed (raw text "Unauthorized — you are not the host of this event"); 409 "Attendee already checked in", and 409 for cancelled, unpaid, too early, event over.
  - Access is `AppointmentAccess.canOnEvent(..., "booking:check-in")`: owner, live appointments with the permission, venue Mayor/staff during the event day.
  - `guestForDoor` never returns contacts or codes; the booker and admins get full records, so the web renders only name, answer and check-in.
  - The guest endpoint is scoped to the event, not the booking: a code from another booking at the same event is still checked in.

## 3. Design

- `features/booking/api/bookings.ts`: `checkInGuest(ticketCode)` and type `CheckedInGuest`.
- `features/booking/hooks/useBookingGuests.ts`: `useCheckInGuest(bookingId)` invalidates `bookingDetailKey` for this booking (and the guest's own if different). The API's `bookings` socket event already invalidates `["user-bookings"]` (`shared/lib/realtime.ts`).
- `features/booking/lib/doorErrors.ts`: `guestCheckInMessage`, `guestListLoadMessage`, `NOT_ALLOWED_TO_CHECK_IN`. Refusals never show the API's text.
- `features/booking/components/guests/HostGuestList.tsx`: `door` prop shows the answer (Coming / Not coming / No answer) and a separate Checked in / Not checked in chip; open-list copy "Nothing to show yet…". Rows stay read-only.
- `features/booking/components/guests/DoorGuestCheckIn.tsx` (new): `useBookingDetail` + `guestListState` → `HostGuestList door`; its own code field and a camera scan (`html5-qrcode`, element `qr-reader-guest`), only on a closed list with guests. A code for another booking says so.
- Scanner: `useQRScanner` keeps `bookingId` in `ScanResult`; a 403 shows `NOT_ALLOWED_TO_CHECK_IN`. `QRScannerClient` renders `DoorGuestCheckIn` on success / already checked in. Button "Check In Next Guest" → "Scan Next Booking". Both `/creator-dashboard/check-in` and `/scanner` get it.

The guest camera is part of `DoorGuestCheckIn` rather than a second scan target in `useQRScanner`, which keeps the booking flow unchanged.

## 4. Collision analysis

- Shares `HostGuestList` with `BookingGuestsCard` and `HostBookingGuests`; the `door` prop defaults to `false`, so their output is unchanged (existing tests pass).
- No API, routing, caching or auth change. Data stays client-side and un-cached (React Query).

## 5. Known limits

- The booking scan still says "payout released" on a repeat scan (pre-existing: the API's `payoutTriggered` is outside `data`).
- The camera flow needs a manual browser check.
