---
title: Venue coverage area on the web
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Venue coverage area on the web

## Status and resume point

- **State:** done (merged into `staging`: `app#477` (2026-12-04); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Confirmed the web doesn't have the coverage area, and that the API supports it without changes (api#535; see architecture §2).
  - Created the branch from the latest `origin/staging` (`40f09cb7`) (As3l, 2026-12-04).
  - Implemented the six-card `CoverageAreaPicker` (create and edit), the store field, the create and edit payloads (edit sends `null` when cleared), and the public page "Serves" row (`detail/VenueCoverage.tsx`).
  - Added the tests and ran all five checks; `/code-reviewer` passed with no blockers (As3l, 2026-12-04).
  - API `main` also accepts `coverageArea` (released 2026-12-02), so the edit page always sending it is safe in production.
  - Committed `431698ca`, pushed, and opened [app#477](https://github.com/FORHU/fox-passport-republic-app/pull/477) to `staging` on request, before the browser check (As3l, 2026-12-04).
- **Next steps:**
  1. Manual browser check: follow [deliverables §4](../../../../deliverables/As3l/2026-12-04-venue-coverage-area-web/deliverables.md#4-manual-browser-test).
  2. Lead review and merge of app#477 (manual).
  3. Mark done once merged into `staging`.
- **Working branches:**
  - Library: `docs/As3l-foxpassport-workspace` (no pull request).
  - `fox-passport-republic-app`: `feat/venue-coverage-area-web` (pushed), clean.
- **Pull request:** [app#477](https://github.com/FORHU/fox-passport-republic-app/pull/477), Open (awaiting review), CI "Lint, Build & Test" running
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README
- **Issues:** none (the developer chose not to create one). Mobile side: mobile#498. API side: api#535.
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Venue create and edit on the web offer the six coverage areas mobile has, and the public venue page shows the choice.

## Affected repositories

- `fox-passport-republic-app`: `src/features/venue/`, `src/app/creator-dashboard/venues/[id]/edit/`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-12-04-venue-coverage-area-web/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-12-04-venue-coverage-area-web/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-12-04-venue-coverage-area-web/diagrams.md)

## Requirements

- **In scope:**
  - The coverage area picker on venue create and edit.
  - Saving the choice.
  - The "Serves" row on the public venue page.
- **Out of scope:**
  - API changes.
  - Mobile.
  - Deleting the unused polygon picker.
  - Filtering search or maps by coverage area.

## Acceptance criteria

See [deliverables.md §3](../../../../deliverables/As3l/2026-12-04-venue-coverage-area-web/deliverables.md#3-acceptance-criteria).

## Testing requirements

This is a new feature across the venue form, the store and the hooks, so run all five checks: `pnpm validate`, `pnpm lint` (ESLint), `pnpm type-check`, `pnpm test` and `pnpm build`.

## QA outcomes

- New tests: `CoverageAreaPicker.test.tsx` 5, `VenueCoverage.test.tsx` 3, `useHostVenueEdit.coverageArea.test.ts` 4, `useVenueBuilder.test.ts` +2 (4 in total): **passed**.
- `pnpm validate`: **passed**.
- `pnpm type-check`: **passed**.
- `pnpm build`: **passed**.
- ESLint on `src/features/venue` and `src/app/creator-dashboard/venues`: **passed**, with 0 errors.
  - The 9 `label-has-associated-control` warnings are **pre-existing**. They are on existing `<label>` tags in `VenueDetailsForm`, `RevenueProjector` and `VenueResourcePalette`.
- `pnpm test`: 1512 of 1513 passed.
  - The one failure, `src/__tests__/data/permissions.test.ts`, is **pre-existing (environment)**: it compares against the local API clone, which is on `chore/jz-testing`, not `staging`.
- `/code-reviewer`: pass, with no blockers. Not changed:
  - With nothing picked, the first → selects "Municipal" (standard radio behaviour).
  - The builder preview modal doesn't show the area.
  - The public page can take up to 60 seconds to show a change, because of the existing cache.
- Manual browser check: **pending**.
