---
title: Migrate cheapest-go-mobile to Flutter with 3-Tier FAOS Architecture
status: active
updated: 2026-10-28
---

# Migrate cheapest-go-mobile to Flutter with 3-Tier FAOS Architecture

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Inspected `cheapest-go-mobile` branches (`main`, `staging`, `feat/hotel-changes`, `feat/profile-fixes`) and domain glossary (`CONTEXT.md`).
  - Inspected `next-template-v1` FAOS 3-Tier specification (`src/app`, `src/features`, `src/shared`, and `tools/validate-architecture.mjs`).
  - Created branch `feat/flutter-faos` from `staging` in `active_workspace/cheapest-go-mobile`.
  - Scaffolded Flutter 3.44.2 / Dart 3.12.2 project (`cheapest_go_mobile`) with the 3-Tier FAOS directory layout (`lib/app/`, `lib/features/`, `lib/shared/`).
  - Implemented `tools/validate_architecture.dart` enforcing FAOS boundary rules (`✅ Architectural boundaries cleanly intact. Feature isolation guaranteed.`).
  - Ported shared infrastructure (`api_error.dart`, `error_router.dart`, `retry_policy.dart`, `env.dart`, `token.dart`, `http.dart`, `roles.dart`, `permissions.dart`, `rbac.dart`, `flags.dart`, `pagination.dart`, `skeleton.dart`, `ui_store.dart`, `currency.dart`).
  - Ported domain features from `staging` (`auth`, `hotels`, `flights`, `trips`, `saved`, `explore`, `profile`) and wired the 6-tab `StatefulShellRoute.indexedStack` in `lib/app/router/app_router.dart`.
  - Verified `flutter analyze` passes with 0 issues.
- **Next steps:**
  1. Port the exact visual design, colors, typography, cards, and modals from the Expo codebase on `origin/staging` (`app/(tabs)/*`, `app/(auth)/*`, `components/*`) into the Flutter FAOS `views/` and `widgets/`.
  2. Run and verify the updated UI on the physical Android device (`RMX3231` / `0151312S28102753`).
  3. Wire native Stripe payment sheet (`flutter_stripe`) and Mapbox (`mapbox_maps_flutter`), then commit `feat/flutter-faos` and open a PR to `staging`.
- **Working branches:** library: `docs/cheapestgo-workspace` (pull request: https://github.com/FORHU/forhu_development_library/pull/17); `cheapest-go-mobile`: `feat/flutter-faos` (uncommitted Flutter FAOS migration files); `cheapestgo-api-v2`: `main` (clean); `cheapestgo-app-v2`: `main` (clean)
- **Blockers and open questions:** None.
- **Last verified:** 2026-10-28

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
  - **Feature Parity with Mobile Domain (`CONTEXT.md` & `README.md`):**
    - Auth (login, register, forgot/reset password, session persistence)
    - Main tabs (`Home`, `Search`, `Trips`, `Saved`, `Explore`, `Profile`)
    - Hotels flow (search, hotel details `[id]`, Offer/Rate selection, Prebook lock, Stripe checkout)
    - Flights flow (search results, flight checkout)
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

- Confirm branch base (`staging` vs `main`) for creating `feat/flutter-faos` in `cheapest-go-mobile`.
- Confirm whether API calls target `cheapestgo-api-v2` (`/api/v2`) exclusively.

## Implementation notes

- Domain vocabulary in `cheapest-go-mobile/CONTEXT.md` and `cheapestgo-app-v2/CONTEXT.md` applies:
  - **Stay Total** vs **Nightly Rate** (divided server-side, never divided again in client UI).
  - **Display Currency** vs **Supplier Currency** vs **Charge Currency** (prebook locks the authoritative price/currency).
  - **Favorite** (action) / **Saved hotel** (stored item, device-local).

## QA outcomes

- `dart run active_workspace/cheapest-go-mobile/tools/validate_architecture.dart`: **Passed** (`✅ Architectural boundaries cleanly intact. Feature isolation guaranteed.`)
- `flutter analyze active_workspace/cheapest-go-mobile`: **Passed** (`No issues found!`)
- `flutter test` (in `active_workspace/cheapest-go-mobile`): **Passed** (`5/5 tests passed` — retry policy, error router, RBAC engine, currency conversion, and `CheapestGoApp` shell widget test)

## Known limitations

- Pending implementation.

## Permanent documentation updated

- [CheapestGo Project README](../../../README.md)
- [cheapest-go-mobile Repository README](../README.md)

