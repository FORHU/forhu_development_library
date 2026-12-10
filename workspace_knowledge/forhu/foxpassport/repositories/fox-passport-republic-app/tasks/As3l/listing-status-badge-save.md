---
title: Listing status picked from the badge isn't saved (app#328)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Listing status picked from the badge isn't saved (app#328)

## Status and resume point

- **State:** done (merged into `staging`: `app#354` (2026-11-19), `app#351` (2026-11-19); archived by rmValdez, 2026-12-10)
- **Done so far:** Investigated on `origin/staging`. The list pages' `handleStatusChange` only updates local state, and the overview's services and performer badges get `() => {}`. The fix can't import `updateAsset` / `updateService` because of the cross-feature rule in `validate-architecture.mjs`, so it calls the API through shared axios. Created `fix/listing-status-badge-save` from `origin/staging` at `79429527` and moved #328 to In progress. (As3l, 2026-11-19) Implemented deliverables steps 1-5:
  - New `useSaveListingStatus` hook, and `canOwnerSetStatus` in `dashboardData.ts`.
  - The sections' `onStatusChange` is optional and gated, so draft, pending and rejected listings show a label.
  - The three list clients save and update the list only on success. `toTitleCaseStatus` is removed.
  - The overview uses the hook for gear, services and performers, and no longer imports `useQueryClient` / `updateAsset`.
  - New test `src/__tests__/dashboard/listingStatusBadge.test.tsx` (9 tests).
  - `/code-reviewer`: pass. Prettier was applied to the touched files that were clean on staging. In `HostPerformersClient` / `PerformersSection`, which were already unformatted on staging, only my lines were wrapped. (As3l, 2026-11-19)
Committed `cc653dac`, pushed, and opened PR #354 to `staging` (Open, awaiting review), linked to #328 through `addCloseIssueReferences`. (As3l, 2026-11-19)
CI `Lint, Build & Test` passed (4m5s). (As3l, 2026-11-19)
- **Next steps:** 1. Browser check as a Provider (My Assets Reserved / Unavailable, Services Paused / Active, a failed save, a draft badge), with a reload after each. 3. Mark done. 4. The lead reviews and merges PR #354 (manual). 5. File the venues follow-up issue.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/listing-status-badge-save` (from `origin/staging` at `79429527`), pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/354, Open (Awaiting review), CI pass (Lint, Build & Test).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#328` (https://github.com/FORHU/fox-passport-republic-app/issues/328), board status `In progress`
- **Blockers and open questions:** PR #351 adds a `HostPerformersClient` test with no `QueryClientProvider`. Whichever PR merges second wraps it in one.
- **Last verified:** 2026-12-10

## Objective

Picking a status from a listing card's badge saves it. Draft, pending and rejected listings show a plain label.

## Affected repositories

- `fox-passport-republic-app`: `src/features/dashboard/hooks/useSaveListingStatus.ts` (new), `dashboardData.ts`, `InventoryServicesSection.tsx`, `PerformersSection.tsx`, `HostAssetsClient.tsx`, `HostServicesClient.tsx`, `HostPerformersClient.tsx`, `HostDashboardClient.tsx`, and a new test.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-19-listing-status-badge-save/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-19-listing-status-badge-save/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-19-listing-status-badge-save/diagrams.md)

## Requirements

- **In scope:** the gear, service and performer status badges on the list pages and the overview.
- **Out of scope:** venues (same bug, to be filed separately), the API, the "Available" / "Archived" labels differing from the menu's wording, and the status filter values.

## Acceptance criteria

See [deliverables.md](../../../../deliverables/As3l/2026-11-19-listing-status-badge-save/deliverables.md#acceptance-criteria).

## Testing requirements

`pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test` (uppercase `C:\` cwd), and `pnpm build`, because a shared section changes.

## QA outcomes

2026-11-19 (As3l):
- `pnpm validate`: passed. `pnpm type-check`: passed. `pnpm lint`: passed (0 errors, 86 pre-existing warnings, none in touched files).
- `src/__tests__/dashboard`: passed (3 files, 24 tests, including the 9 new ones).
- Full `pnpm test`: 148 of 149 files and 1045 of 1046 tests passed. **Pre-existing failure:** `src/__tests__/data/permissions.test.ts` "same names, same order" (app PERMISSIONS vs the sibling API clone's list). That's drift between the repos and runs only when the API clone is present, so CI skips it.
- `pnpm build`: **Pre-existing failure.** It compiled successfully and generated all 51 pages, then Next.js exited with `SecurityFatalError`: the installed `next@16.4.2` matches a published security advisory. That depends on the Next version, not this diff. The Next upgrade is a separate dependency task.
- Browser check: pending.

## Implementation notes

- `features/dashboard` may not import `features/asset` / `features/service` (`validate-architecture.mjs`), so the hook calls `PUT /asset|service/:id` through shared axios. The status maps come from `src/shared/data/listingBuilderData.ts`.
- After a save, the list stores the API's value (`archived`, `available`, ...), so the badge matches what a reload shows. The labels "Available" / "Archived" differ from the menu's "Active" / "Unavailable", as they already did. That's a follow-up.
