---
title: Migrate cheapest-go-mobile to Flutter with 3-Tier FAOS Architecture
status: done
owner: rmValdez
created_by: rmValdez
updated_by: [rmValdez]
updated: 2026-11-02
---

# Migrate cheapest-go-mobile to Flutter with 3-Tier FAOS Architecture

## Status and resume point

- **State:** done
- **Done so far:**
  - Inspected `cheapest-go-mobile` branches (`main`, `staging`, `feat/hotel-changes`, `feat/profile-fixes`) and domain glossary (`CONTEXT.md`). (rmValdez, 2026-10-28)
  - Inspected `next-template-v1` FAOS 3-Tier specification (`src/app`, `src/features`, `src/shared`, and `tools/validate-architecture.mjs`). (rmValdez, 2026-10-28)
  - Created branch `feat/flutter-faos` from `staging` in `active_workspace/cheapest-go-mobile`. (rmValdez, 2026-10-28)
  - Scaffolded Flutter 3.44.2 / Dart 3.12.2 project (`cheapest_go_mobile`) with the 3-Tier FAOS directory layout (`lib/app/`, `lib/features/`, `lib/shared/`). (rmValdez, 2026-10-28)
  - Implemented `tools/validate_architecture.dart` enforcing FAOS boundary rules (`✅ Architectural boundaries cleanly intact. Feature isolation guaranteed.`). (rmValdez, 2026-10-28)
  - Ported shared infrastructure (`api_error.dart`, `error_router.dart`, `retry_policy.dart`, `env.dart`, `token.dart`, `http.dart`, `roles.dart`, `permissions.dart`, `rbac.dart`, `flags.dart`, `pagination.dart`, `skeleton.dart`, `ui_store.dart`, `currency.dart`). (rmValdez, 2026-10-28)
  - Ported domain features from `staging` (`auth`, `hotels`, `flights`, `trips`, `saved`, `explore`, `profile`) and wired the 6-tab `StatefulShellRoute.indexedStack` in `lib/app/router/app_router.dart`. (rmValdez, 2026-10-28)
  - Audited `cheapestgo-api-v2` routes/controllers/services and fixed all mobile API clients (`hotels_client.dart`, `hotels_contract.dart`, `flights_client.dart`, `auth_api.dart`, `auth_contract.dart`, `trips_view.dart`, `http.dart`) to target `/api/v2/*` endpoints and schemas instead of retired V1 `/api/fn/*` and `/api/booking/*` routes. (rmValdez, 2026-10-29)
  - Implemented the user-approved "Kinetic Horizon" design system in `lib/app/theme/app_theme.dart`, `hotel_search_view.dart`, `flights_view.dart`, and `app_router.dart`: Google Fonts (`Plus Jakarta Sans` & `Inter`), dynamic color palette (`#004AC6` primary, `#006242` tertiary/golf, `#F43F5E` deal-coral, `#FAF8FF` surface), Category Segmented Switcher, Itinerary & Course selector, Hero Promotional showcase, Route Interchange cards, and Smart Fare Forecast. (rmValdez, 2026-10-29)
  - Verified `validate_architecture.dart` (0 violations), `flutter analyze` (0 issues), and `flutter test` (`6/6 tests passed`). (rmValdez, 2026-10-29)
  - Successfully built, installed, and verified live on-device execution on physical Realme device (`RMX3231` / `0151312S28102753`, Android 11 / API 30) with zero crashes. (rmValdez, 2026-10-29)
  - Consolidated Saved Stays into `features/trips` with a segmented switcher (`Bookings` / `Saved Stays`). (rmValdez, 2026-10-29)
  - Evaluated `gate-closes-app-v2` architecture and implemented the custom Bezier `GlobeBottomNav` dome bar with an interactive 3D Globe button situated directly between Hotels and Flights. (rmValdez, 2026-10-29)
  - Resolved 40px overflow issue on narrow viewports (360px) in `flights_view.dart` and `hotel_search_view.dart` by introducing adaptive `Wrap` and `Expanded` pricing columns. (rmValdez, 2026-10-29)
  - Refactored mobile design into minimalist, frosted-glass design tokens (`AppColors`, `AppEffects`, `AppRadius`, `GlassCard`, `AppPrimaryButton`, `AppSecondaryButton`, `AppFilterChip`). (rmValdez, 2026-10-29)
  - Committed mobile codebase in 5 logical feature commits and pushed `feat/flutter-faos` to origin:
    1. `8675eb9 feat(core): initialize flutter 3-tier FAOS architecture and shared kernel`
    2. `db585c1 feat(design): implement minimalist design tokens, frosted glass cards, and bezier globe nav`
    3. `9c0c361 feat(views): implement explore, hotel search, flight booking, 3d globe map, and consolidated trips`
    4. `30a15c1 test(mobile): add FAOS boundary validation, token extension, and navigation tests`
    5. `5e5456d chore(mobile): remove legacy expo react native codebase and update readme` (rmValdez, 2026-10-29)
  - Opened pull request #7 to `staging`: https://github.com/FORHU/cheapest-go-mobile/pull/7. (rmValdez, 2026-10-29)
  - Resolved merge conflict with `staging` and upgraded GitHub CI workflows (`ci.yml`, `staging.yml`) to Flutter test, analysis, and FAOS architecture verification. (rmValdez, 2026-10-29)
  - GitHub Actions CI run #40825820050 passed (`Validate`: 100% GREEN, status: `CLEAN` / `MERGEABLE`). (rmValdez, 2026-10-29)
  - Pull request #7 successfully merged into `staging` on GitHub. (rmValdez, 2026-10-29)
