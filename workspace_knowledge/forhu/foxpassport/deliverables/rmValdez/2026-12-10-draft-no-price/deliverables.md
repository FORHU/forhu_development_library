---
title: Gear & Service Studio draft without price (app#324) Deliverables
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: []
---

# Gear & Service Studio draft without price (app#324) Deliverables

## Steps

1. **API (`fox-passport-republic-api`):**
   - Add `assertListingPrice` and `assertListingLocation` to `src/utils/listing-images.ts`.
   - Make `price` optional on `POST /assets` (default `0`) and enforce `assertListingPrice` in `AssetSvc.createAsset` and on status transition in `AssetSvc.updateAsset`.
   - Make `price`, `city`, and `country` optional/allow-empty on `POST /services` (defaults `0`, `""`, `""`) and allow-empty `city`/`country` on `PUT /services/:id`; enforce `assertListingPrice` and `assertListingLocation` in `ServiceSvc.createService` and on status transition in `ServiceSvc.updateService`.
   - Add unit tests for draft vs. publish validation on assets and services.
   - Run all 5 API checks: `validate`, `validate:rbac`, `lint`, `test`, `build`.
2. **Web (`fox-passport-republic-app`):**
   - Fix `useInventoryBuilder.ts` (`handleSaveDraft`): send `price: parsedPrice > 0 ? parsedPrice : 0` (never `1`).
   - Fix `useServicesBuilder.ts` (`handleSaveDraft`): send `price: parsedPrice > 0 ? parsedPrice : 0` (never `1`) and omit unentered `city`/`country` (never `"N/A"` / `"PH"`).
   - Display `"No price yet"` when `price <= 0` in `ServiceCard`, `ListingPreviewCard`, `ListingStatusPanel`, and `ServicePreviewModal`.
   - Add/update Vitest specs for draft hooks and price display components.
   - Run web checks: `validate`, `lint`, `type-check`, `test`, `build`.
3. **Review & PR:**
   - Run `/code-reviewer` on both branches.
   - Open PRs to `staging` (API first, Web referencing `Closes #324`).
