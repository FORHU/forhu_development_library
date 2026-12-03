---
title: Find and join free public events (mobile), architecture
status: active
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
---

# Find and join free public events: architecture (mobile#568)

Screens 9–14 of the public-events design (https://claude.ai/artifact/RdAXGcYUFsof2yNodsQXpr), on api#566 (PR api#567).

## Change

- `lib/shared/public_events/`: `PublicEvent` model, `PublicEventsRepository` (list, find, join, leave), providers (`publicEventsProvider` empty while `PUBLIC_EVENTS` is off; `publicEventProvider(id)`), `PublicEventActions` (join/leave with the server's message), and widgets (`PublicEventTile`, `PublicEventDate`, Home's `FreeEventsRow`). Shared, so Home shows the row without importing a feature.
- `lib/features/public_events/presentation/pages/`: `PublicEventsPage` (list, loading, error with retry, empty) and `PublicEventPage` (details; Join; joined: ticket QR, code, full address, "I can't go anymore" with a confirmation; full: "See other events"; 404: gone).
- Routes `/free-events` and `/free-events/:id`; Home row after "Happening soon"; endpoints `/bookings/public…`; copy in `app_en.arb`.

## Left out (no API data yet)

The design's search box and date/near-me chips, venue photo, share, house rules and report. "Host an event" on the empty screen (no single place to send someone).
