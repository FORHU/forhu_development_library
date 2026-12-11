---
title: A venue cannot be published without a price (api#662) — Architecture
status: active
updated: 2026-12-11
created_by: rmValdez
updated_by: []
---

# A venue cannot be published without a price (api#662) — Architecture

Follow-up to [api#648](https://github.com/FORHU/fox-passport-republic-api/pull/648) (`assertListingPrice`, `PUBLISH_NEEDS_PRICE`), which enforced positive prices on published Gear and Service listings while allowing unpriced drafts and off-market transitions.

## 1. Problem

A Venue is a rented location (unlike a free **Place** under `api#517`), so it must always carry a positive price before leaving `draft`. Today:
- `VenueCtrl.createVenue` and `VenueCtrl.updateVenue` validate `price` only with `priceJoi().optional()` (`min(0)`).
- `VenueSvc.createVenue` defaults missing `price` to `0` and `assertPublishableVenue` checks description, category, capacity, city/country, images, and address — never `price`.
- `VenueSvc.updateVenue` permits submitting an unpriced (`price: 0`) draft via `{ status: "pending" }` or updating a `pending`/`available` venue to `price: 0`.

## 2. Design

1. Reuse `assertListingPrice` (`PUBLISH_NEEDS_PRICE = "Add a price greater than 0 before publishing"`) from `src/utils/listing-images.ts` via a venue wrapper `assertVenuePrice(status, price)` in `src/modules/venue/venue.service.ts` that converts any thrown error into `new AppError(PUBLISH_NEEDS_PRICE, 400)`.
   - `OFF_MARKET_STATUSES` in `listing-images.ts` already contains `"draft"`, `"paused"`, `"archived"`, and `"rejected"`.
2. **`VenueSvc.createVenue`:**
   - Call `assertVenuePrice(finalStatus, data.price)` after resolving `finalStatus` (`draft` vs. `pending`).
   - Creating a `draft` with `price: 0` or omitted `price` succeeds (`price` stored as `0`).
   - Publishing (`finalStatus === "pending"`) with `price: 0`, `<= 0`, or omitted `price` throws `AppError(PUBLISH_NEEDS_PRICE, 400)`.
3. **`VenueSvc.updateVenue`:**
   - Mirror `AssetSvc.updateAsset` / `ServiceSvc.updateService`:
     - When `data.status === VenueStatus.draft || data.status === VenueStatus.pending` (or when transitioning from `draft` to `pending`): check `assertVenuePrice(finalStatus, data.price !== undefined ? data.price : Number(venue.price))` (inside `assertPublishableVenue` too when leaving `draft`, so a draft submitted with `{ status: "pending" }` and `venue.price === 0` is refused with `400`).
     - When `data.price !== undefined`: check `assertVenuePrice(data.status === VenueStatus.archived || data.status === VenueStatus.rejected ? data.status : finalStatus, data.price)`, refusing `{ price: 0 }` on a `pending` or `available` venue while still permitting off-market edits (`draft`, `archived`, `rejected`).
   - `VenueSvc.deleteVenue` (`archiveVenue`) and `AdminSvc.rejectVenue` (`setVenueStatus(..., archived/rejected)`) do not call `assertVenuePrice` on an on-market status, so archiving or rejecting a `₱0` venue continues to work without error.

## 3. Collision & Isolation Analysis

- **IDE split:** Claimed under Antigravity in `ide-work-split.md`; worked exclusively in `active_workspace/_wt-agy-api-662` on branch `fix/venue-publish-requires-price`. Zero overlap with Claude Code's `_wt-api-priority` (`booking.service.ts`) or open audit issues (`api#679`, `api#680`, `api#684`).
- **Database:** No schema or migration changes (`Venue.price` remains non-nullable numeric/Decimal defaulting to `0` for drafts).
