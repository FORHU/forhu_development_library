---
title: Deleted gear listings stop being readable, editable and usable (api#683, audit DB-02)
status: archived   # active until State is done, then archived
updated: 2026-12-11
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Deleted gear listings stop being readable, editable and usable (api#683)

## Status and resume point

- **State:** done (PR api#687 merged into `staging` 2026-12-10 16:06 UTC, `af80ed8`; not yet on `main`)
- **IDE:** Claude Code (audit fix track, see [ide-work-split](../../../../tasks/rmValdez/ide-work-split.md)).
- **Done so far:**
  - Issue api#683 board `In progress`. Worktree `active_workspace/_wt-deleted-gear-listings`, branch `fix/deleted-gear-listings` from `staging` `3fe1661` (rmValdez, 2026-12-10).
  - Fix: deleting also sets `status = archived`; data migration `20261210160000_archive_deleted_assets` archives gear deleted earlier. `GET /v1/asset/:id` takes optional sign-in and hides deleted or not-live gear (live = `available` or `reserved`) from everyone but the owner and `queue:read` admins; mobile's owner edit screen reads drafts with the owner's token. `updateAsset` refuses deleted gear. `deletedAt` checks added to bidding, event-template attach and match, promotion scope, and match-quote listings. Existing bookings are unaffected: their flows already treat a deleted listing as unavailable.
  - New `tests/asset.deleted-listing.integration.test.ts` (7 passed on `foxpassportrepublic_gear_test`; 5 fail on `staging`). Review fix: `reserved` gear stays public.
  - Checks (2026-12-10): validate, rbac, build passed; lint 0 errors (6 warnings, same as `staging`); test 316 files passed, 1 skipped (4,253 tests); dev read-only: 0 deleted gear left un-archived. Committed `f794f00`, pushed, [PR api#687](https://github.com/FORHU/fox-passport-republic-api/pull/687) to `staging` (rmValdez, 2026-12-10).
  - Owner merged PR api#687 into `staging` (2026-12-10 16:06 UTC); api#683 closed (merged to staging), board `Dev - Done` (rmValdez, 2026-12-11).
- **Next steps:**
  1. None. Reaches dev with the next release to `main` (owner).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/deleted-gear-listings` (worktree `_wt-deleted-gear-listings`).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#683` (https://github.com/FORHU/fox-passport-republic-api/issues/683), closed (merged to staging), board `Dev - Done`. From the [audit](../../../../tasks/rmValdez/independent-engineering-audit.md), DB-02.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-11

## Objective

A deleted gear listing is gone for everyone except its owner and admins, and can't enter new quotes, bids, packages or promotions.

## Deliverables & Architecture Reference

Small fix; the design is the audit finding DB-02 in [audit-report.md](../../../../deliverables/rmValdez/2026-12-10-independent-engineering-audit/audit-report.md) and issue api#683.
