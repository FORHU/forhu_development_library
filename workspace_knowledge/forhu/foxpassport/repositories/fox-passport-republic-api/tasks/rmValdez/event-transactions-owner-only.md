---
title: Remove the unscoped POST /event-transactions (api#676, audit SEC-02)
status: archived   # active until State is done, then archived
updated: 2026-12-10
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Remove the unscoped POST /event-transactions (api#676)

## Status and resume point

- **State:** done (PR api#677 merged into `staging` 2026-12-10 09:22 UTC, `c5a6c6a`; CI Lint, Build & Test passed)
- **IDE:** Claude Code (audit fix track, see [ide-work-split](../../../../tasks/rmValdez/ide-work-split.md)).
- **Done so far:**
  - Started after SEC-01 passed CI and was ready for review (owner's order, 2026-12-10); kept separate from the other security fixes. Issue api#676, board `In progress`. Worktree `_wt-api-sec02`, branch `fix/event-transactions-owner-only` from `staging` `a0b7bb5` (rmValdez, 2026-12-10).
  - Checked the owner's five points: no client calls the route (web, mobile, partners app); lines are created only by the server (`MatchSvc`, `MatchRequestSvc`) through the service; replacement and reschedule are scoped to the event's Event Foxer (`organizerId`); line answers to the line's provider, line cancel to the booking owner (`TransactionStatusSvc`); the module has no admin route (rmValdez, 2026-12-10).
  - Fix: removed the route and `EventTransactionCtrl.createTransactions`; the service stays. New `tests/event-transaction.routes-scoped.spec.ts` (3; 1 fails on old `staging`). validate, rbac, lint (0 errors), tsc, build passed; 164 related specs passed. PR https://github.com/FORHU/fox-passport-republic-api/pull/677 (`Closes #676`) (rmValdez, 2026-12-10).
- **Next steps:**
  1. Done: CI passed, the owner merged api#677; api#676 closed (merged to staging), board Dev - Done (rmValdez, 2026-12-10).
  2. Next in the audit: SEC-03 (S3 private bucket fallback and signing any key), its own worktree and PR.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/event-transactions-owner-only` (worktree `_wt-api-sec02`, committed and pushed; PR api#677).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#676` (https://github.com/FORHU/fox-passport-republic-api/issues/676), board `In progress`. From the [audit](../../../../tasks/rmValdez/independent-engineering-audit.md), SEC-02.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

## Objective

No one can add charge lines to an event that isn't theirs; the legitimate package and quotation flows keep working.

## Affected repositories

- `fox-passport-republic-api`: `event-transaction.routes.ts`, `event-transaction.controller.ts`, new spec.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-12-10-event-transactions-owner-only/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-12-10-event-transactions-owner-only/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-12-10-event-transactions-owner-only/diagrams.md)
