---
title: Events catalog reads packages Deliverables & Execution Plan
status: completed
updated: 2026-11-20
created_by: rmValdez
updated_by: [rmValdez]
---

# Events catalog reads packages Deliverables & Implementation Plan

Issue: [mobile#416](https://github.com/FORHU/fox-passport-republic-mobile/issues/416). Branch: `fix/events-catalog-browse` (mobile, from `staging` `00aa97a`). Design: [architecture.md](architecture.md).

## 1. Deliverables Breakdown

1. The Events catalog lists published packages from `GET /event-templates/browse`.
2. Events doesn't send, apply or offer date filters or date sorting.
3. An Events item opens the package page, and saving it uses favorite type `event`.
4. Tests are updated and analyze is clean.

## 2. Step-by-Step Implementation Process

- **Phase 1: Contracts.** No API change. Use the existing `ApiEndpoints.eventsBrowse`.
- **Phase 2: Server.** None.
- **Phase 3: Mobile.**
  1. `lib/shared/catalog/catalog_repository.dart`: Events path → `eventsBrowse`. Stop sending `minPrice`, `minCapacity`, `fromDate`, `toDate` and `sortBy` for Events (the endpoint ignores them). Drop the client-side date filters and date sort for Events. Keep the client-side price, capacity and city filters.
  2. `lib/features/home/presentation/pages/home_page.dart`: remove `fromDate`/`sortBy` from the Events queries. The soon-row tap opens `eventDetail`.
  3. `lib/features/search/presentation/pages/search_page.dart`: no date default or date sort options for Events, the date filter is hidden for Events, and a tap opens `eventDetail`.
  4. `lib/features/favorites/data/favorites_repository.dart`: Events → `event`.
  5. Update the affected tests (catalog, search, home, favorites).
- **Phase 4: Verification.** `dart format` check, `flutter analyze` (0 issues), the feature-isolation scan, and `flutter test` (full suite: search, home and favorites are all touched).
- **Phase 5: Staging review.** Check on the test phone against the dev API that Events lists packages and a tap opens one. Open a PR to `staging` with `Closes #416` (PR mode `auto`, ready), then post the result on api#291 so FP-7 can close.

## 3. Acceptance Criteria

- [x] The Events catalog uses `GET /event-templates/browse` (`city`, `maxPrice`, `q`), like the web.
- [x] Date filters and date sorting are not sent for packages.
- [x] A tapped item opens the package page, and saving it works against the current API.
- [x] Tests are updated, analyze is clean, and it's checked on the Android emulator (`Pixel_7_API_36`); [mobile#434](https://github.com/FORHU/fox-passport-republic-mobile/pull/434) merged into `staging` (`0514480`, 2026-11-16) and released to `main` ([mobile#471](https://github.com/FORHU/fox-passport-republic-mobile/pull/471)); [mobile#416](https://github.com/FORHU/fox-passport-republic-mobile/issues/416) and [api#291](https://github.com/FORHU/fox-passport-republic-api/issues/291) closed.
