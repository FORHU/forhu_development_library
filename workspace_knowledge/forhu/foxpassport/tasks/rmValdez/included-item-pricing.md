---
title: Included items have no price and are never add-ons (api#494)
status: active     # active until State is done, then archived
updated: 2026-12-10
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Included items have no price and are never add-ons (api#494)

## Status and resume point

- **State:** in review (PRs app#525 and api#652 to `staging`, CI passed, awaiting owner review)
- **Done so far:**
  - Worktrees from `origin/staging` (the shared app clone is used by another session): app `_wt-app-included` (`508cb9ad`), api `_wt-api-included` (`83015a6`), branch `fix/included-item-pricing` in both (rmValdez, 2026-12-10).
  - Web (api#495): store keeps each item in one list and Included items at price 0; drop zone hides the price for Included items; tests added and one old test updated (rmValdez, 2026-12-10).
  - API (api#496): `operatingHours.studioResources` validated on venue create and update; spec added (rmValdez, 2026-12-10).
  - Checks: web validate, type-check, lint (0 errors), test (248 files / 1,836), build passed. API validate, validate:rbac, lint (0 errors), tsc, build, test (301 files / 4,110) passed; a first full run had 1 failure that did not repeat on the rerun (flaky, not in the venue specs). `/code-reviewer`: one fix (a stored item without a name no longer crashes the web store); suggestion left: renaming an item to a name already in the other box is only caught by the API on save (rmValdez, 2026-12-10).
  - Committed app `c8236bbd`, api `668a885`; PRs [app#525](https://github.com/FORHU/fox-passport-republic-app/pull/525) (`Closes api#495`) and [api#652](https://github.com/FORHU/fox-passport-republic-api/pull/652) (`Closes #496`), CI passed on both (rmValdez, 2026-12-10).
- **Next steps:**
  1. Owner reviews and merges api#652 and app#525 (either order: the web already sends valid data). Then close api#494 (epic).
  2. After release to dev, check in Venue Studio ([deliverables](../../deliverables/rmValdez/2026-12-10-included-item-pricing/deliverables.md) step 6).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app` and `fox-passport-republic-api`: `fix/included-item-pricing` (worktrees `_wt-app-included`, `_wt-api-included`; pushed, clean).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#494` (epic), `#495` (web), `#496` (API); all three on the board in `QA Backlogs` (set by QA; left there, never moved back).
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
