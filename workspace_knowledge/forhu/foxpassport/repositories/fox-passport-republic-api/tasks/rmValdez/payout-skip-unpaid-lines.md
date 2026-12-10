---
title: Event payouts skip suppliers whose line was declined or replaced (api#660, audit INT-01)
status: archived
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Event payouts skip suppliers whose line was declined or replaced (api#660)

## Status and resume point

- **State:** done (PR api#661 merged to `staging` 2026-12-10; deploys to dev with the next `staging` → `main` release)
- **IDE:** Claude Code (audit fix track, see [ide-work-split](../../../../tasks/rmValdez/ide-work-split.md)).
- **Done so far:**
  - Owner picked INT-01 as the first audit fix (2026-12-10). Issue api#660 created, board `In progress`. Worktree `_wt-api-int01`, branch `fix/payout-skip-unpaid-lines` from `staging` `3f7c841` (rmValdez, 2026-12-10).
  - Fix in `PayoutSvc.createPayoutsForEventBooking`: the gear, service and venue loops pay only lines not in `UNPAID_LINE_STATUSES` (`rejected`, `cancelled`). That is the set the Event Foxer's commission already used, so a declined or replaced Supplier, and any investor share on such a venue line, gets nothing. The direct-venue-booking check still looks at the booking's shape, and the Event Foxer's payout is unchanged (rmValdez, 2026-12-10).
  - New `tests/payout.event-unpaid-lines.spec.ts` (8): no pay for rejected or cancelled lines of each kind; no investor share on a declined venue; the replacement paid once; approved, pending and pending-provider-confirmation lines and a direct venue booking paid as before. Against the old `staging` code its 4 bug tests fail and its 4 "as before" tests pass (rmValdez, 2026-12-10).
  - Checks so far: validate, validate:rbac, lint (0 errors; 6 warnings already on `staging`), tsc, build passed; payout specs passed (rmValdez, 2026-12-10).
  - Full local suite: its DB-backed specs fail with `ColumnNotFound` because the local `foxpassportrepublic_test` has migrations not yet applied (`prisma migrate status`). Antigravity shares that DB, so I didn't migrate it. The two payout specs that cover this change passed. `/code-reviewer`: no blockers. Committed, pushed, and PR https://github.com/FORHU/fox-passport-republic-api/pull/661 opened to `staging` (`Closes #660`) (rmValdez, 2026-12-10).
- **Next steps:**
  1. After the next release to dev: complete a booking where a Supplier was replaced; only the replacement gets a payout row.
  2. Payouts already sent to declined or replaced Suppliers on dev, if any, are not reversed by this fix. That's a separate decision for the owner.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/payout-skip-unpaid-lines` (worktree `_wt-api-int01`, committed and pushed; PR api#661).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#660` (https://github.com/FORHU/fox-passport-republic-api/issues/660), closed (merged to staging), board `Dev - Done`. From the [audit](../../../../tasks/rmValdez/independent-engineering-audit.md), INT-01.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

## Objective

When an event booking completes, only Suppliers whose line the client is paying for are paid: no payout to a Supplier who declined or was replaced, and no investor share on such a venue line.

## Affected repositories

- `fox-passport-republic-api`: `src/modules/payout/payout.service.ts`, new spec.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-12-10-payout-skip-unpaid-lines/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-12-10-payout-skip-unpaid-lines/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-12-10-payout-skip-unpaid-lines/diagrams.md)
