---
title: Guest count box grows with the number (app#470)
status: archived     # active until State is done, then archived
updated: 2026-12-09
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Guest count box grows with the number (app#470)

## Status and resume point

- **State:** done (app#498 merged into `staging` 2026-12-09; app#470 closed)
- **Done so far:**
  - MatchConfig guest input width in ch from the digit count, min w-16, max 12rem, aria-label; 1 new test; matchConfigDetails 5/5. Full `pnpm test` passed; `pnpm validate` passed; ESLint on changed files 0 errors; `tsc` no errors in `src` (only the stale local `.next/`). Committed and pushed, [PR app#498](https://github.com/FORHU/fox-passport-republic-app/pull/498) (`Closes #470`); issue board `In progress` (rmValdez, 2026-12-08).
- **Next steps:**
  1. Browser check on dev after the next release.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `fix/guest-count-width`, pushed, clean.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#470` (https://github.com/FORHU/fox-passport-republic-app/issues/470), closed (merged to staging).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-09

## Objective

See app#470.

## Affected repositories

- `fox-passport-republic-app`

## Deliverables & Architecture Reference

Shared small-fix package: [architecture](../../deliverables/rmValdez/2026-12-08-web-small-fixes/architecture.md), [deliverables](../../deliverables/rmValdez/2026-12-08-web-small-fixes/deliverables.md), [diagrams](../../deliverables/rmValdez/2026-12-08-web-small-fixes/diagrams.md).

## QA outcomes

See **Done so far**. `pnpm build` runs in CI.
