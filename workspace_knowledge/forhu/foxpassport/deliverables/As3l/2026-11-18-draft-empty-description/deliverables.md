---
title: Gear & Service draft saves with an empty description (app#322) — deliverables
status: active
updated: 2026-11-18
created_by: As3l
updated_by: []
---

# Gear & Service draft saves with an empty description (app#322) — deliverables

1. **Contracts:** `POST /asset/create` and `POST /service/create` accept a missing or empty `description` for a draft. Past draft, a description is required, on create and on any status change. No schema migration.
2. **Server (api):**
   - Add `assertListingDescription` and `PUBLISH_NEEDS_DESCRIPTION` in `src/utils/listing-images.ts`.
   - Create schemas use `descriptionJoi().allow("").optional()`.
   - `createAsset` / `createService` default `description` to `""` and assert it.
   - `updateAsset` / `updateService` assert it on a status change.
3. **Client (app):** both builders' create-draft branch sends `description: store.description || undefined`.
4. **Verification:**
   - API: extend `tests/listing-images.spec.ts`, then run `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test` and `pnpm build`.
   - App: add a draft-payload test in the builder tests, then run `pnpm type-check`, `pnpm lint` and the relevant tests. `pnpm validate` and `pnpm build` are skipped as a localized hook change.
5. **Delivery:** PRs to `staging` in api and app with `Closes FORHU/fox-passport-republic-app#322` (PR mode `auto`). Then a browser check as a Provider.

## Acceptance criteria

- [ ] Gear Studio: a title-only Save Draft shows "Draft saved. Find it under My Drafts." and the draft is listed under My Drafts.
- [ ] Service Studio: the same.
- [ ] Publishing that draft without a description is blocked: by the web form, and by the API (400 `A description is required to publish.`) on a direct request.
- [ ] Creating past draft with no description is refused by the API.
- [ ] Older live listings with a blank description can still be edited without a status change.
