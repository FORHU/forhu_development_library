---
title: Migrate cheapest-go-mobile to Flutter with 3-Tier FAOS Architecture
status: active
updated: 2026-10-28
---

# Migrate cheapest-go-mobile to Flutter with 3-Tier FAOS Architecture

## Status and resume point

- **State:** planned
- **Done so far:**
  - Inspected `cheapest-go-mobile` branches (`main`, `staging`, `feat/hotel-changes`, `feat/profile-fixes`) and domain glossary (`CONTEXT.md`).
  - Inspected `next-template-v1` FAOS 3-Tier specification (`src/app`, `src/features`, `src/shared`, and `tools/validate-architecture.mjs`) to map its architecture to Flutter.
  - Created repository documentation and this task record in the library.
- **Next steps:**
  1. Confirm with user whether to start a new branch `feat/flutter-faos` from `staging` (or `main`) in `active_workspace/cheapest-go-mobile`.
  2. Verify local Flutter SDK (`flutter --version`) and scaffold the Flutter project in `active_workspace/cheapest-go-mobile`.
  3. Create the 3-Tier FAOS directory structure (`lib/app/`, `lib/features/`, `lib/shared/`) and port `tools/validate_architecture.dart` to enforce import boundaries.
  4. Implement `lib/shared/` core infrastructure (`env.dart`, `http_client.dart`, `token_storage.dart`, `api_error.dart`, `error_router.dart`, `rbac.dart`, base UI components).
  5. Port features slice by slice (`auth`, `hotels`, `flights`, `trips`, `saved`, `profile`).
- **Working branches:** library: `docs/cheapestgo-workspace` (pull request: none open; #7 merged); `cheapest-go-mobile`: `staging`; working tree clean
- **Blockers and open questions:**
  - Confirm whether the Flutter app should replace the Expo tree on a `feat/*` branch off `staging`, and whether it should target `cheapestgo-api-v2` (`/api/v2`) endpoints from day one.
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

- Pending implementation.

## Known limitations

- Pending implementation.

## Permanent documentation updated

- [CheapestGo Project README](../../README.md)
- [cheapest-go-mobile Repository README](../README.md)

