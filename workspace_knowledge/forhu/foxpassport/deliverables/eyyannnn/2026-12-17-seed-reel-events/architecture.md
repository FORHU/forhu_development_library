---
title: Seed reel events Architecture
status: active
updated: 2026-12-17
created_by: eyyannnn
updated_by: []
---

# Seed reel events: architecture

`fox-passport-republic-api` (api#822, PR #823). One new standalone seeder, `prisma/seeder/reel-events.seeder.ts`, and a `seed:reel-events` script. No code under `src/` changes.

| Row | Why |
|---|---|
| `EventTemplate` (published, public, `lat`/`lng`, `targetCity`) + `File` image | `GET /event-templates/browse?city=` returns it; the app pins it on the Home map |
| `Event` from the template, upcoming | what the reel points at |
| `Post` `event_announcement` with `eventId` and a MinIO video | the reel, with the event and I'm in |

Ids are fixed (`seed-reel-event-<n>`), so a rerun upserts instead of duplicating. Local database and local MinIO only.
