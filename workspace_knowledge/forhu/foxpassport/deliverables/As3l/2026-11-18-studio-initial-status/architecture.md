---
title: Studio publish saves a draft without an Initial Status (app#323) — architecture
status: active
updated: 2026-11-18
created_by: As3l
updated_by: []
---

# Studio publish saves a draft without an Initial Status (app#323) — architecture

## How it works today

- The shared `useListingBuilderStore` (`src/shared/store/useListingBuilderStore.ts`) starts `status` at `"draft"`. The Initial Status radios offer `STATUSES.inventory` (available / reserved / unavailable) for Gear and `SERVICE_STATUSES` (active / paused / unavailable) for Services. `draft` is neither, so nothing is checked.
- `useInventoryBuilder.handlePublish` maps only `unavailable → archived` and sends anything else unchanged, so it sends `"draft"`. The API (`asset.service.ts`) saves the status it gets.
- `useServicesBuilder.handlePublish` sends no `status`, so `service.service.ts` defaults it to `ServiceStatus.draft`. A Provider's pick is ignored.
- Lifecycle (app `CONTEXT.md`): `draft → pending → available`. Admin approval (`approveAsset` / `approveService`) sets `available`. Publishing an adopted draft sends `"pending"`.

## Change (app only)

- **Store default:** `getInitialState(type)` sets `status` to `"available"` (inventory) or `"active"` (service), the same way it already picks `unit` by type.
- **Edit pages keep today's behaviour:** `useHostAssetEdit` / `useHostServiceEdit` call `setStatus("draft")` for listings in `NEEDS_REVIEW` (draft / pending / rejected). Until now they relied on the store default for this. Their payloads still send `"pending"` for those listings.
- **Shared status maps:** `ASSET_STATUS_TO_API` (`unavailable → archived`) and `SERVICE_STATUS_TO_API` (`active → available`, `unavailable → archived`) go in `src/shared/data/listingBuilderData.ts`. `SERVICE_STATUS_TO_API` moves there from `useHostServiceEdit`.
- **Publish guard:** on the create path, both builders refuse a status outside their options with "Pick an Initial Status", then send the mapped status. A Studio publish can no longer send `draft`.

Decision (As3l, 2026-11-18): a new Studio publish saves the Provider's picked status. As before, it does not go through admin review.

## Collisions and integration

- **Open PR app#348** (`fix/draft-empty-description`, app#322) edits the create-draft branch of both builders. This task edits `handlePublish`, a separate function. Expect at most a trivial merge.
- **Open PR app#347** (`fix/service-studio-category-slug`) edits `category` in `useServicesBuilder`'s payload. That line is next to the new `status` line in the publish payload, so a merge may need a small manual fix.
- **Save Draft** keeps sending a hard-coded `"draft"`. Not affected.
- **`useServiceBuilderStore`** (`src/features/service/store`) is used only by its own test. Not changed.
- **API, auth, caching:** no change.

```mermaid
sequenceDiagram
  participant P as Provider
  participant S as Studio (web)
  participant A as API
  P->>S: open Studio
  S->>S: status = "available" (Gear) / "active" (Service), radio checked
  P->>S: Publish
  S->>S: status in options? else "Pick an Initial Status"
  S->>A: POST /create { status: mapped pick }
  A-->>S: 201 (available / reserved / archived / paused)
```
