---
title: Seed reel event prices Architecture
status: active
updated: 2026-12-18
created_by: eyyannnn
updated_by: []
---

# Seed reel event prices: architecture

`fox-passport-republic-api` (api#829, PR #830). `prisma/seeder/reel-events.seeder.ts` only.

- `packageParts(prisma, e)`: an available venue in the event's city with capacity for the guests (any such venue otherwise), and two available services (city first), cheapest first.
- Lines `<template>-venue`, `<template>-service-1/2` upserted as `matched`, `accepted`; the package price comes from the listings (`eventTemplateLines` in `src/modules/pricing/event-breakdown.ts`).
- Runs behind the seed database guard (#818/#825): the local database needs its authorization marker and `SEED_DATABASE_TARGET_ID` in `.env`.
