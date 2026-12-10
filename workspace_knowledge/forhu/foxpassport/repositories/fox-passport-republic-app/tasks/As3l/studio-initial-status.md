---
title: Studio publish saves a draft without an Initial Status (app#323)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Studio publish saves a draft without an Initial Status (app#323)

## Status and resume point

- **State:** done (merged into `staging`: `app#349` (2026-11-18); archived by rmValdez, 2026-12-10)
- **Done so far:** Investigated on `origin/staging`. The store's default `status: "draft"` matches no Initial Status option. Gear publish sends it unchanged. Service publish sends no status, so the API defaults to draft. Decision: save the picked status, with Available / Active checked by default. Created `fix/studio-initial-status` from `origin/staging` and moved #323 to In progress. (As3l, 2026-11-18) Implemented: store default `available` / `active`; `ASSET_STATUS_TO_API` and `SERVICE_STATUS_TO_API` in `src/shared/data/listingBuilderData.ts` (the service map moved out of `useHostServiceEdit`); a "Pick an Initial Status" guard on both builders' create path; Service publish now sends the mapped status; `CreateServicePayload.status?`; the edit hooks set `"draft"` for `NEEDS_REVIEW` listings. Tests: store default (3, rewritten), Gear Initial Status (+4), Service Initial Status (+4), and a draft-prefill assertion in both edit-hook tests. `/code-reviewer`: pass (one placement nit, fixed). (As3l, 2026-11-18) Committed `c5a4c000`, pushed, and opened PR #349 to `staging` (Open, awaiting review). CI `Lint, Build & Test` passed (3m16s). (As3l, 2026-11-18)
- **Next steps:** 1. Browser check as a Provider (Gear + Service Studio publish without touching Initial Status; draft edit page unchanged). 2. Mark done. 3. The lead reviews and merges PR #349 (manual).
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/studio-initial-status` (from `origin/staging` at `29c0b153`), pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/349, Open (Awaiting review), CI pass (Lint, Build & Test).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#323` (https://github.com/FORHU/fox-passport-republic-app/issues/323), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Publishing from the Gear or Service Studio never leaves a listing as a draft. The Initial Status the Provider sees checked is the one saved.

## Affected repositories

- `fox-passport-republic-app`: `src/shared/store/useListingBuilderStore.ts`, `src/shared/data/listingBuilderData.ts`, `useInventoryBuilder.ts`, `useServicesBuilder.ts`, `useHostAssetEdit.ts`, `useHostServiceEdit.ts`, and their tests.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-18-studio-initial-status/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-18-studio-initial-status/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-18-studio-initial-status/diagrams.md)

## Requirements

- **In scope:** the Studio's default Initial Status and the status sent on publish, for Gear and Service.
- **Out of scope:** admin review on a Studio publish (decided: not added), the API, Save Draft, app#322 / app#324.

## Acceptance criteria

See [deliverables.md](../../../../deliverables/As3l/2026-11-18-studio-initial-status/deliverables.md#acceptance-criteria).

## Testing requirements

`pnpm type-check`, `pnpm lint`, `pnpm validate`, and vitest (from an uppercase `C:\` cwd). `pnpm build` is skipped as a localized hook and store change.

## QA outcomes

2026-11-18 (As3l):
- `pnpm type-check`: passed. `pnpm lint`: passed (0 errors, 86 pre-existing warnings). `pnpm validate`: passed.
- Targeted vitest (`src/features/asset/hooks`, `src/features/service/hooks`, `src/features/asset/store`): passed (5 files, 33 tests).
- Full `pnpm test`: 139 of 140 files passed, 978 of 979 tests. **Pre-existing failure:** `src/__tests__/data/permissions.test.ts` "same names, same order" compares the app's PERMISSIONS (30) with the sibling API clone's `src/types/permissions.ts` (31). That's drift between the repos, not caused by this change. It runs only when the API clone is present, so CI skips it.
- `pnpm build`: skipped (localized hook, store and data change; no routing or caching).
- Browser check: pending.

## Implementation notes

- The store test's old comment said new listings start as `draft` "so they go through admin review". A draft never reached review on its own, though: it stayed under My Drafts. Per the decision, a Studio publish saves the picked status without review, as it already did whenever a status was picked.
