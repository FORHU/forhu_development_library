---
title: Public events list and joining, architecture
status: active
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
---

# Public events list and joining: architecture (api#566)

## Builds on

- api#547 (`BookingPublicListing`: name, description, open spots; only the citizen who booked sees it).
- The rule kept by four checks: guest list + open spots never exceed the booked guests (`BookingSvc.addAttendees`, `BookingVisibilitySvc.set`, `BookingVisibilityRepo.fitToGuests`, booking edit requests).

## Change

- **Joining moves a place from open spots to the guest list:** `openSpots - 1` and a new attendee, in one transaction under the booking's row lock (the lock `addAttendees` takes). Leaving does the reverse. The four checks stay as they are, and the stored `openSpots` is always the spots left.
- **Migration (additive):** `booking_attendees.joinedAt` (nullable; set only for people who joined); the open-spots check allows 0, so a full event stays public.
- **Module `public-event`** (repository, service, controller, routes), mounted at `/v1/bookings/public` before `/v1/bookings` so `/:id` doesn't catch it:
  - `GET /` lists confirmed or active bookings with a listing, spots left and not started, soonest first, paged.
  - `GET /:id` returns one listing; the full address only for someone who joined.
  - `POST /:id/join` and `DELETE /:id/join`.
  - All signed in; allow-listed in `validate-rbac-guards` (any citizen; rules in the service).
- **Where:** the event's Place, else the booking's venue line, else the event's approved venue line. The list shows the name and city.
- **Joiner as a guest:** name from their account; no email (the host would see it); their own `TKT-` code; accepted, not a draft.
- **Setting:** `PUBLIC_EVENTS=true` on the server; otherwise the list is empty and joining is refused.

## Decided here (to confirm in review)

- Joining works on a closed guest list: closing freezes the host's edits, not the public spots.
- A host removing someone who joined frees a place but doesn't reopen a public spot.

## Collisions

- Turning an event private keeps the people who joined (telling them is a later issue).
- A full event: the host can't save new listing text until a spot frees (Joi wants at least 1 open spot).
