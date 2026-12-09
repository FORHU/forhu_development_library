---
title: Admin role panel: changes in a row (app#482)
status: archived     # active until State is done, then archived
updated: 2026-12-09
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Admin role panel: changes in a row (app#482)

## Status and resume point

- **State:** done (app#497 merged into `staging` 2026-12-09; app#482 closed)
- **Done so far:**
  - RoleAssignmentControls compares against the saved roles from the server's answer; 2 new tests; roleAssignment 8/8. Full `pnpm test` passed; `pnpm validate` passed; ESLint on changed files 0 errors; `tsc` no errors in `src` (only the stale local `.next/`). Committed and pushed, [PR app#497](https://github.com/FORHU/fox-passport-republic-app/pull/497) (`Closes #482`); issue board `In progress` (rmValdez, 2026-12-08).
- **Next steps:**
  1. Browser check on dev after the next release.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `fix/admin-role-panel-refresh`, pushed, clean.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#482` (https://github.com/FORHU/fox-passport-republic-app/issues/482), closed (merged to staging).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-09

## Objective

See app#482.

## Affected repositories

- `fox-passport-republic-app`

## Deliverables & Architecture Reference

Shared small-fix package: [architecture](../../deliverables/rmValdez/2026-12-08-web-small-fixes/architecture.md), [deliverables](../../deliverables/rmValdez/2026-12-08-web-small-fixes/deliverables.md), [diagrams](../../deliverables/rmValdez/2026-12-08-web-small-fixes/diagrams.md).

## QA outcomes

See **Done so far**. `pnpm build` runs in CI.
