---
title: Events at a Venue or a Place, and location changes (api#520, api#521)
status: active     # active until State is done, then archived
updated: 2026-11-26
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Events at a Venue or a Place, and location changes (api#520, api#521)

## Status and resume point

- **State:** in progress (both PRs open; wait for CI and the repository owner)
- **Done so far:**
  - api#520: `placeId` on packages and events; `hasLocation` (venue line or live Place) in submit, admin approval, requests, bookings, match acceptance; `LOCATION_CONFLICT`; `PUT/DELETE /event-templates/:id/place`; `GET /places/event/:eventId`; responses carry name and city only; `PLACE_IN_USE` on account deletion. [PR #530](https://github.com/FORHU/fox-passport-republic-api/pull/530), stacked on #528 (rmValdez, 2026-11-26).
  - api#521: Place frozen once a booking is confirmed (`PLACE_LOCKED`); recorded moves with snapshots and reason by the Event Owner or coordinators; guests notified; material changes acknowledged; history for participants; `LOCATION_LOCKED` after start. [PR #531](https://github.com/FORHU/fox-passport-republic-api/pull/531), stacked on #530 (rmValdez, 2026-11-26).
  - Checks: `pnpm test` 250 files / 3427 tests pass; migration diff empty; validate, validate:rbac (173), build pass; lint 0 errors (rmValdez, 2026-11-26).
  - Migrations `20261127130000_event_place` and `20261127140000_event_location_changes` applied to local `foxpassportrepublic` and shared `foxpassport_dev` (rmValdez, 2026-11-26).
- **Next steps:**
  1. Merge #528, then #530, then #531 (repository owner); then #518–#521 close (merged to staging).
  2. Phase 3: api#522 (stamps per experience at a Venue or Place) and api#523 (milestones), with the seed marker api#524.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `feat/event-venue-or-place` (PR #530), `feat/place-location-changes` (PR #531), both pushed.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#520`, `#521`, board `In progress`. Epic #517.
- **Blockers and open questions:** none. Note: "never both a venue and a Place" is enforced by the API; the venue lives in another table, so a single-table database check can't express it.
- **Last verified:** 2026-11-26

## Objective

Phase 2 of epic #517: every event and package has exactly one location, a Venue or a Place, and a booked Place event's location only changes through a recorded, notified change.

## Affected repositories

- `fox-passport-republic-api`

## Deliverables & Architecture Reference

Approved epic design, sections 2.1, 2.3, 2.4, 2.9:

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-11-26-places-and-match-requests/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-11-26-places-and-match-requests/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-11-26-places-and-match-requests/diagrams.md)
