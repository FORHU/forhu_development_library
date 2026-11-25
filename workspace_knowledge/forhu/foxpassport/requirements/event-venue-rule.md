---
title: Event venue rule (every event has a venue)
status: active
created: 2026-11-25
created_by: rmValdez
updated: 2026-11-25
updated_by: []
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

Outdoor games: `Pending`. The draft spec's "Place" (not built) is the likely approved physical location.
