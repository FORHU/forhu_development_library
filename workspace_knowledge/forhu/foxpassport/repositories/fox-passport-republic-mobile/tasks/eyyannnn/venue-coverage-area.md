---
title: Coverage area instead of a venue radius (mobile#498)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Coverage area instead of a venue radius (mobile#498)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge). Two repositories: API and mobile.
- **Done so far:**
  - Scope chosen by eyyannnn: API + mobile, keep the pin (eyyannnn, 2026-11-27)
  - API: `VenueCoverage` enum, nullable `venues.coverageArea`, migration `20261127150000_venue_coverage_area` (matches `prisma migrate diff`), validation on create and update, 10 tests; validate, rbac, lint (0 errors), tsc OK (eyyannnn, 2026-11-27)
  - API PR [api#535](https://github.com/FORHU/fox-passport-republic-api/pull/535) → `staging` (`Part of mobile#498`); CI passed (Lint, Build & Test with migrations and the full suite on Postgres; Vercel) (eyyannnn, 2026-11-27)
  - Mobile: six coverage options replace the radius slider; the pin is sent as lat/lng and no boundary; no overlap warning; read back on edit; shown on the public venue page (eyyannnn, 2026-11-27)
  - Mobile PR [mobile#555](https://github.com/FORHU/fox-passport-republic-mobile/pull/555) → `staging` (`Closes #498`); `flutter test` 2013 passed; CI build_and_test passed; merges cleanly with #540, #546 to #553 (eyyannnn, 2026-11-27)
  - Both PRs linked to #498; card in Dev - Done (eyyannnn, 2026-11-27)
- **Next steps:**
  1. Merge api#535 first (its migration runs on merge), then mobile#555; then card to Merged at staging; remove both worktrees.
  2. Local API database: run `pnpm seed:venues`, then `npx prisma migrate resolve --rolled-back 20261126120000_venue_rule_constraints`, then `npx prisma migrate deploy`.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/venue-coverage-area` (pushed, worktree `active_workspace/fox-passport-republic-api-coverage`); `fox-passport-republic-mobile`: `feat/venue-coverage-area` (pushed, worktree `active_workspace/fox-passport-republic-mobile-coverage`), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#498` (https://github.com/FORHU/fox-passport-republic-mobile/issues/498), board status `Dev - Done`
- **Blockers and open questions:** local API integration tests can't run until the local database is migrated (a staging migration stops on 20 passport stamps without a venue). Not tried on a phone.
- **Last verified:** 2026-11-27

## Objective

Venue owners say how far their venue serves (six areas) instead of drawing a radius.

## Affected repositories

- `fox-passport-republic-api`: venue schema, validation.
- `fox-passport-republic-mobile`: venue studio, public venue page.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-coverage-area/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-coverage-area/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-coverage-area/diagrams.md)
