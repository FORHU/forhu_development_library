---
title: Service Studio sends the category slug (app#321)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Service Studio sends the category slug (app#321)

## Status and resume point

- **State:** done (merged into `staging`: `app#347` (2026-11-18); archived by rmValdez, 2026-12-10)
- **Done so far:** Investigated and confirmed on `origin/staging`: `useServicesBuilder` maps the picked slug to its `GET /categories` row id and sends the id as `category`. The API's create and update Joi schemas accept only `ServiceCategory` slugs, so every Studio save and publish returns a 400. Created `fix/service-studio-category-slug` from `origin/staging` and moved #321 to In progress. (As3l, 2026-11-18) Implemented: `useServicesBuilder` sends `store.category`, and `categoryMap`, the `GET /categories` effect and the `api` import are removed. Added 4 regression tests in `useServicesBuilder.drafts.test.ts`. The axios mock now returns a catalog row, and the tests fail with `"12"` before the fix and pass after it. Code review: pass. (As3l, 2026-11-18) Committed `59b42fe5`, pushed, and opened app PR #347 to `staging` (`Closes #321`), Open (Awaiting review). CI `Lint, Build & Test` passed (4m13s). (As3l, 2026-11-18)
- **Next steps:** 1. Browser check as Provider `servicefoxer@example.com` (Catering publish and draft, edit-page draft). 2. Mark done.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/service-studio-category-slug` (from `origin/staging` at `29c0b153`), pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/347 (Open, awaiting review).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#321` (https://github.com/FORHU/fox-passport-republic-app/issues/321), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

A Provider can save and publish a service from the web Service Studio. The service is stored with the category they picked.

## Affected repositories

- `fox-passport-republic-app`: `src/features/service/hooks/useServicesBuilder.ts` and its test `__tests__/useServicesBuilder.drafts.test.ts`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-18-service-studio-category-slug/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-18-service-studio-category-slug/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-18-service-studio-category-slug/diagrams.md)

## Requirements

- **In scope:** the category value sent by Studio Save Draft (create and update) and by Publish.
- **Out of scope:** the custom text for `other` (not sent today), app#322 (empty draft description), app#324 (draft price defaults to 1), app#326 (Performer categories), and the API.

## Acceptance criteria

See [deliverables.md](../../deliverables/As3l/2026-11-18-service-studio-category-slug/deliverables.md#acceptance-criteria).

## Testing requirements

`pnpm test src/features/service`, `pnpm type-check`, `pnpm lint` and `pnpm validate`. `pnpm build` is skipped as a localized hook change. Browser check as Provider.

## Dependencies and open questions

None.

## Implementation notes

The edit page's publish (`useHostServiceEdit`) already sends the slug, so it needs no change.

## QA outcomes

2026-11-18:
- `vitest run src/features/service`: passed (16/16). The 3 slug tests failed before the fix, as expected.
- `pnpm type-check`: passed.
- `eslint` on the changed files: passed.
- `pnpm validate`: passed.
- Full `vitest run`: 974/975. The 1 failure is pre-existing: `permissions.test.ts`, "same names, same order". It compares against the sibling API checkout, whose `permissions.ts` matches `origin/staging`, so app and API `staging` have drifted apart. The test is skipped in CI.
- `pnpm build`: skipped (localized hook change).
- Browser check: pending.

## Known limitations

- Gear Studio (`useInventoryBuilder`) still fetches `/categories` into an unused map: a wasted request, not a bug. Possible follow-up.
- The custom text for `other` is still not sent.

## Permanent documentation updated

None.
