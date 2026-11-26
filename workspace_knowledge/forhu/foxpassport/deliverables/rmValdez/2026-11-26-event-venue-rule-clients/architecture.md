---
title: Architecture - Event venue rule on web and mobile (app#427)
status: active
updated: 2026-11-26
created_by: rmValdez
updated_by: []
---

# Architecture: Event venue rule on web and mobile (app#427)

Part of epic [api#477](https://github.com/FORHU/fox-passport-republic-api/issues/477); rule: [event-venue-rule.md](../../../requirements/event-venue-rule.md). The API side is api#504 (draft): it answers `409` with `code: "VENUE_REQUIRED"` and a readable `message` when a package is sent for review, published or booked without a venue, and it ignores `isOptional` for venue lines. Re-attaching a venue already on the package is a no-op (`alreadyAttached`).

## What the clients do today (staging, 2026-11-26)

| Where | Today | Change |
|---|---|---|
| Web Event Builder, `CorePackageDropZone.tsx` | Every line, the venue too, has an **Optional** toggle | No toggle on the venue line |
| Web `useEventBuilder.ts` (draft sync and publish) | Sends the venue's `isOptional`; a failed attach is logged and publish still says "published" | Venue always `isOptional: false`; on publish a failed attach stops with the API's message |
| Web `useHostEventEdit.ts` (edit, submit for review) | Venue attach is "best-effort", then submits anyway | A failed attach stops before submit and shows the API's message |
| Web `BookingConfigurationClient.tsx` | A guest can remove an optional venue (`excludedVenueIds`) | Venues never offered for removal |
| Mobile Event Studio (`event_studio_page.dart`, controller, `spaces_repository.dart`) | Optional switch on every line, the venue too | No switch on the venue line; venue sent as required |
| Mobile booking (`booking_repository.dart`, `event_package.dart`) | Venue can be excluded | Venues never excluded |
| Both: venue errors | Generic messages in some paths | `VENUE_REQUIRED` message shown as is |
| Both: public event pages | To check | Venue shown wherever the location is public (rule 4) |

## Collision analysis

- eyyannnn's mobile commit of 2026-11-24 ("event studio edits package lines in place; any venue can be added") is on `staging`; this task builds on it.
- As3l's app#429 (booked event edits) is on `staging`; the edit flow changes build on it.
- As3l's BUG-20 task (venue confirmation warning) touches venue display on web; keep changes away from that warning.
- eyyannnn's api#426 (per-day package pricing) is not merged; no client overlap here.

## Compatibility

Old packages stored with an optional venue: the clients treat every venue as required whatever the stored flag says, matching the API.
