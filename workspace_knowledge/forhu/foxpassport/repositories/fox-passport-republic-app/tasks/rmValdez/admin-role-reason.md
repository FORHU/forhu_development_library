---
title: Admin role changes ask for a reason (app#476)
status: active     # active until State is done, then archived
updated: 2026-12-08
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Admin role changes ask for a reason (app#476)

## Status and resume point

- **State:** in progress (PR app#499 open to `staging`, stacked on PR app#497; awaiting CI and review)
- **Done so far:**
  - Required "Reason for this change" box in `RoleAssignmentControls`; both Apply buttons disabled without it; trimmed reason sent as `reason` on both role endpoints (api#608 records it); shown back in the toast; cleared after each save; `maxLength` 500. Built on `fix/admin-role-panel-refresh` (app#482, same panel). `roleAssignment.test.tsx` 11/11 (3 new); full `pnpm test` 1,673 passed; `pnpm validate` passed; ESLint on changed files clean; `tsc` no errors in `src`. [PR app#499](https://github.com/FORHU/fox-passport-republic-app/pull/499) (`Closes #476`); board `In progress` (rmValdez, 2026-12-08).
- **Next steps:**
  1. Merge PR app#497 first, then app#499 (manual); check CI.
  2. After release: small API follow-up to make `reason` required (from the issue); not started.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `feat/admin-role-reason` (from `fix/admin-role-panel-refresh`), pushed, clean.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#476` (https://github.com/FORHU/fox-passport-republic-app/issues/476), board status `In progress`. Depends on api#608 (merged).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-08

## Objective

See app#476: every admin role override says why.

## Affected repositories

- `fox-passport-republic-app`

## Deliverables & Architecture Reference

Shared small-fix package: [architecture](../../deliverables/rmValdez/2026-12-08-web-small-fixes/architecture.md), [deliverables](../../deliverables/rmValdez/2026-12-08-web-small-fixes/deliverables.md), [diagrams](../../deliverables/rmValdez/2026-12-08-web-small-fixes/diagrams.md).

## QA outcomes

See **Done so far**. `pnpm build` runs in CI.
