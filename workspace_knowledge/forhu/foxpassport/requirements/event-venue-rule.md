---
title: Event venue rule (every event has a venue)
status: active
created: 2026-11-25
created_by: rmValdez
updated: 2026-11-26
updated_by: [rmValdez]
---

# Event venue rule

A platform-wide business rule, given by rmValdez on 2026-11-25. It applies to every event category. Not implemented yet; see the [audit and plan](../deliverables/rmValdez/2026-11-25-mandatory-event-venue/architecture.md).

1. Every event must have an assigned venue, and reference a valid venue record.
2. An event cannot be published or opened for booking without a venue.
3. Every event stamp must be linked to its corresponding venue.
4. The venue is shown wherever the event's location is intended to be public.
5. The API and database reject events without a venue. Web and mobile validate the same way; hiding it in the UI is not enough.
6. Seed data has valid venue associations.
7. Existing records are audited first. **No arbitrary venue is ever assigned to an existing record.**
8. The privacy rule is unchanged: event dates and attendance history stay private (API `543ae07`).

| Record | Venue requirement |
|---|---|
| Event | Mandatory |
| Event booking | Inherits the event's venue |
| Event stamp | Mandatory |
| Venue stamp | Mandatory |
| Outdoor game or challenge | A defined venue or an approved physical location |

**Match requests** (decided by rmValdez, 2026-11-26): a Citizen's direct request to a Foxer always has a venue, one of two ways: they pick one of the Foxer's packages (a package always has a venue), or they pick a venue on the match page. A request without a venue can't be sent. The Citizen can pick **any available venue**; if the Foxer doesn't own it or partner with it, its Mayor gets a request and must accept before the event goes ahead. **"Own idea"** stays but needs a venue, and a **Provider's service** match needs one too.

**Custom events at a Place** (decided by rmValdez, 2026-11-26): an event may happen at an approved **Place** instead of a listed venue: an address and map pin such as a home, a park or a beach. The rule becomes **every event has a venue or an approved Place**, everywhere it says venue above (events, bookings, stamps, match requests). Not built yet. Decided the same day:
- **Approval:** the Event Foxer running the event approves the Place (when accepting a Citizen's request; a Place they add to their own package is theirs). A published package still goes through the admin's package review.
- **Where:** everywhere a venue is used: packages (published too), match and custom requests, outdoor games.
- **Privacy:** others see only the Place's name and city (for example "Private home, Tagaytay"). The full address is shown only to the people in the event: the Citizen who booked, the Event Foxer and its Suppliers.
- **Still open:** what a Place stores beyond name, address, city and map pin; whether one Place can be reused across events. This also answers outdoor games.

Outdoor games: a defined venue or an approved Place (see above). The draft spec's "Place" (not built) is the likely approved physical location.
