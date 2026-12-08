---
title: Venues map 3D as a labelled option (app#471)
status: active     # active until State is done, then archived
updated: 2026-12-08
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Venues map 3D as a labelled option (app#471)

## Status and resume point

- **State:** in progress (PR app#502 open to `staging`, awaiting CI and review)
- **Done so far:**
  - Found the 3D view already on `main` since 2026-09-22 (`29cfd438`): globe, terrain, buildings from zoom 14, 60° tilt, behind an unlabelled mountain icon; on phones it shows once the Map tab is open (rmValdez, 2026-12-08).
  - Decision (rmValdez, 2026-12-08): 3D stays an option, off by default. The toggle now reads "3D" next to the icon. Local build against dev's API: desktop text "3D", `aria-pressed` false → true; phone shows the "3D" pill. `pnpm test` 1,668 passed; validate passed; ESLint clean; tsc no errors in `src`. [PR app#502](https://github.com/FORHU/fox-passport-republic-app/pull/502) (`Closes #471`); board `In progress` (rmValdez, 2026-12-08).
- **Next steps:**
  1. Check CI; owner review and merge (manual).
  2. On a real phone or GPU browser: terrain and buildings render, pins and the list still work in 3D.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `feat/map-3d`, pushed, clean.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#471` (https://github.com/FORHU/fox-passport-republic-app/issues/471), board status `In progress`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-08

## Affected repositories

- `fox-passport-republic-app`

## Deliverables & Architecture Reference

Shared small-fix package: [architecture](../../deliverables/rmValdez/2026-12-08-web-small-fixes/architecture.md), [deliverables](../../deliverables/rmValdez/2026-12-08-web-small-fixes/deliverables.md), [diagrams](../../deliverables/rmValdez/2026-12-08-web-small-fixes/diagrams.md).
