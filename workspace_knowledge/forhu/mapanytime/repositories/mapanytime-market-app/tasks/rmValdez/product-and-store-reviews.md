---
title: Wire product and store reviews into mobile app (CAT-6, STO-6)
status: done
updated: 2026-11-09
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Wire product and store reviews into mobile app (CAT-6, STO-6)

Saved in `workspace_knowledge/forhu/mapanytime/repositories/mapanytime-market-app/tasks/rmValdez/product-and-store-reviews.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Created issue `FORHU/mapanytime-market-app#84` on FORHU Project Board #32 and created branch `feat/product-and-store-reviews` from `origin/staging` (`99e94bd`) (rmValdez, 2026-11-09).
  - Added review endpoint constants (`productReviews`, `deleteProductReview`, `storeReviews`, `deleteStoreReview`, `myReviews`) to `lib/core/constants/api_endpoints.dart` (rmValdez, 2026-11-09).
  - Implemented `ReviewItem` & `ReviewListResult` (`lib/features/store/domain/entities/review_item.dart`), `ReviewRemoteDataSource` (`lib/features/store/data/review_remote_datasource.dart`), and Riverpod providers (`reviewRemoteDataSourceProvider`, `productReviewsProvider`, `storeReviewsProvider`) in `lib/features/store/presentation/controllers/store_controller.dart` (rmValdez, 2026-11-09).
  - Created `ProductReviewsSection` and `StoreReviewsSection` with a star rating & comment modal composer sheet and own-review deletion (`lib/features/store/presentation/widgets/reviews_section.dart`) and wired them into `ProductDetailPage` and `StorefrontPage` (rmValdez, 2026-11-09).
  - Updated `CLAUDE.md` in `mapanytime-market-app` to reference FORHU Project #32, added unit tests in `test/features/store/review_remote_datasource_test.dart`, ran all CI checks, opened [PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85) targeting `staging`, verified GitHub Actions CI passed, and moved `#84` to `Done` on Project Board #32 (rmValdez, 2026-11-09).
- **Next steps:**
  1. Merge `FORHU/mapanytime-market-app#85` into `staging` after human review.
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace` (auto-merged to `staging`)
  - `mapanytime-market-app`: `feat/product-and-store-reviews` (`8bc2d7d`, clean; PR https://github.com/FORHU/mapanytime-market-app/pull/85 targeting `staging`, CI passed)
- **Issues:**
  - `mapanytime-market-app#84` (https://github.com/FORHU/mapanytime-market-app/issues/84), board status `Done` (PR `#85` open to `staging`)
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-09

## Objective

Complete `CAT-6` (buyer product reviews) and `STO-6` (buyer store reviews) on the mobile client (`mapanytime-market-app`) by wiring the existing `/v1/reviews` endpoints from `mapanytime-api` into `ProductDetailPage` and `StorefrontPage`.

## Affected repositories

- `mapanytime-market-app`: Mobile buyer review endpoints, data source, Riverpod providers, UI sections/sheets on `ProductDetailPage` and `StorefrontPage`, unit tests, and `CLAUDE.md` board #32 update ([PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85)).

## Requirements

- **In scope:**
  - Public listing of product reviews (`GET /reviews/products/:productId`) and store reviews (`GET /reviews/stores/:storeId`) showing average rating, review count, reviewer display name, star rating, comment, and date.
  - Authenticated buyer upsert (`PUT /reviews/products/:productId`, `PUT /reviews/stores/:storeId`) with integer rating `1..5` and optional comment, surfacing server 403 messages gracefully when the buyer has no completed order for that product/store.
  - Own-review deletion (`DELETE /reviews/products/reviews/:reviewId`, `DELETE /reviews/stores/reviews/:reviewId`).
  - Updating `CLAUDE.md` to reference FORHU Project #32.
- **Out of scope:** Backend API changes (`/v1/reviews` is already complete and tested in `mapanytime-api`).

## Acceptance criteria

- `ProductDetailPage` displays product reviews (`averageRating`, `total`, and review cards) and lets signed-in buyers submit/update/delete a product review (`1–5` stars + optional comment).
- `StorefrontPage` displays store reviews and lets signed-in buyers submit/update/delete a store review (`1–5` stars + optional comment).
- `CLAUDE.md` points to FORHU Project #32.
- `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, and `flutter test` pass with 0 errors.

## Testing requirements

- Unit tests for `ReviewRemoteDataSource` and model parsing (`test/features/store/review_remote_datasource_test.dart`).
- Full test suite: `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, `flutter test`.

## Dependencies and open questions

None.

## Implementation notes

- Kept all review UI and domain/data files inside `lib/features/store/` so `test/architecture/feature_boundaries_test.dart` passes cleanly.

## QA outcomes

- `dart format --output=none --set-exit-if-changed .`: passed (269 files, 0 changed).
- `flutter analyze`: passed (`No issues found!`).
- `flutter test`: passed (230 tests passing, including `test/features/store/review_remote_datasource_test.dart` and `test/architecture/feature_boundaries_test.dart`).
- GitHub Actions CI (`Lint, Build & Test`) passed on [PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85).

## Known limitations

None.

## Permanent documentation updated

- [`workspace_knowledge/forhu/mapanytime/tasks/rmValdez/open-items.md`](../../../tasks/rmValdez/open-items.md)
- [`workspace_knowledge/forhu/mapanytime/README.md`](../../../README.md)
