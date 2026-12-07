---
title: Match requests take every record id (api#618) – architecture
status: active
updated: 2026-12-07
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Match requests take every record id (api#618)

## Problem

`/v1/match-requests` validated `foxerId`, `templateId`, `venueId`, `placeId` and the quotation's `listingId` with `Joi.string().uuid()`. Accounts made by sign-up get Better Auth ids (32 letters and digits, no `generateId` set), so an Event Foxer who signed up could never be sent a request: 400 `"foxerId" must be a valid GUID`. Seeded packages with their own ids were refused the same way (web test, 2026-12-04). Found by the mobile#534 live check, 2026-12-07.

## Design

- One rule in `match-request.controller.ts`: `recordId = Joi.string().trim().min(1).max(100)`, used for those five fields.
- Safe because no id column is `@db.Uuid` (all text): an unknown id reaches the service, which already answers 404 (`Foxer`, `Venue`, `Place`, package, listing). Who may send and receive is unchanged (api#608, checked in the service from stored accounts).
- No schema change, no migration, no client change (web and mobile already send the id they have).

## Collisions

- None with open work. Same bug class outside this issue: `booking/attendee.controller.ts` checks `userId` with `.uuid()` (follow-up, not changed here).
