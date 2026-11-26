---
title: Deliverables - Event venue rule on web and mobile (app#427)
status: active
updated: 2026-11-26
created_by: rmValdez
updated_by: []
---

# Deliverables: Event venue rule on web and mobile (app#427)

Branch `feat/event-venue-rule` in `fox-passport-republic-app` and `fox-passport-republic-mobile`, from `staging`.

## Web
- [x] No Optional toggle on the venue line in the Event Builder.
- [x] Venue always sent with `isOptional: false` (builder sync, publish, edit).
- [x] Publish and edit stop when attaching the venue fails, with the API's message.
- [x] Booking never offers to remove a venue; no `excludedVenueIds`.
- [x] Venue errors (`VENUE_REQUIRED`) show the API's message.
- [x] Venue shown wherever the event's location is public (web cards need the API list to send the venue name; follow-up).
- [x] Checks: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.

## Mobile
- [x] No Optional switch on the venue line in Event Studio; venue saved as required.
- [x] Booking never excludes a venue.
- [x] Venue errors show the API's message.
- [x] Venue shown wherever the event's location is public.
- [x] Checks: `flutter gen-l10n`, `dart format`, `flutter analyze`, feature isolation, `flutter test`.

## Delivery
- [x] PRs to `staging` (app#440, mobile#528) (`Closes FORHU/fox-passport-republic-app#427` on web; the mobile PR references it).
