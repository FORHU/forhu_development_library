---
title: Clear location filter on search and packages (api#182)
status: archived
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Clear location filter on search and packages (api#182)

## Status and resume point

- **State:** done ([app#524](https://github.com/FORHU/fox-passport-republic-app/pull/524) merged into `staging` 2026-12-10; `api#182` closed)
- **Done so far:**
  - Created `fix/clear-location-filter` from `origin/staging` (`508cb9ad`) in `fox-passport-republic-app`; deliverables package written. (rmValdez, 2026-12-10)
  - Implemented scoped location-clear controls in `SearchFilters.tsx`, `booking.tsx` (`HeroSearch`), and `PackageResults.tsx`, with Vitest component tests (`5f13ae5e`, [PR app#524](https://github.com/FORHU/fox-passport-republic-app/pull/524)). Local checks passed (`validate`, `eslint` 0 errors, `tsc --noEmit`, Vitest 10/10) and GitHub CI `Lint, Build & Test` passed (4m29s). (rmValdez, 2026-12-10)
- **Next steps:** none (merged into `staging`; `api#182` closed).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `fix/clear-location-filter`.
- **PR mode:** `auto` (visibility: `ready`, from project README)
- **Issues:** `fox-passport-republic-api#182` (https://github.com/FORHU/fox-passport-republic-api/issues/182), closed (merged to staging)
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Add a clear option for active location filters on `/search`, `/`, and `/packages` that immediately removes only the location filter without affecting other applied filters.

## Affected repositories

- `fox-passport-republic-app`

## Deliverables & Architecture Reference

- **Architecture:** [architecture.md](../../deliverables/rmValdez/2026-12-10-clear-location-filter/architecture.md)
- **Execution Plan:** [deliverables.md](../../deliverables/rmValdez/2026-12-10-clear-location-filter/deliverables.md)
- **Visual Diagrams & Guide:** [diagrams.md](../../deliverables/rmValdez/2026-12-10-clear-location-filter/diagrams.md)
