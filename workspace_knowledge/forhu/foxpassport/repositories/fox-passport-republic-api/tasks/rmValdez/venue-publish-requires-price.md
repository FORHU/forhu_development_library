---
title: A venue cannot be published without a price (api#662)
status: active
updated: 2026-12-11
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# A venue cannot be published without a price (api#662)

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Claimed for Antigravity in [ide-work-split.md](../../../../tasks/rmValdez/ide-work-split.md) (owner approved 2026-12-11) after confirming zero overlap with Claude Code (`_wt-api-priority` and open audit issues `api#679`, `api#680`, `api#684`) and teammates.
  - Moved [api#662](https://github.com/FORHU/fox-passport-republic-api/issues/662) to `In progress` on FoxPassport Project 29.
  - Scaffolded deliverables package under [`2026-12-11-venue-publish-requires-price/`](../../deliverables/rmValdez/2026-12-11-venue-publish-requires-price/architecture.md).
- **Next steps:**
  1. Create isolated worktree `active_workspace/_wt-agy-api-662` on branch `fix/venue-publish-requires-price` from `origin/staging` (`af80ed8`).
  2. Enforce `assertListingPrice` (`PUBLISH_NEEDS_PRICE`) via `AppError(..., 400)` in `VenueSvc.createVenue` and `VenueSvc.updateVenue`.
  3. Add `tests/venue.publish-price.spec.ts`, verify all existing venue specs pass, and run all 5 API checks (`validate`, `validate:rbac`, `lint`, `test`, `build`).
  4. Run `/code-reviewer`, push branch, and open PR targeting `staging` (`Closes #662`, manual merge).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/venue-publish-requires-price` in `active_workspace/_wt-agy-api-662` (creating next).
- **PR mode:** `auto` (visibility: `ready`, from project README; code PRs are never auto-merged)
- **Issues:** `fox-passport-republic-api#662` (https://github.com/FORHU/fox-passport-republic-api/issues/662), board `In progress`. Refs `api#648`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-11

## Objective

Prevent venues from being published (`pending` or `available`) or updated on-market with a `price` of `0` or less (or missing), while keeping unpriced `draft` saves and `archived`/`rejected` transitions working.

## Affected repositories

- `fox-passport-republic-api`: `src/modules/venue/venue.service.ts`, `src/utils/listing-images.ts` (comment only if needed), `tests/venue.publish-price.spec.ts`, and any venue spec fixtures that published without `price`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-11-venue-publish-requires-price/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-11-venue-publish-requires-price/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-11-venue-publish-requires-price/diagrams.md)
