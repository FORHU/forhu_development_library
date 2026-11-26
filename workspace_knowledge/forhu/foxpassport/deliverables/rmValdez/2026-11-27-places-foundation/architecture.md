---
title: Architecture - Place foundation (api#518, api#519)
status: active
updated: 2026-11-26
created_by: rmValdez
updated_by: []
---

# Architecture: Place foundation (api#518, api#519)

Phase 1 of epic api#517. The design is the approved epic architecture, sections 2.2 (Place) and 2.3 (address privacy): [architecture.md](../2026-11-26-places-and-match-requests/architecture.md). This page records what phase 1 builds and leaves for later.

## Built in phase 1
- **Table `places`** (migration `20261127120000_add_places`, new table only): name, address line, city, province/state, country (default Philippines), lat/lng, notes, creator (`onDelete: Cascade`), archived-at, timestamps. Index on creator + archived-at.
- **Module `src/modules/place`**: routes, controller (Joi), service, repository, and `place-view.ts`.
- **Endpoints** (`/api/v1/places`, signed in): `POST /` create, `GET /mine` the creator's live Places, `GET /:id` (creator or admin; anyone else 404, since a Place is private outside an event), `PATCH /:id` (creator; not when archived), `DELETE /:id` archives (never deletes).
- **Address check**: a Philippine Place must use a province and city from the PSGC list (official names, e.g. "City of Tagaytay"), as the venue builder does; other countries as given.
- **Privacy (`place-view.ts`)**: `canSeePlaceAddress(viewer, place, access)` and `placeForViewer`. Full address for the creator, admins and admin secretaries (`queue:read`), and, through `access`, a confirmed guest, the Event Owner, Event Coordinators and accepted Suppliers. Everyone else: type, id, name, city, state, country.
- **RBAC**: the five routes are allow-listed in `tools/validate-rbac-guards.mjs` with the reason (ownership checked in the service).

## Left for later phases
- Events and packages at a Place, and computing `access` from an event: phase 2 (api#520).
- Locking edits after a confirmed booking, location history: phase 2 (api#521).
- Seed marker: api#524 (its own PR).

## Collisions
None: a new table and module; one line on `User` (`places`).
