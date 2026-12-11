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

- **State:** in review
- **Done so far:**
  - Claimed for Antigravity in [ide-work-split.md](../../../../tasks/rmValdez/ide-work-split.md) (owner approved 2026-12-11) after confirming zero overlap with Claude Code (`_wt-api-priority` and open audit issues `api#679`, `api#680`, `api#684`) and teammates.
  - Moved [api#662](https://github.com/FORHU/fox-passport-republic-api/issues/662) to `In progress` on FoxPassport Project 29 and scaffolded deliverables under [`2026-12-11-venue-publish-requires-price/`](../../deliverables/rmValdez/2026-12-11-venue-publish-requires-price/architecture.md).
  - Implemented in isolated worktree `active_workspace/_wt-agy-api-662` (`fix/venue-publish-requires-price`, commit `e080368`):
    - Reused `assertListingPrice` (`PUBLISH_NEEDS_PRICE`) via `assertVenuePrice` (throws `AppError(..., 400)`) in `src/modules/venue/venue.service.ts` for `createVenue` (via `assertPublishableVenue`) and `updateVenue` (submitting to `pending` or editing price on live `pending`/`available` venues), while preserving unpriced `draft` saves, `deleteVenue` archiving, `AdminSvc.rejectVenue`, and off-market (`archived`/`rejected`) edits.
    - Added 12 unit tests in `tests/venue.publish-price.spec.ts` and updated fixtures in `tests/venue.draft-required-fields.spec.ts` and `tests/venue.remove-shape-drawing.spec.ts`.
  - Verification passed: local `validate`, `validate:rbac`, `lint`, `build`, targeted venue/listing-images Vitest suites (`148/148`), `/code-reviewer` (`0` blockers), and GitHub Actions CI on PR #688 (`Lint, Build & Test` pass in `5m15s`, `Vercel` pass, `Vercel Preview Comments` pass).
  - Opened PR [api#688](https://github.com/FORHU/fox-passport-republic-api/pull/688) targeting `staging` (`Closes #662`, ready for manual review and merge).
- **Next steps:**
  1. Owner reviews and manually merges [PR api#688](https://github.com/FORHU/fox-passport-republic-api/pull/688) into `staging` (auto-closes `api#662`).
  2. Run `/checkpoint` to archive this task record and sync the Development Library.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/venue-publish-requires-price` (`e080368`, pushed) in `active_workspace/_wt-agy-api-662`.
- **PRs:** [fox-passport-republic-api#688](https://github.com/FORHU/fox-passport-republic-api/pull/688) (`staging`, CI green, awaiting manual merge).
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
