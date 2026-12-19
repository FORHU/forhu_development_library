---
title: WUIX-03 Venue Map states and keyboard selection
status: active     # active until State is done, then archived
created_by: rmValdez
owner: rmValdez
updated_by: []
created: 2026-12-19
issue: https://github.com/FORHU/fox-passport-republic-app/issues/594
---

# WUIX-03: Venue Map purpose and recovery states

Agent: Claude (Web UI/UX, VS Code). Owner: "continue with WUIX-03" (2026-12-19).

## Objective
`/venues/map`: load errors with retry (never shown as "no venues"), search-aware empty state with Clear search, location errors with next steps, live counter, labelled search and Near me, keyboard selection synced with the map. Venues only; same links, filters, queries and route.

## Status and resume point

- **State:** in review (PR open, not merged)
- **Done so far:** issue [app#594](https://github.com/FORHU/fox-passport-republic-app/issues/594) (board `In progress`); PR [app#595](https://github.com/FORHU/fox-passport-republic-app/pull/595) (commit `250dc44d`). Checks: validate, type-check, lint (0 errors), test 2,044/2,044 (one flaky `middlewareSecrets` failure on the first run, passed alone and on rerun), build (rmValdez, 2026-12-19).
- **Next steps:** 1) owner review of app#595 (a real-browser look at `localhost:6011/venues/map`); 2) then WUIX-05 (responsive visual tokens).
- **Working branches:** `fox-passport-republic-app`: `feat/wuix-03-venue-map-states` in `active_workspace/_wt-cl-wuix03-map` (PR [#595](https://github.com/FORHU/fox-passport-republic-app/pull/595))
- **PR mode:** `auto` (visibility: `ready`). Owner: open PRs, never merge.
