---
title: Private or public when booking, architecture
status: active
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
---

# Private or public when booking: architecture (mobile#561)

Screens 1 and 2 and the review row of the [public events design](../2026-12-01-public-events-guest-lists/architecture.md).

## Change

- `PUBLIC_EVENTS` in `.env` sets `AppConfig.publicEventsEnabled`; `bootstrap` overrides `publicEventsEnabledProvider`, which is false everywhere else. Off: booking keeps its 3 steps.
- On: a "Who can come?" step between guests and review. Private by default; public needs a name, a description and open spots within the places not on the guest list.
- Saved with `PUT /bookings/:id/visibility` once the booking is paid or requested; private sends nothing. A failed save keeps the choice in memory and offers a retry on the result screen.
- `SaveNotice` is shared by the guest list and this.

## Collisions

- Built on mobile#560 (its commit is in this branch). Needs api#547.

## Not covered

- Changing the choice after booking; the owner's agreement before payment. So the setting stays off.
