---
title: Deleting an unused Place removes its address and coordinates (api#641) — architecture
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: []
---

# Place delete removes unused — architecture

## Context

`DELETE /v1/places/:id` (`PlaceCtrl.archive` → `PlaceSvc.archive`) only sets `archivedAt`. The row keeps `addressLine`, `city`, `lat` and `lng` (all required), so a Place that was never used still stores an exact location after its creator deletes it. Found on dev 2026-12-09 (Places on a phone, mobile#533); fix decided with the owner the same day: API only.

## Design

- **Links to a Place** (all `onDelete: Restrict` in `prisma/schema`): `EventTemplate.placeId`, `Event.placeId`, `MatchRequest.placeId`, `PassportStamp.placeId`, `EventLocationChange.fromPlaceId` / `toPlaceId`.
- **Service:** `PlaceSvc.archive` becomes delete-or-archive. Owner check unchanged (`notFound("Place")` for a missing Place or another creator's). If no link exists, the row is deleted; otherwise `archivedAt` is set as now. An already archived Place gets the same treatment, so an unused one is removed on a second delete.
- **Race safety:** the `Restrict` foreign keys make the database refuse a delete while a link exists, including one written at the same moment. A delete refused with Prisma `P2003` falls back to archiving, so no link is ever broken.
- **Repository:** `PlaceRepo.countUses(placeId)` (the six links) and `PlaceRepo.delete(id)`.
- **Response:** stays `200 { success, data }`. Archived: the Place as today, plus `removed: false`. Removed: `{ id, removed: true }`.
- **Route comment** in `place.routes.ts` and the service doc comment updated.

## Collision analysis

- No client calls `DELETE /places/:id` today (web and mobile, `main` and `staging`, checked 2026-12-09), so the response shape change breaks nothing; a future Delete action should read `removed`.
- `GET /places/mine` (`archivedAt: null`) and the web's `archived` filter are unaffected.
- No schema change and no migration.
- Out of scope: clearing a used Place's address after its events end (needs a retention rule).
