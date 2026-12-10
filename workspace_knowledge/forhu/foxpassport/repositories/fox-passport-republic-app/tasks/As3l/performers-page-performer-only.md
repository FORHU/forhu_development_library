---
title: Performers page lists non-performer services (app#325)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Performers page lists non-performer services (app#325)

## Status and resume point

- **State:** done (merged into `staging`: `app#351` (2026-11-19); archived by rmValdez, 2026-12-10)
- **Done so far:** Confirmed the cause on `origin/staging`: `HostPerformersClient` never filters `initialServices` with `isPerformerService`. Created `fix/performers-page-performer-only` from `origin/staging` at `79429527` and moved #325 to In progress. (As3l, 2026-11-19) Implemented: `HostPerformersClient` creates its state as `initialServices.filter(isPerformerService)`, so the grid and the stats strip count performer gigs only. Added `src/__tests__/dashboard/hostPerformersClient.test.tsx` (2 tests; both fail without the fix). `/code-reviewer`: pass. (As3l, 2026-11-19) Committed `ab497978`, pushed, and opened PR #351 to `staging` (Open, awaiting review). CI `Lint, Build & Test` passed (3m2s). (As3l, 2026-11-19)
- **Next steps:** 1. Browser check as `servicefoxer@example.com`. 2. Mark done. 3. The lead reviews and merges PR #351 (manual).
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/performers-page-performer-only` (from `origin/staging` at `79429527`), pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/351, Open (Awaiting review), CI pass (Lint, Build & Test).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#325` (https://github.com/FORHU/fox-passport-republic-app/issues/325), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

The Performers page lists only performer-category services, the same set as the Services page's Performer Gigs tab, and its stats count only those.

## Affected repositories

- `fox-passport-republic-app`: `src/features/dashboard/components/HostPerformersClient.tsx`, new `src/__tests__/dashboard/hostPerformersClient.test.tsx`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-19-performers-page-performer-only/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-19-performers-page-performer-only/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-19-performers-page-performer-only/diagrams.md)

## Requirements

- **In scope:** what the Performers page lists and counts.
- **Out of scope:** the Services page, the API, app#326 (no performer category in the Studio).

## Acceptance criteria

See [deliverables.md](../../../../deliverables/As3l/2026-11-19-performers-page-performer-only/deliverables.md#acceptance-criteria).

## Testing requirements

`pnpm type-check`, `pnpm lint`, `pnpm validate`, and vitest (from an uppercase `C:\` cwd). `pnpm build` is skipped because only one component changes.

## QA outcomes

2026-11-19 (As3l):
- `pnpm type-check`: passed. `pnpm validate`: passed. `pnpm lint`: passed (0 errors, 86 pre-existing warnings, none in the touched files).
- New `hostPerformersClient.test.tsx`: passed (2 tests). Both fail with the filter removed.
- Full `pnpm test`: 148 of 149 files passed. **Pre-existing failure:** `src/__tests__/data/permissions.test.ts` "same names, same order" (the app's PERMISSIONS and the sibling API clone's list don't match; not caused by this change, and CI skips it because the API clone isn't present).
- `pnpm build`: skipped (only one client component changes; no routing or caching).
- Browser check: pending.
