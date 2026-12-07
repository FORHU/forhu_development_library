---
title: Places v1 on the web (app#444) – architecture
status: active
updated: 2026-12-07
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Places v1 on the web (app#444)

Phase 6 of epic api#517, cut to the v1 the lead set on 2026-12-07 (validate before expanding; build only what the approved requirements need). API support exists on `staging`: `POST /places`, `GET /places/mine` (api#518), `PUT|DELETE /event-templates/:id/place` (api#520), public Place fields on packages (`PUBLIC_PLACE_SELECT`).

## Why now

The mobile#534 live check showed an own-idea request needs a Place, but neither the web nor the app can create one: the web told people to "add a place in the FoxPassport app", which can't either.

## Scope (v1)

1. **Create a Place:** `PlaceForm` (name, street address, province and city from the API's PSGC list via `CascadingLocationFields` `strict`, notes). Pin from "Use my location", else Mapbox `geocodePlace` on the address, else on the city; refused with a message if none.
2. **My places page:** `/user/places` (signed in, `force-dynamic`), list and add; "My places" in the user menu.
3. **Pick a Place:** `PlaceChooser` (live Places only, inline add, new Place chosen at once), used by the match request page (`PlacePicker` now wraps it) and the Event Builder.
4. **Venue or Place in the Event Builder:** store `placeId` (persisted with the draft). Choosing a Place removes the venue; adding a venue clears the Place. Health row "Venue or place chosen". Preview sync and Publish: off the Place before a venue is attached; venue lines removed before `PUT /place` (the API refuses both).
5. **Cards and event page:** venue name, else Place name, with the city.

Out of v1: editing and archiving Places, the event edit page (`useHostEventEdit`), milestones, mobile (mobile#533).

## Layers

Place data, hooks and components live in `src/shared/` (`api/places.ts`, `hooks/usePlaces.ts`, `components/places/`), since `match`, `event` and the app page all use them and features can't import each other. The match feature's Place helpers now re-export the shared ones (one query key, so a new Place shows everywhere).

## Privacy

Only the creator's own list (`/places/mine`) has the street address. Cards and event pages read the public fields the API sends; nothing new is exposed.

## Collisions

None with open work. The event edit page still knows venues only: a package held at a Place shows no venue there (known limitation).
