---
title: A passport stamp for each checked-in guest (api#571)
status: active
updated: 2026-12-11
created_by: eyyannnn
updated_by: []
---

# Architecture

- `passport_stamps` gains `attendeeId` (unique, set null) and `forGuest`; `bookingId` is no
  longer unique. `(passportId, eventId)` stays unique.
- `PassportSvc.stampGuests(bookingId)` stamps every checked-in guest with an account on a
  completed, unrefunded, real booking. Called at the door, when a booking completes, and when
  a guest's verified email is linked, now also after the event for a guest who attended.
- Stamp only: no Tokens, and milestones skip `forGuest` stamps because tiers pay Tokens.

**Collisions:** milestone attendance (`booking.stamps`), invitation linking, the passport
seeder. Achievements and profile views count guest stamps as attendance.
