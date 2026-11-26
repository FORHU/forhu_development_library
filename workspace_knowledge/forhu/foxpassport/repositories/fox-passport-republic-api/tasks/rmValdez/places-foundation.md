---
title: Place foundation (api#518, api#519)
status: active     # active until State is done, then archived
updated: 2026-11-26
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Place foundation (api#518, api#519)

## Status and resume point

- **State:** in progress (PR #528 open; waits for CI and the repository owner)
- **Done so far:**
  - Place model, migration, module, privacy rule, RBAC entries, 19 tests (rmValdez, 2026-11-26).
  - Checks: validate pass, validate:rbac pass (173, at baseline), lint 0 errors (6 pre-existing warnings), build pass, `pnpm test` 248 files / 3396 tests pass on the local test database, migration diff empty (rmValdez, 2026-11-26).
  - PR #528 opened; `20261127120000_add_places` applied to local `foxpassportrepublic` and shared `foxpassport_dev` (rmValdez, 2026-11-26).
- **Next steps:**
  1. CI on [PR #528](https://github.com/FORHU/fox-passport-republic-api/pull/528); repository owner merges; then #518 and #519 close (merged to staging).
  2. Phase 2 (api#520, api#521) in [experiences-venue-or-place.md](../../../../tasks/rmValdez/experiences-venue-or-place.md).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `feat/places-foundation` from `staging` `42ce259`, pushed, PR #528.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#518`, `#519`, board `In progress`. Epic #517.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-26

## Objective

Phase 1 of epic #517: Places that their creator makes and reuses, and one API rule for who sees a Place's street address.

## Affected repositories

- `fox-passport-republic-api`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-11-27-places-foundation/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-11-27-places-foundation/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-11-27-places-foundation/diagrams.md)