- **Next steps:**
  1. Start next task branch from updated `staging` for native Stripe payment sheet (`flutter_stripe`) and Mapbox interactive maps.
- **Working branches:** library: `docs/cheapestgo-workspace`; `cheapest-go-mobile`: `staging` (merged PR #7); `cheapestgo-api-v2`: `main` (clean); `cheapestgo-app-v2`: `main` (clean)
- **Blockers and open questions:** None.
- **Last verified:** 2026-10-29

## Objective

Replace the Expo / React Native codebase in `cheapest-go-mobile` with a production-grade Flutter application structured around the **3-Tier FAOS (Feature-Oriented Architecture Standard)** pattern (`lib/app/`, `lib/features/`, `lib/shared/`) modeled after `next-template-v1`.

## Affected repositories

- `cheapest-go-mobile`: Scaffold Flutter FAOS architecture, boundary validator (`tools/validate_architecture.dart`), shared infrastructure, and domain features (`auth`, `hotels`, `flights`, `trips`, `saved`, `profile`).

## Requirements

- **In scope:**
  - **3-Tier FAOS Layout (`lib/`):**
    - `lib/app/`: Thin composition layer only (`app.dart`, `router/` with `go_router`, `theme/`). Zero business logic or direct data-fetching client calls.
    - `lib/features/`: Isolated business domains (`auth`, `hotels`, `flights`, `trips`, `saved`, `profile`), each with `api/`, `contracts/`, `providers/`, `widgets/`, `views/`, and `feature_manifest.dart`.
    - `lib/shared/`: Deterministic, business-agnostic infrastructure (`api/`, `auth/`, `config/`, `errors/`, `flags/`, `ui/`, `utils/`).
  - **Static Boundary Enforcement (`tools/validate_architecture.dart`):**
    - Rule 1: `shared/` must never import from `features/` or `app/`.
    - Rule 2: `features/<A>` must never import from `features/<B>`. Cross-feature composition happens only in `app/`.
    - Rule 3: `app/` contains zero business logic and cannot call low-level HTTP/repository clients directly.
    - Rule 4: Enforce package imports (`package:cheapest_go_mobile/...`) rather than deep relative imports (`../../`).
  - **Feature Parity with Mobile Domain (`CONTEXT.md` & `README.md`) and `cheapestgo-api-v2` (`/api/v2/*`):**
    - Auth (login, register, forgot/reset password, session persistence via `/api/v2/auth/*`)
    - Main tabs (`Home`, `Search`, `Trips`, `Saved`, `Explore`, `Profile`)
    - Hotels flow (`POST /api/v2/hotels/search`, `GET /api/v2/hotels/property/:id`, `POST /api/v2/hotels/prebook`, `POST /api/v2/hotels/create-payment`, `POST /api/v2/hotels/confirm`)
    - Flights flow (`POST /api/v2/flights/search`, `POST /api/v2/mobile/flights/book`, `POST /api/v2/mobile/flights/confirm`)
- **Out of scope:**
  - Modifying external starter templates outside this workspace.
  - Phase 2 ChatWonder AI / Voice Layer features until Phase 1 parity is complete.

## Acceptance criteria

- Flutter project builds and runs cleanly on target mobile platforms.
- `flutter analyze`, `dart run tools/validate_architecture.dart`, and `flutter test` pass with zero violations.
- All 3-Tier FAOS boundary rules hold across `lib/app/`, `lib/features/`, and `lib/shared/`.

## Testing requirements

- `flutter analyze` (zero warnings/errors)
- `dart run tools/validate_architecture.dart` (zero boundary violations)
- `flutter test` (unit and widget tests for shared infrastructure and features)

## Dependencies and open questions

- Resolved: `feat/flutter-faos` branched from `staging` in `cheapest-go-mobile`. (rmValdez, 2026-10-28)
- Resolved: All API calls target `cheapestgo-api-v2` (`/api/v2/*`). (rmValdez, 2026-10-29)

## Implementation notes

- Domain vocabulary in `cheapest-go-mobile/CONTEXT.md` and `cheapestgo-app-v2/CONTEXT.md` applies:
  - **Stay Total** vs **Nightly Rate** (divided server-side, never divided again in client UI).
  - **Display Currency** vs **Supplier Currency** vs **Charge Currency** (prebook locks the authoritative price/currency).
  - **Favorite** (action) / **Saved hotel** (stored item, device-local).

## QA outcomes

- `dart run active_workspace/cheapest-go-mobile/tools/validate_architecture.dart`: **Passed** (`✅ Architectural boundaries cleanly intact. Feature isolation guaranteed.`) (rmValdez, 2026-10-29)
- `flutter analyze active_workspace/cheapest-go-mobile`: **Passed** (`No issues found!`) (rmValdez, 2026-10-29)
- `flutter test` (in `active_workspace/cheapest-go-mobile`): **Passed** (`6/6 tests passed` — retry policy, error router, RBAC engine, currency conversion, V2 `HotelSummary` & `PrebookQuote` contract parsing, and `CheapestGoApp` shell widget test) (rmValdez, 2026-10-29)
- Physical Device Test (`Realme RMX3231` / `0151312S28102753`, Android 11): **Passed** (APK installed via ADB, app started into foreground `MainActivity`, zero runtime exceptions or crash events in logcat) (rmValdez, 2026-10-29)

## Known limitations

- Stripe payment sheet and Mapbox map layers currently use standard web/mock fallback widgets pending native key binding.

## Permanent documentation updated

- [CheapestGo Project README](../../../../README.md)
- [cheapest-go-mobile Repository README](../../README.md)
