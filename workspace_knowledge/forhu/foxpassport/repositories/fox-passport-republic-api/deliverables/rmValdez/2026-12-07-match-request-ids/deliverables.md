---
title: Match requests take every record id (api#618) – deliverables
status: active
updated: 2026-12-07
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Deliverables: api#618

- [x] Issue api#618, under epic api#517, board `In progress`.
- [x] `recordId` rule for `foxerId`, `templateId`, `venueId`, `placeId`, `listingId`.
- [x] `tests/match-request.ids.spec.ts`: a sign-up id as Foxer, own ids for package, venue and listing, empty or oversized ids refused.
- [x] Five checks (`validate`, `validate:rbac`, `lint`, `test`, `build`); PR api#619 to `staging` with `Closes #618`, CI passed.
- [x] Live recheck with a sign-up Foxer on a local API.
