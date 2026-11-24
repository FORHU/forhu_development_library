---
title: Service Studio sends the category slug (app#321) — architecture
status: active
updated: 2026-11-18
created_by: As3l
updated_by: []
---

# Service Studio sends the category slug (app#321) — architecture

## How it works today

- `useServicesBuilder` (`src/features/service/hooks/useServicesBuilder.ts`) fetches `GET /categories` when it mounts and builds `categoryMap[slug] = String(cat.id)`.
- Save Draft (create and update) and Publish send `category: categoryMap[store.category] || store.category`.
- The catalog has rows for `design`, `catering`, `service_staff` and `other`. Those are the four categories the Studio offers (`SERVICE_CATEGORIES` in `src/shared/data/listingBuilderData.ts`), so every pick is sent as a numeric id.
- The API's `POST /service/create` and `PATCH /service/:id` check `category` with `Joi.string().valid(...Object.values(ServiceCategory))`, which only accepts slugs. Any id fails with a 400: `"category" must be one of [...]`.

## Change

- Send `store.category` (the slug) directly.
- Remove `categoryMap`, the `GET /categories` effect and the unused `api` import.
- The API is unchanged. The `ServiceCategory` slugs stay the contract.

## Collisions and integration

- **Edit page** (`useHostServiceEdit`): its publish already sends `services.category`, the slug. Its Save Draft calls `useServicesBuilder.handleSaveDraft`, so this change fixes it too.
- **Tests:** `useServicesBuilder.drafts.test.ts` mocked `GET /categories` as `[]`, which hid the bug. That mock goes away, and regression tests check that the slug is sent.
- **Related open issues, not changed here:** app#322 (an empty description is refused on a draft; the hook sends `" "`), app#324 (a draft with no price is stored at 1), app#326 (no Performer categories in the Studio). They touch the same payload but are separate fixes.
- **Auth and caching:** no change. These are client-side calls through the existing authenticated API client.

```mermaid
sequenceDiagram
  participant S as Service Studio
  participant A as API /service
  Note over S: before
  S->>A: POST /service/create { category: "12" }
  A-->>S: 400 "category" must be one of [...]
  Note over S: after
  S->>A: POST /service/create { category: "catering" }
  A-->>S: 201 Service created successfully
```
