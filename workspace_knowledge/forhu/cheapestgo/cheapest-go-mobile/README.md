---
title: cheapest-go-mobile
status: active
updated: 2026-10-28
---

# cheapest-go-mobile

## Role

- **URL:** https://github.com/FORHU/cheapest-go-mobile.git
- **Responsibility:** Mobile application for CheapestGo (hotel and flight discovery, prebook, checkout, saved hotels, booked trips, and user profile).
- **Depends on:** Web/API backend (`cheapestgo-api-v2` target for V2 parity; existing `staging` Expo codebase points to `EXPO_PUBLIC_WEB_API_URL`).

## Setup and commands

### Current `staging` implementation (Expo / React Native)
- **Install:** `npm install`
- **Run dev server:** `npx expo start --clear`
- **Run Android / iOS:** `npm run android` (`expo run:android`), `npm run ios` (`expo run:ios`)
- **Lint:** `npm run lint` (`eslint . --ext .ts,.tsx`)
- **Test:** `npm test` (`jest`), `npm run test:coverage` (`jest --coverage`)

### Planned Flutter FAOS architecture (in migration)
- **Architecture:** 3-Tier FAOS (`lib/app/`, `lib/features/`, `lib/shared/`) modeled after `next-template-v1`, enforced by `tools/validate_architecture.dart`.
- **Commands (once scaffolded):**
  - Install: `flutter pub get`
  - Static analysis: `flutter analyze`
  - Architecture boundary check: `dart run tools/validate_architecture.dart`
  - Test: `flutter test`
  - Run: `flutter run`

## Branch and pull request rules

- Repository has no `AGENTS.md` or `CLAUDE.md`.
- Task branches (`feat/*` or `fix/*`) start from `staging` and open pull requests targeting `staging`.
- Releases merge `staging` into `main` via pull request on GitHub.

## Quirks and gotchas

- `main` currently holds only `.github/` CI/CD workflow files (`eas env:push` commits), while the full Expo SDK 56 / React Native 0.85 codebase lives on `staging` (and unmerged commits on `origin/feat/hotel-changes` and `origin/feat/profile-fixes`).
- In the existing Expo app, React Native 0.76+ non-writable `Event.prototype` constants require `polyfills/EventPatch.js` loaded first in `metro.config.js`.
- Landing page data (`flight_deals`, `unique_stays`) in the Expo app is stubbed in `lib/landing.ts`.

## Where its own docs live

- `README.md` (on `staging`): Expo CLI/EAS setup, environment variables, app directory layout, and known issues.
- `CONTEXT.md` (on `staging`): Hotel domain glossary (`Favorite` / `Saved hotel`, `Offer / Rate`, `Prebook`, `Booking`, `Lead guest`, `Aggregate score vs Review`).
- `docs/` (on `staging`): Existing repository notes.

## Current state

- **Checked-out branch:** `feat/flutter-faos` (branched from `staging`; Flutter 3-Tier FAOS migration scaffolded and verified)
- **Open pull requests:** None
- **Current focus:** Flutter 3-Tier FAOS architecture (`lib/app/`, `lib/features/`, `lib/shared/`) with all `staging` features ported (`auth`, `hotels`, `flights`, `trips`, `saved`, `explore`, `profile`).

## Tasks

- [Flutter FAOS Migration](tasks/flutter-faos-migration.md) (`in progress`)

