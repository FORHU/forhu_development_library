---
title: Live booking checkout: hotel pre-book rate lock and flight revalidation (phase 2)
status: done
updated: 2026-11-04
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Live booking checkout: hotel pre-book rate lock and flight revalidation (phase 2)

Saved in `workspace_knowledge/forhu/cheapestgo/repositories/cheapest-go-mobile/tasks/rmValdez/booking-checkout-phase2.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Completed Phase 1 live catalog browsing ([PR #30](https://github.com/FORHU/cheapest-go-mobile/pull/30) merged into `staging`) (rmValdez, 2026-11-04)
  - Created issue `cheapest-go-mobile#31` on board 17 and moved status to `In progress` (rmValdez, 2026-11-04)
  - Implemented simulated 15-minute rate hold countdown timer on `HotelCheckoutView` and `FlightCheckoutView` with expiration notice and refresh action (rmValdez, 2026-11-04)
  - Implemented TGX supplier rate shift prompt & warning modal, detailing previous vs new total, difference in pesos, and acceptance flow (rmValdez, 2026-11-04)
  - Added flight fare revalidation badge ("Fare verified · Price guaranteed") and transparent baggage policy breakdown (rmValdez, 2026-11-04)
  - Added lead guest / passenger autofill from signed-in traveler (`authStore.user`) and quick demo autofill helper (rmValdez, 2026-11-04)
  - Wired deep query parameters (`shift`) into `app_router.dart` for deep linking and testing (rmValdez, 2026-11-04)
  - Added 11 new automated unit and widget tests in `test/features/checkout_mock_test.dart` (rmValdez, 2026-11-04)
  - Verified with `validate_architecture.dart` (0 violations), `flutter analyze` (0 issues), and full test suite (95/95 tests passing) (rmValdez, 2026-11-04)
  - Opened [PR #32](https://github.com/FORHU/cheapest-go-mobile/pull/32) targeting `staging` (`Closes #31`), verified CI pass (rmValdez, 2026-11-04)
  - Merged PR #32 into `staging`, closed issue #31 (`completed`), and moved status to `Done` on Board 17 (rmValdez, 2026-11-04)
- **Working branches:** library: `docs/rmValdez-cheapestgo-workspace`; `cheapest-go-mobile`: `staging` (synced with `origin/staging` `ff5ff7c`)
- **Issues:** `cheapest-go-mobile#31` (https://github.com/FORHU/cheapest-go-mobile/issues/31), board status `Done`, closed (merged to staging)
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-04

## Objective

Move hotel and flight checkout from basic mock forms to comprehensive rate-locking, price change alerts, fare revalidation, and booking completion workflows, verifying price stability and provider availability.

## Affected repositories

- `cheapest-go-mobile`: checkout view workflows, rate lock state, price-change modal/banner, models, tests.

## Requirements

- **In scope:**
  - Hotel rate hold lock with 15-minute expiration countdown timer and refresh capability.
  - Flight fare revalidation presentation ("Fare verified · Price guaranteed") and baggage policy breakdown.
  - Supplier price change prompt and alert modal with clear option to proceed with new total or cancel.
  - Mock checkout default preserved for testing and offline demos.
  - Lead guest autofill from signed-in user (`authStore.user`) and quick demo fill button.
  - Confirmed bookings recorded into local `bookingsStore` with booking reference and route map download trigger.
- **Out of scope:**
  - Real credit card entry / live Stripe payment charges in phase 2 (payment intent creation & commit can be simulated / mock-finalized while rates are locked).
  - Golf booking backend (remains mock).

## Acceptance criteria

- [x] Hotel checkout displays 15-minute rate hold countdown timer and refresh action
- [x] Flight checkout verifies fare revalidation status badge and baggage breakdown
- [x] Supplier price shifts prompt the traveler before proceeding
- [x] Mock checkout remains default and tests pass cleanly without network
- [x] `validate_architecture`, `flutter analyze`, and `flutter test` pass (95/95 tests passing)

## Testing requirements

- `dart run tools/validate_architecture.dart`: PASS (0 violations)
- `flutter analyze`: PASS (0 issues)
- `flutter test`: PASS (95/95 tests passing)
