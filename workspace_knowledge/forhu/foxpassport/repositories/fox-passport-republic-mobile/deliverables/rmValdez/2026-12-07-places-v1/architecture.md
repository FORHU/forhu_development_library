---
title: Places v1 on mobile (mobile#533) – architecture
status: active
updated: 2026-12-07
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Places v1 on mobile (mobile#533)

The mobile half of Places v1, matching the web (app#444, PR app#491) and the lead's v1 scope of 2026-12-07. API support is on `staging`: `POST /places`, `GET /places/mine`, `PUT|DELETE /event-templates/:id/place`, public Place fields on templates.

## Scope (v1)

1. **Add a place** (`lib/shared/places/add_place_sheet.dart`): bottom sheet with name, street address, province and city from `/locations/countries/PH/states` and `/cities?state=` (PSGC names, so the API accepts them), notes. Pin: "Pin it where I am now" (`deviceLocatorProvider`), else `PlaceGeocoder` on the address, else on the city; none means no save.
2. **Pick a Place** (`place_chooser.dart`): the person's Places as chips plus **Add a place**; a new Place is chosen at once. Used by the match request page (replaces its private picker) and Event Studio.
3. **Venue or place in Event Studio:** `EventDraft.placeId` (read from the template), `hasVenue` counts it. `selectPlace` drops venue lines; `addItem` of a venue clears the Place. `syncEventPackage(..., placeId)`: `DELETE /place` before a venue is attached, `PUT /place` after venue lines are removed (the API refuses both); a refused Place is a package problem.
4. **Cards and event page:** `CatalogRepository` and `EventPackage` fall back to `place.name` / `place.city` when there is no venue.
5. **My places page** (`/places`), from a Passport row.

## Layers

All Place code is in `lib/shared/places/` (features can't import each other). `MyPlace` and `myPlacesProvider` stay in `shared/matches`; saving a Place invalidates `myPlacesProvider` so every list updates. `PlacesRepository` and `PlaceGeocoder` are providers, so tests swap them.

## Privacy

Only `/places/mine` carries the address; chips, cards and the event page show name and city.

## Collisions

None. Venue lines and venue bookings behave as before (all venue sync tests unchanged and passing).
