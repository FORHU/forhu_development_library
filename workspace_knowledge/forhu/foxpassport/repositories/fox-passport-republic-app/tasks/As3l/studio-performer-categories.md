---
title: Add a Performer gig from the web Studio (app#326)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Add a Performer gig from the web Studio (app#326)

## Status and resume point

- **State:** done (merged into `staging`: `app#352` (2026-11-19), `app#347` (2026-11-18); archived by rmValdez, 2026-12-10)
- **Done so far:** Confirmed the cause on `origin/staging`. `useServicesBuilder` always offers `SERVICE_CATEGORIES`; `create-service/page.tsx` ignores `?type=performer`; "Add Gig / Package" opens `create-listing?type=service`. The edit page also turns a performer slug into Other. The dependency app#321 is merged (PR #347). Created `fix/studio-performer-categories` from `origin/staging` at `79429527` and moved #326 to In progress. (As3l, 2026-11-19) Implemented deliverables 1–7, uncommitted: `PERFORMER_SERVICE_CATEGORIES` and `ServiceStudioMode`; `PERFORMER_LABELS` and an optional `labels` prop on the four listing-builder components; `useServicesBuilder({ mode })`; `create-service` reads `?type=performer`; Add Gig and the Performers empty state point at it; the edit page keeps performer slugs and opens a gig in performer mode. The pages choose the labels because `validate` forbids service → asset imports. 6 new tests, all failing against the original hooks. `/code-reviewer`: pass. (As3l, 2026-11-19) At the user's request, committed `7f198544`, pushed, and opened PR #352 to `staging`, assigned to As3l. `Closes #326` didn't link it (`staging` isn't the default branch), so I linked it to #326's Development panel with GraphQL `addCloseIssueReferences`. Verified: `closingIssuesReferences` = [326]. #326 is assigned to As3l. (As3l, 2026-11-19)
CI `Lint, Build & Test` passed (3m22s). (As3l, 2026-11-19)
- **Next steps:** 1. Browser check as `servicefoxer@example.com`. 2. Mark done. 3. The lead reviews and merges PR #352 (manual).
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/studio-performer-categories` (from `origin/staging` at `79429527`), pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/352, Open (Awaiting review).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#326` (https://github.com/FORHU/fox-passport-republic-app/issues/326), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

A Provider can list a Performer gig (DJ, Live Band, Photography, Videography, MC) from the web Studio, and the gig shows on the Performers page. Add Service keeps the operational categories.

## Affected repositories

- `fox-passport-republic-app`: `src/shared/data/listingBuilderData.ts`, `src/features/asset/components/listing-builder/*`, `src/features/service/hooks/useServicesBuilder.ts`, `src/features/service/hooks/useHostServiceEdit.ts`, `src/app/foxer/create-service/page.tsx`, the service edit client, `HostPerformersClient.tsx`, `PerformersSection.tsx`, plus tests.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-19-studio-performer-categories/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-19-studio-performer-categories/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-19-studio-performer-categories/diagrams.md)

## Requirements

- **In scope:** the performer categories and gig labels in the create and edit Studio, and the gig entry points.
- **Out of scope:** per-mode Studio access (the API enforces `performer:manage`), API changes, unifying `isPerformerService`'s category set.

## Acceptance criteria

See [deliverables.md](../../../../deliverables/As3l/2026-11-19-studio-performer-categories/deliverables.md#acceptance-criteria).

## Testing requirements

All 5 repo checks (`pnpm validate`, `lint`, `type-check`, `test`, `build`), since the change touches a route page and shared builder components. Run vitest from an uppercase `C:\` cwd.

## QA outcomes

2026-11-19 (As3l):
- `pnpm validate`: passed. `pnpm type-check`: passed. `pnpm lint`: passed (0 errors; the 86 warnings were already there).
- New tests: passed. 2 in `useServicesBuilder.drafts.test.ts`, 2 in `useHostServiceEdit.drafts.test.ts`, 2 in the new `src/__tests__/dashboard/performerGigEntryPoints.test.tsx`. The 4 hook tests fail against the original hooks.
- Full `pnpm test`: 148 of 149 files passed. **Pre-existing failure:** `src/__tests__/data/permissions.test.ts` "same names, same order" (the app's PERMISSIONS don't match the sibling API clone's).
- `pnpm build`: **Pre-existing failure.** Compiled and generated all 51 pages, including `/foxer/create-service`. It then exits 1 at Next.js's security-advisory gate ("Your version of Next.js is affected by a known security vulnerability"), because the lockfile pins `next` 16.4.2 on `staging`. Not caused by this change.
- Prettier: only the touched lines are formatted. `ListingHeader`, `HostPerformersClient` and `PerformersSection` were already unformatted on `staging` and are left as they are.
- Browser check: pending.
- **Follow-up (not changed here):** a legacy `entertainment` gig still reopens as Other in the editor, as before. `entertainment` is paused and not offered.
