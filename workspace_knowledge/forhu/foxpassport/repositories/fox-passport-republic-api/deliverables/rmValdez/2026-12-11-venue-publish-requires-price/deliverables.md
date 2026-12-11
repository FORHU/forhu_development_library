---
title: A venue cannot be published without a price (api#662) — Deliverables
status: active
updated: 2026-12-11
created_by: rmValdez
updated_by: []
---

# A venue cannot be published without a price (api#662) — Deliverables

## Steps

1. Update `src/modules/venue/venue.service.ts` to run `assertVenuePrice` (wrapping `assertListingPrice` into `AppError(..., 400)`) on `createVenue` and `updateVenue` (including draft-to-pending submission and live venue price updates).
2. Add `tests/venue.publish-price.spec.ts` covering:
   - Publishing a new venue at `₱0` or with no `price` is refused (`400`, `PUBLISH_NEEDS_PRICE`); saving a `₱0` or unpriced `draft` succeeds.
   - Submitting a `₱0` draft (`{ status: "pending" }`) is refused unless a positive `price` is supplied; submitting with `{ status: "pending", price: 5000 }` succeeds.
   - Updating a `pending` or `available` venue to `price: 0` is refused (`400`, `PUBLISH_NEEDS_PRICE`).
   - Archiving (`VenueSvc.deleteVenue`) or rejecting (`AdminSvc.rejectVenue` / off-market status) a `₱0` venue succeeds.
3. Update any existing venue spec fixtures that publish test venues without specifying `price` (such as `tests/venue.draft-required-fields.spec.ts` if its `complete` fixture omits `price`) so existing venue specs accurately model valid publishable venues while keeping draft tests unpriced.
4. Run all 5 required API checks (`validate`, `validate:rbac`, `lint`, `test`, `build`), run `/code-reviewer`, push `fix/venue-publish-requires-price`, and open PR to `staging` (`Closes #662`, manual merge).

## Acceptance Criteria

As in [api#662](https://github.com/FORHU/fox-passport-republic-api/issues/662).
