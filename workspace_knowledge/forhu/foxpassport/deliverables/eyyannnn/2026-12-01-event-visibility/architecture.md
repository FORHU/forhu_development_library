---
title: Public or private events, architecture
status: active
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
---

# Public or private events: architecture (api#547)

Part of the [public events design](../2026-12-01-public-events-guest-lists/architecture.md). Only the choice is stored; nothing lists it and nobody can join.

## Change

- New table `booking_public_listings` (one row per booking; no row is private): name, description, open spots. Not columns on events, because many responses include the whole event.
- `GET` and `PUT /bookings/:id/visibility`, for the citizen who booked; everyone else gets 404, admins and the host included.
- Changeable while the booking is pending or confirmed and hasn't started (409 after).
- Guest list + open spots never exceed the booked guests. Checked under the booking's row lock, which adding guests takes too.
- Asking for fewer guests than are taken is refused. When an approved change lowers the count anyway, open spots are lowered to what fits, or the event becomes private.

## Collisions

- Built on api#542 (its commit is in this branch), which owns adding guests. Merge after it.
- Migration `20261201120000_booking_public_listing`: a new table only. Run it before the new code serves.

## Not covered

- Agreement, public list, joining, and asking people when it turns private (on hold for the team's agreement).
