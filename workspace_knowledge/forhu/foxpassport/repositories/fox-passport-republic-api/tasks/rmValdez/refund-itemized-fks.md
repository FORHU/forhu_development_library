---
title: Restore the three refunds foreign keys (api#682, audit DB-01)
status: archived   # active until State is done, then archived
updated: 2026-12-11
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Restore the three refunds foreign keys (api#682)

## Status and resume point

- **State:** done (PR api#685 merged into `staging` 2026-12-10 15:53 UTC, `8fbaad0`; not yet on `main`)
- **IDE:** Claude Code (audit fix track, see [ide-work-split](../../../../tasks/rmValdez/ide-work-split.md)).
- **Done so far:**
  - Owner asked for api#681, #682 and #683 together (2026-12-10). Issue api#682 board `In progress`. Worktree `active_workspace/_wt-refund-foreign-keys`, branch `fix/refund-foreign-keys` from `staging` `3fe1661` (rmValdez, 2026-12-10).
  - Cause confirmed: `money.prisma` kept `assetTransactionId`, `serviceTransactionId`, `initiatedByAdminId` as plain scalars, so auto-generated diffs dropped the hand-added keys; last dropped by `20260922085243`, never restored.
  - Fix: the three declared as relations (`onDelete: SetNull`, as the earlier restores), back-relations on `EventAssetTransaction`, `EventServiceTransaction`, `User` (`RefundInitiatedByAdmin`). Migration `20261210150000_refund_itemized_relations`: stops with counts if any refund points at a missing row, then adds each key only if absent.
  - Checked on a fresh `foxpassportrepublic_fk_test` (local Docker): all migrations apply, the three keys exist (SET NULL), `prisma migrate diff` from the database to the schema is empty; with an orphan the migration stops and adds nothing; it reruns cleanly. New `tests/refund-itemized-fks.integration.test.ts` (3 passed).
  - Checks (2026-12-10): validate, rbac, build passed; lint 0 errors (6 warnings, same as `staging`); test 316 files passed, 1 skipped (13 first failed to load without a Stripe key in the worktree, then passed with the CI placeholder); dev read-only: 0 orphaned refunds, the 3 keys missing there; CI passed. Committed `9c1392c`, pushed, [PR api#685](https://github.com/FORHU/fox-passport-republic-api/pull/685) to `staging` (rmValdez, 2026-12-10).
  - Owner merged PR api#685 into `staging` (2026-12-10 15:53 UTC); api#682 closed (merged to staging), board `Dev - Done` (rmValdez, 2026-12-11).
- **Next steps:**
  1. After the next release to `main` (owner): check the three keys exist on dev (read-only).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/refund-foreign-keys` (worktree `_wt-refund-foreign-keys`).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#682` (https://github.com/FORHU/fox-passport-republic-api/issues/682), closed (merged to staging), board `Dev - Done`. From the [audit](../../../../tasks/rmValdez/independent-engineering-audit.md), DB-01.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-11

## Objective

The database refuses itemized refunds that point at missing lines or admins, and no future migration drops those keys again.

## Deliverables & Architecture Reference

Small fix; the design is the audit finding DB-01 in [audit-report.md](../../../../deliverables/rmValdez/2026-12-10-independent-engineering-audit/audit-report.md) and issue api#682.
