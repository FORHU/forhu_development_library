---
title: Service Studio sends the category slug (app#321) — deliverables
status: active
updated: 2026-11-18
created_by: As3l
updated_by: []
---

# Service Studio sends the category slug (app#321) — deliverables

1. **Contracts:** none. The API already expects the `ServiceCategory` slug.
2. **Server:** none.
3. **Client:** in `useServicesBuilder.ts`, send `store.category` on draft update (`|| undefined`), draft create (`|| "other"`) and publish. Remove `categoryMap`, its `GET /categories` effect and the `api` import.
4. **Verification:** add regression tests in `useServicesBuilder.drafts.test.ts` (Publish, Save Draft create and adopted-draft update all send `"catering"`). Then run `pnpm test src/features/service`, `pnpm type-check`, `pnpm lint` and `pnpm validate`. `pnpm build` is skipped as a localized hook change.
5. **Delivery:** PR to `staging` with `Closes #321` (PR mode `auto`). Then a browser check as Provider `servicefoxer@example.com`: Catering publish and draft succeed.

## Acceptance criteria

- [ ] Publish Listing with Catering shows "Service created successfully!", and the request body has `category: "catering"`.
- [ ] Save Draft shows "Draft saved. Find it under My Drafts.". The draft keeps its category.
- [ ] Save Draft on an opened draft (edit page) sends the slug.
- [ ] The Studio no longer calls `GET /categories`.
