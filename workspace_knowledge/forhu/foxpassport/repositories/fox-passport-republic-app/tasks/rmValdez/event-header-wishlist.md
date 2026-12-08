---
title: Event page header: Add to wishlist, Propose Partnership for proposers (app#468)
status: active     # active until State is done, then archived
updated: 2026-12-08
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Event page header: Add to wishlist, Propose Partnership for proposers (app#468)

## Status and resume point

- **State:** in progress (PR app#500 open to `staging`, awaiting CI and review)
- **Done so far:**
  - `EventDetailView` header: "Add to wishlist" / "In your wishlist"; "Propose Partnership" only with `partnership:propose` (API grants it to `investor` alone, `src/types/permissions.ts:324`, and requires it on proposals). Removed the sign-in and apply-investor redirects that came with showing it to everyone. New `EventDetailViewHeader.test.tsx` 3/3; `pnpm test` 1,671 passed; `pnpm validate` passed; ESLint clean; `tsc` no errors in `src`. Prettier's reformat of unrelated lines left out. [PR app#500](https://github.com/FORHU/fox-passport-republic-app/pull/500) (`Closes #468`); board `In progress` (rmValdez, 2026-12-08).
  - Double-check found the mobile-width view's heart button still named "Save to favorites" for screen readers: now "Add to wishlist" / "Remove from wishlist" (`657f0f59`, pushed); PR description corrected (it had said the mobile view had neither button). `pnpm test` 1,671 passed, validate passed (rmValdez, 2026-12-08).
- **Next steps:**
  1. Check CI on the second commit; owner review and merge (manual).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `feat/event-header-wishlist`, pushed, clean.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#468` (https://github.com/FORHU/fox-passport-republic-app/issues/468), board status `In progress`. Parent app#465.
- **Blockers and open questions:** Interpretation recorded in the PR: "provider role" = holds `partnership:propose` (only investors can propose).
- **Last verified:** 2026-12-08

## Affected repositories

- `fox-passport-republic-app`

## Deliverables & Architecture Reference

Shared small-fix package: [architecture](../../deliverables/rmValdez/2026-12-08-web-small-fixes/architecture.md), [deliverables](../../deliverables/rmValdez/2026-12-08-web-small-fixes/deliverables.md), [diagrams](../../deliverables/rmValdez/2026-12-08-web-small-fixes/diagrams.md).
