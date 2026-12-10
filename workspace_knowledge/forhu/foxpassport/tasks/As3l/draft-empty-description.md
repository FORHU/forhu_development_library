---
title: Gear & Service draft saves with an empty description (app#322)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Gear & Service draft saves with an empty description (app#322)

## Status and resume point

- **State:** done (merged into `staging`: `api#398` (2026-11-18), `app#348` (2026-11-18); archived by rmValdez, 2026-12-10)
- **Done so far:** Investigated on `origin/staging`. Both builders send `description: " "` on a draft create. The API's create Joi trims that to `""` and refuses it as `.required()`. The services default a missing status to `draft`. The description column is a non-nullable `String`. Photos already follow "required past draft" via `assertListingImages`. Created `fix/draft-empty-description` in api and app from `origin/staging`, and moved #322 to In progress. (As3l, 2026-11-18) Implemented API (`assertListingDescription`, create Joi allows empty, svc default `""` + checks on create and status change) and app (create-draft sends `description: undefined`). Added tests: API `listing-images.spec.ts` (+11) and new `listing.draft-description.spec.ts` (8); app one per builder drafts test (each fails on the old `" "`, passes with the fix). Checks run, see QA outcomes. Code review: pass. (As3l, 2026-11-18) Committed api `7f8dafd` and app `a37c95d9`, pushed, and opened api PR #398 and app PR #348 to `staging`, linked to each other. Both are Open (awaiting review). CI passed: api `Lint, Build & Test` (4m28s) and Vercel; app `Lint, Build & Test` (3m28s). (As3l, 2026-11-18)
- **Next steps:** 1. Browser check as a Provider (Gear + Service title-only Save Draft; publish without description blocked). 2. Mark done.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-api`: `fix/draft-empty-description` (from `origin/staging` at `95d9578`), pushed; PR https://github.com/FORHU/fox-passport-republic-api/pull/398; `fox-passport-republic-app`: `fix/draft-empty-description` (from `origin/staging` at `29c0b153`), pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/348. Merge api#398 first, or together with app#348.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#322` (https://github.com/FORHU/fox-passport-republic-app/issues/322), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

A Provider can save a Gear or Service draft with only a title. A description stays required to publish, enforced by the web form and by the API.

## Affected repositories

- `fox-passport-republic-api`: create Joi schemas in `asset.controller.ts` / `service.controller.ts`, the publish rule in `src/utils/listing-images.ts`, `asset.service.ts` / `service.service.ts`, and `tests/listing-images.spec.ts`.
- `fox-passport-republic-app`: the create-draft payload in `useInventoryBuilder.ts` and `useServicesBuilder.ts`, and the builder tests.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-18-draft-empty-description/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-18-draft-empty-description/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-18-draft-empty-description/diagrams.md)

## Requirements

- **In scope:** the description rule on asset and service create and update (draft vs. past draft), and the web create-draft payload.
- **Out of scope:** app#324 (a draft price defaults to 1), app#323 (Gear publish without an Initial Status saves a draft), app#321 / app PR #347 (category slug). Service Studio direct Publish sends no `status` (not verified; separate issue if confirmed).

## Acceptance criteria

See [deliverables.md](../../deliverables/As3l/2026-11-18-draft-empty-description/deliverables.md#acceptance-criteria).

## Testing requirements

- API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
- App: `pnpm type-check`, `pnpm lint`, the relevant vitest files (from an uppercase `C:\` cwd). `validate` and `build` are skipped as a localized hook change.

## Dependencies and open questions

None.

## Implementation notes

- The description rule sits beside the image rule in `src/utils/listing-images.ts` (`assertListingDescription`, `PUBLISH_NEEDS_DESCRIPTION` = "Add a description before publishing"). It is checked on create against the normalized status (missing = draft) and on update only when the status changes, so older live listings with a blank description still edit.
- Create Joi: `descriptionJoi().allow("").optional()`. `"   "` trims to `""` and passes for a draft. The 500 max still applies.
- No migration: the service stores `""` in the non-nullable column.

## QA outcomes

2026-11-18 (As3l):
- **API:** `pnpm validate` passed. `pnpm validate:rbac` passed (0 banned guards). `pnpm test` passed (187 files, 2425 tests). `pnpm build` passed. `pnpm lint`: pre-existing failure, 1170 `Delete ␍` (CRLF) errors, all in `booking.controller.ts`, `cancellation-policy.controller.ts` and `venue.controller.ts`, which this task doesn't touch. eslint on the changed files is clean.
- **App:** `pnpm type-check` passed. `pnpm lint` passed (0 errors, 86 pre-existing warnings). `vitest src/features/asset/hooks src/features/service/hooks` passed (4 files, 24 tests). `pnpm validate` and `pnpm build` skipped: localized hook change.
- **Browser check:** pending.

## Known limitations

- The update schemas still refuse `description: ""`, so a draft's description can't be cleared back to empty from the edit page. The web never sends `""` there.

## Permanent documentation updated

- Project [architecture.md](../../architecture.md): deliverables index row.
