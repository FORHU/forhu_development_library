---
title: Host dashboard cards - no colored left edge, full-color venue photos
status: done
updated: 2026-12-04
created_by: Luwijiiiiiiii
updated_by: [Luwijiiiiiiii]
owner: Luwijiiiiiiii
---

# Host dashboard cards - no colored left edge, full-color venue photos

## Status and resume point

- **State:** done (PR app#463 merged into `staging` by the owner, 2026-12-04 03:46 UTC; app#462 closed, board Merged at staging)
- **Done so far:** issue app#462 created and set to In progress (Size XS) on board 29; branch cut from `origin/staging`; left edge removed from My Venues and My Events cards, grayscale removed from My Venues photos. Local checks: lint pass (touched files), validate pass, type-check pass for `src` (only stale `.next/types` from the landing branch fail), dashboard tests 42/42 pass; full suite 1498/1499 pass, the 1 failure is the known `permissions.test.ts` comparing against the local API clone on `feat/527` (skipped in CI), unrelated; build pass, type-check pass after build regenerated `.next/types`; `/code-reviewer` pass, no blockers; user checked it in the dev server; PR app#463 opened (commit `2ed59f51`), CI Lint, Build & Test pass; app#462 moved to Dev - Done (Luwijiiiiiiii, 2026-12-03).
- **Next steps:** 1. When `staging` is merged into `main`, move app#462 to **To QA**.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` ([library PR #191](https://github.com/FORHU/forhu_development_library/pull/191) to `staging`, left for the owner); `fox-passport-republic-app`: `fix/host-card-styling` (commit `2ed59f51`, from `origin/staging` `40f09cb7`), PR [app#463](https://github.com/FORHU/fox-passport-republic-app/pull/463)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** [app#462](https://github.com/FORHU/fox-passport-republic-app/issues/462), closed (merged to staging), board status Merged at staging
- **Blockers and open questions:** none
- **Last verified:** 2026-12-04 (app#463 MERGED into `staging`)

## Objective

Make venue photos on My Venues show in full color for every status, and remove the colored left edge from My Venues and My Events cards.

## Affected repositories

- `fox-passport-republic-app`: `VenuesSection.tsx`, `EventsSection.tsx`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-12-03-host-card-styling/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-12-03-host-card-styling/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-12-03-host-card-styling/diagrams.md)

## Requirements

- **In scope:** My Venues card edge and photo grayscale; My Events card edge (user's choice, 2026-12-03).
- **Out of scope:** status chips, Pending Admin Review row, Assets and Services lists (never had these styles).

## Acceptance criteria

See [deliverables.md section 3](../../deliverables/Luwijiiiiiiii/2026-12-03-host-card-styling/deliverables.md#3-acceptance-criteria).

## Testing requirements

Mirror `ci.yml`: `pnpm lint`, `pnpm validate`, `pnpm build`, `pnpm test --run` (uppercase `C:` path).
