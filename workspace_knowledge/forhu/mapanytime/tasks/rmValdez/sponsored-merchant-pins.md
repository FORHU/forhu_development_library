---
title: Sponsored merchant map pins and priority ranking indicator
status: done
created: 2026-11-26
updated: 2026-11-26
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
pr_mode: auto
---

# Sponsored merchant map pins and priority ranking indicator

## Status and resume point

- **State:** done
- **Done so far:**
  - Evaluated merchant ad campaign data models and `liveWindowFilter`.
  - Created issue [FORHU/mapanytime-api#210](https://github.com/FORHU/mapanytime-api/issues/210).
  - Scaffolded feature deliverables package under `deliverables/rmValdez/2026-11-26-sponsored-merchant-pins/`.
  - Implemented `isSponsored` query logic and priority ordering in `StoreRepository.getNearbyStores` (`mapanytime-api`).
  - Added `isSponsored` to `NearbyStore` interface and `pinIconIdFor` in `mapanytime-market-web`.
  - Added `isSponsored` parsing to `StoreModel` and `StoreEntity` in `mapanytime-market-app`.
  - Verified unit test suites passed across all three workspaces.
  - Merged PRs #211 (API), #120 (Web), and #91 (Mobile) into `staging`.
  - Opened promotion release PRs #212 (API), #121 (Web), and #92 (Mobile) to `main`.
- **Next steps:** None (task completed).
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-api`: `staging` (`9e9ab82`, clean)
  - `mapanytime-market-web`: `staging` (`a1d7a44`, clean)
  - `mapanytime-market-app`: `staging` (`5b2add4`, clean)
- **Issues:**
  - `FORHU/mapanytime-api#210` (Closed via #211)
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-26

## Objective

Deliver priority spatial map visibility to stores running active marketing promotions across MapAnytime.
