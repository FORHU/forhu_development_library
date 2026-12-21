---
title: Location-based reels (api#646)
status: done
updated: 2026-12-21
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Location-based reels (api#646)

## Status and resume point

- **State:** done (api#693, app#558 and mobile#654 merged into staging; closed 2026-12-21)
- **Done so far:** API done: api#693 opened and linked, full suite 4,336 passed. Web screens written but not type-checked or tested. (eyyannnn, 2026-12-11)
- **Next steps:** web PR [app#558](https://github.com/FORHU/fox-passport-republic-app/pull/558) and mobile PR [mobile#654](https://github.com/FORHU/fox-passport-republic-mobile/pull/654) are open; api#693 merged. Web checks: validate, type-check, lint, 1976 tests, build. Mobile checks: analyze, format, 2429 tests (9 new). Left: try it in a browser and on a phone or emulator; merge on the owner or lead's approval. Mobile place picker is Philippines only (province and city lists of a Place); web lets any country. Web has no phone-position guess for the place when posting; mobile does. (eyyannnn, 2026-12-14)
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/location-reels` (pushed, [api#693](https://github.com/FORHU/fox-passport-republic-api/pull/693), CI running at checkpoint); `fox-passport-republic-app` (clone `fox-passport-republic-app-notif`): `feat/location-reels` (pushed, app#558); `fox-passport-republic-mobile` (clone `fox-passport-republic-mobile-notif`): `feat/location-reels` from `origin/staging` (pushed, mobile#654)
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-api#646` (https://github.com/FORHU/fox-passport-republic-api/issues/646), board status `In progress`
- **Blockers and open questions:** removing the other existing video posts from the local database before re-seeding is not done.
- **Library:** [forhu_development_library#205](https://github.com/FORHU/forhu_development_library/pull/205), merged into `staging` 2026-12-11.
- **Last verified:** 2026-12-11

## Deliverables & Architecture Reference

[Architecture](../../deliverables/eyyannnn/2026-12-11-location-reels/architecture.md) · [Execution plan](../../deliverables/eyyannnn/2026-12-11-location-reels/deliverables.md) · [Diagrams](../../deliverables/eyyannnn/2026-12-11-location-reels/diagrams.md)
