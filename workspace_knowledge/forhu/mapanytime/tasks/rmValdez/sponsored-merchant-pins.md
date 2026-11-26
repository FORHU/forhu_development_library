---
title: Sponsored merchant map pins and priority ranking indicator
status: in progress
created: 2026-11-26
updated: 2026-11-26
created_by: rmValdez
updated_by: []
owner: rmValdez
pr_mode: auto
---

# Sponsored merchant map pins and priority ranking indicator

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Evaluated merchant ad campaign data models and `liveWindowFilter`.
  - Created issue [FORHU/mapanytime-api#210](https://github.com/FORHU/mapanytime-api/issues/210).
  - Scaffolded feature deliverables package under `deliverables/rmValdez/2026-11-26-sponsored-merchant-pins/`.
  - Created task branch `feat/sponsored-merchant-pins` from `staging` in `mapanytime-api`, `mapanytime-market-web`, and `mapanytime-market-app`.
- **Next steps:**
  1. Implement `isSponsored` query logic in `StoreRepository.getNearbyStores` (`mapanytime-api`).
  2. Update unit test suite in `mapanytime-api`.
  3. Wire visual indicators in `mapanytime-market-web` and `mapanytime-market-app`.
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-api`: `feat/sponsored-merchant-pins` (clean)
  - `mapanytime-market-web`: `feat/sponsored-merchant-pins` (clean)
  - `mapanytime-market-app`: `feat/sponsored-merchant-pins` (clean)
- **Issues:**
  - `FORHU/mapanytime-api#210` (In progress)
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-26

## Objective

Deliver priority spatial map visibility to stores running active marketing promotions across MapAnytime.
