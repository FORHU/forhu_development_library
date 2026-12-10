---
title: Included items have no price and are never add-ons (api#494)
status: archived     # active until State is done, then archived
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Included items have no price and are never add-ons (api#494)

## Status and resume point

- **State:** done (api#652 then app#525 merged into `staging` 2026-12-10; api#494, #495, #496 closed)
- **Done so far:**
  - Worktrees from `origin/staging` (the shared app clone is used by another session): app `_wt-app-included` (`508cb9ad`), api `_wt-api-included` (`83015a6`), branch `fix/included-item-pricing` in both (rmValdez, 2026-12-10).
  - Web (api#495): store keeps each item in one list and Included items at price 0; drop zone hides the price for Included items; tests added and one old test updated (rmValdez, 2026-12-10).
  - API (api#496): `operatingHours.studioResources` validated on venue create and update; spec added (rmValdez, 2026-12-10).
  - Checks: web validate, type-check, lint (0 errors), test (248 files / 1,836), build passed. API validate, validate:rbac, lint (0 errors), tsc, build, test (301 files / 4,110) passed; a first full run had 1 failure that did not repeat on the rerun (flaky, not in the venue specs). `/code-reviewer`: one fix (a stored item without a name no longer crashes the web store); suggestion left: renaming an item to a name already in the other box is only caught by the API on save (rmValdez, 2026-12-10).
  - Committed app `c8236bbd`, api `668a885`; PRs [app#525](https://github.com/FORHU/fox-passport-republic-app/pull/525) (`Closes api#495`) and [api#652](https://github.com/FORHU/fox-passport-republic-api/pull/652) (`Closes #496`), CI passed on both (rmValdez, 2026-12-10).
  - Owner authorized the merge (2026-12-10): api#652 merged `3f7c841c`, app#525 merged `122e57dc` (06:18 UTC). `staging` merges do not deploy (dev deploys from `main`). api#495, #496 and the epic api#494 closed as delivered to `staging` (rmValdez, 2026-12-10).
- **Next steps:**
  1. After the next release to dev, check in Venue Studio ([deliverables](../../deliverables/rmValdez/2026-12-10-included-item-pricing/deliverables.md) step 6).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app` and `fox-passport-republic-api`: `fix/included-item-pricing` (merged; worktrees `_wt-app-included`, `_wt-api-included` clean, branches kept).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#494` (epic), `#495` (web), `#496` (API); closed (merged to staging); on the board in `QA Backlogs` (set by QA; left there, never moved back).
- **Blockers and open questions:** none. Decision taken: the API refuses (does not silently strip) a price on an Included item; moving an item between boxes is allowed and re-enables pricing.
- **Last verified:** 2026-12-10

## Objective

An item marked Included in the venue builder has no price and can't also be an add-on, on the web and in the API, for create and edit.

## Affected repositories

- `fox-passport-republic-app`: venue builder store, `FeatureDropZone`, tests.
- `fox-passport-republic-api`: venue controller validation, spec.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-10-included-item-pricing/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-10-included-item-pricing/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-10-included-item-pricing/diagrams.md)
