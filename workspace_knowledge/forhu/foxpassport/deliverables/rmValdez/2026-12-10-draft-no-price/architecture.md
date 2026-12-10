---
title: Gear & Service Studio draft without price (app#324) Architecture
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: []
---

# Gear & Service Studio draft without price (app#324) Architecture

Fixes [fox-passport-republic-app#324](https://github.com/FORHU/fox-passport-republic-app/issues/324): Gear and Service drafts saved without a price were hardcoded to `price: 1` by the web studios (and Service drafts also fabricated `city: "N/A"` and `country: "PH"` because the API required them even for drafts).

## 1. Root Cause

- **Web:**
  - `src/features/asset/hooks/useInventoryBuilder.ts` (`handleSaveDraft`): sent `price: parsedPrice > 0 ? parsedPrice : 1`.
  - `src/features/service/hooks/useServicesBuilder.ts` (`handleSaveDraft`): sent `price: parsedPrice > 0 ? parsedPrice : 1`, plus hardcoded `city: "N/A"` and `country: "PH"`.
  - Price display components (`ServiceCard`, `ListingPreviewCard`, `ListingStatusPanel`, `ServicePreviewModal`) rendered `<Money amount={0} />` instead of `"No price yet"`.
- **API:**
  - `asset.controller.ts` required `price` (`priceJoi().required()`), and `AssetSvc` did not reject `price <= 0` when moving past `draft`.
  - `service.controller.ts` required `price`, `city`, and `country` even when `status === "draft"`, and `ServiceSvc` did not enforce positive `price` / non-empty `city` & `country` past `draft`.

## 2. Design

- **No database migration required:** `Asset.price` and `Service.price` are `Decimal(12, 2)` and store `0` cleanly for unpriced drafts; `Service.city` and `Service.country` are non-null `String` and store `""` for drafts without a location.
- **API (`src/utils/listing-images.ts`, `asset.*`, `service.*`):**
  - Follow the existing `assertListingImages` / `assertListingDescription` rule: add `assertListingPrice` (`price > 0` required when `status !== "draft"`) and `assertListingLocation` (non-empty `city` and `country` required when `status !== "draft"`).
  - Allow `price` to be optional (default `0`) on create for assets and services; allow `city` and `country` to be optional/empty on create and update for services; enforce both assertions on create and whenever `status` transitions out of `draft` on update.
- **Web (`fox-passport-republic-app`):**
  - `useInventoryBuilder.ts` and `useServicesBuilder.ts`: send `price: parsedPrice > 0 ? parsedPrice : 0` on draft create and update; send `city: store.city || undefined` and `country: store.country || undefined` on service drafts (no `"N/A"` / `"PH"` fabrication).
  - Render `"No price yet"` whenever `price <= 0` in `ServiceCard`, `ListingPreviewCard`, `ListingStatusPanel`, and `ServicePreviewModal`.

## 3. Collision Check

- Existing published/live assets and services edited in place (without status change) keep working unchanged.
- Publishing from draft with `price === 0` or blank `city`/`country` is blocked both client-side and server-side.
- Existing tests asserting draft create/update payloads in `api` and `app` will be verified and updated where they checked the old placeholder behavior.
