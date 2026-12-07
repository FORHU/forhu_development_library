---
title: Store a Supplier's decline reason and note (api#476)
status: done
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Store a Supplier's decline reason and note (api#476)

## Status and resume point

- **State:** done (merged to `staging` 2026-11-25, card in Merged at staging)
- **Done so far:**
  - Issue api#476; branch; plan (eyyannnn, 2026-11-25)
  - Schema `SupplierDeclineReason` + `declineReason` / `declineNote` on the three transaction tables; migration `20261125100000_supplier_decline_reason` (checked: new type and nullable columns only) (eyyannnn, 2026-11-25)
  - Review endpoint takes `reason` / `note` on reject and decline (note required for other, none without a reason, max 300); `already_booked` → busy when no cause; transition stores them (cleared when none given); booked-event detail and needs-attention return them on a declined line (citizen view unchanged); decline notification names the reason (eyyannnn, 2026-11-25)
  - Tests: `tests/review-decline-reason.spec.ts` (11, pass), `tests/decline-reason-text.spec.ts` (2, pass), 3 new cases in `tests/transaction-status.integration.test.ts` (need the test DB migrated) (eyyannnn, 2026-11-25)
  - Test DB migrated (`prisma migrate deploy` on `foxpassportrepublic_test`, URL derived from `.env` as `tests/env.setup.ts` does); full suite run; `event-conflict.spec.ts` expectation updated for the new fields; code review (no blockers); PR [api#488](https://github.com/FORHU/fox-passport-republic-api/pull/488) to `staging`, linked to #476 (eyyannnn, 2026-11-25)
- **Next steps:**
  1. Review of api#488; on merge to `staging`, move #476 to To QA.
  2. Mobile follow-up: send the reason and note from the decline sheet (add the note field); show them on the booked event.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/supplier-decline-reason` (pushed, clean), PR api#488
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#476` (https://github.com/FORHU/fox-passport-republic-api/issues/476), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-25

## Objective

Store the reason a venue or Provider gives when it turns down or leaves a booking, plus an optional note, and show them to the Event Foxer, so mobile#511's decline sheet reaches them.

## Affected repositories

- `fox-passport-republic-api`: schema, review endpoint, transition, booked-event and needs-attention responses, notification.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-25-supplier-decline-reason/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-25-supplier-decline-reason/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-25-supplier-decline-reason/diagrams.md)

## Requirements

- **In scope:** storing, validating and returning the reason and note; the notification.
- **Out of scope:** mobile and web (follow-ups); showing the reason to the citizen.

## Acceptance criteria

See the execution plan.

## Testing requirements

`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.

## QA outcomes

Final, 2026-11-25: the test DB was migrated, and the full `pnpm test` run gave 3164 of 3165 passed. The one failure was `event-conflict.spec.ts` expecting the old issue shape (it lacked `declineReason` and `declineNote`). After the fix, that file plus the decline specs and the transaction-status integration test pass: 94 of 94. CI on api#488: see the PR.

First run 2026-11-25 on `feat/supplier-decline-reason` (uncommitted):

- `pnpm validate`: passed
- `pnpm validate:rbac`: passed (0 banned guards)
- `pnpm lint`: 0 errors, 6 warnings, all in `venue.controller.ts` (already there, not touched)
- `pnpm build`: passed
- `tsc --noEmit`: passed
- `pnpm test`: blocked. `review-decline-reason.spec.ts` (11) and `decline-reason-text.spec.ts` (2) pass; `transaction-status.integration.test.ts` fails at its first query with "column `event_asset_transactions.declineReason` does not exist" because the test DB isn't migrated. Full suite not run.
