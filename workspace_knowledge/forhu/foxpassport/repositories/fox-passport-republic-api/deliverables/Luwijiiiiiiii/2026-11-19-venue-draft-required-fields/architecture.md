---
title: Venue draft with only a name (api#365) — architecture
status: active
updated: 2026-11-19
created_by: Luwijiiiiiiii
updated_by: []
---

# Venue draft with only a name (api#365) — architecture

## How it works

Venue Studio's **Save Draft** (`useVenueBuilder.handleSaveDraft`, app) sends `POST /venues/create` with `status: "draft"` and only the fields filled so far. It never sends `imgIds`, and sends no `category` until a venue type is picked. Before this change, the API refused every such draft with a 400.

- **Controller** (`VenueCtrl.createVenue`): `description`, `category`, `capacity`, `address`, `city`, `country` and `imgIds` (min 1) go through `publishOnly(...)`, which makes them optional when `status` is `draft` and required otherwise (same `.when("status")` pattern `boundary` already used). Only `name` is required for a draft.
- **Service** (`VenueSvc.createVenue`): a draft's missing required columns are stored blank: `description ""`, `category ""`, `capacity 0`, `address/city/country ""`, no images. This is the pattern event and listing drafts already use (#353, `fix(listing): draft without a description`). No migration.
- **Publish check** (`assertPublishableVenue`, new): non-blank description, a valid `VenueCategory`, capacity ≥ 1, city and country, at least one image, then the existing `assertPublishableAddress`. It runs:
  - on create when the status isn't `draft`;
  - on `PATCH /venues/:id` when a **draft** moves to `pending`, against the stored venue merged with the patch (images counted from the patch's `imgIds` or the saved images).
- **Live venues:** an edit that removes every image (`imgIds: []`) is refused. Other edits are not re-checked, so an older venue saved before these rules can still be edited (same principle as the existing address check).
- **Repository:** `createVenue`'s `category` parameter is widened to `VenueCategory | ""` to match the free-text column.

## How it collides / integrates with the project

- **Web (Venue Studio):** no change needed. Save Draft with only a name now returns 201. Re-saving a draft uses `PATCH`, which already accepted partial data.
- **Mayor's own lists:** a name-only draft shows blank fields (capacity 0, no category) until it is filled.
- **Who can see drafts:** `GET /venues` without `mayorId` shows only `available` venues. With `?mayorId=` (or `hostId`) and no `status`, it returns every status of that mayor's venues, drafts included, to any caller. Already the case before this change (drafts existed); follow-up candidate, out of scope.
- **Admin approval:** `POST /admin/venues/:id/approve` sets `available` without checking the current status (already the case). The admin queue only lists `pending`, and a draft reaches `pending` only through the publish check, but the endpoint itself doesn't refuse a draft id. Follow-up candidate, out of scope.
- **"Other" venue type:** the Studio sends custom text as `category`, which `VenueCategory` validation refuses. Already the case; out of scope.
- **Layers:** controller, service and repository type only; `pnpm validate` passes.

## Data flow

```mermaid
sequenceDiagram
  participant S as Venue Studio
  participant C as VenueCtrl
  participant V as VenueSvc
  participant R as VenueRepo
  S->>C: POST /venues/create {name, status: draft, ...filled}
  C->>C: Joi: only name required for draft
  C->>V: createVenue
  V->>R: create (blank description/category/capacity/address/city/country, no images)
  R-->>S: 201 draft
  S->>C: PATCH /venues/:id {status: pending, ...}
  C->>V: updateVenue
  V->>V: draft going out → assertPublishableVenue(stored ⊕ patch)
  alt something missing
    V-->>S: 400 "Add at least one image before publishing" (etc.)
  else complete
    V->>V: boundary + overlap checks
    V->>R: update status pending
  end
```
