---
title: Gear & Service draft saves with an empty description (app#322) — architecture
status: active
updated: 2026-11-18
created_by: As3l
updated_by: []
---

# Gear & Service draft saves with an empty description (app#322) — architecture

## How it works today

- Save Draft (create) in `useInventoryBuilder` and `useServicesBuilder` sends `description: store.description || " "`.
- `POST /asset/create` and `POST /service/create` check `description: descriptionJoi().required()`. `descriptionJoi()` (`src/utils/limits.ts`) trims, so `" "` becomes `""`, and Joi refuses it: `"description" is not allowed to be empty`.
- `Asset.description` and `Service.description` are non-nullable `String` columns (`prisma/schema/catalog.prisma`).
- The services default a missing `status` to `draft`. Photos are already "required past draft": Joi allows `imgIds: []`, and `assertListingImages(status, count)` in `src/utils/listing-images.ts` enforces the rule in the service, on create and when an update changes the status.

## Change

- **API:** add `assertListingDescription(status, description)` and `PUBLISH_NEEDS_DESCRIPTION` next to `assertListingImages`.
  - Create schemas use `descriptionJoi().allow("").optional()`.
  - `createAsset` / `createService` default `description` to `""` and assert it against the normalized status.
  - `updateAsset` / `updateService` assert `data.description ?? existing.description` whenever the status changes.
- **Web:** the create-draft branch sends `description: store.description || undefined`, as the update-draft branch already does.
- No schema migration. `""` fits the existing `String` column.

## Collisions and integration

- **Publish paths:** the web still requires a description before publishing (`missing.push("Description")`). The API check is the backstop, for example for a direct `PATCH` with `status: "pending"`.
- **Older live listings** with a blank or `" "` description are not checked unless their status changes, the same way the images rule treats them.
- **Edit-draft update** already sends `|| undefined`. The update schemas stay `descriptionJoi().optional()`.
- **Open PR app#347** (`fix/service-studio-category-slug`) edits `useServicesBuilder.ts` near the same payload (`category`), on a different line. Expect at most a trivial merge.
- **Related, not changed here:** app#324 (a draft with no price is stored at 1), app#323 (Gear publish without an Initial Status saves a draft).
- **Auth, RBAC, caching:** no change.

```mermaid
sequenceDiagram
  participant W as Studio (web)
  participant C as Controller (Joi)
  participant S as Asset/Service Svc
  W->>C: POST /create { name, status: "draft" } (no description)
  C->>S: description allowed empty
  S->>S: description ?? "" ; assertListingDescription("draft", "") ok
  S-->>W: 201 created (draft)
  W->>C: PATCH /:id { status: "pending" } (description still "")
  C->>S: valid
  S->>S: assertListingDescription("pending", "") throws
  S-->>W: 400 A description is required to publish.
```
