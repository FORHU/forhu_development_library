---
title: cheapest-go-mobile
status: active
created_by: rmValdez
updated_by: [rmValdez]
updated: 2026-11-03
---

# cheapest-go-mobile

## Role

- **URL:** https://github.com/FORHU/cheapest-go-mobile.git
- **Responsibility:** Mobile application for CheapestGo (hotel and flight discovery, prebook, checkout, saved hotels, booked trips, and user profile).
- **Depends on:** Web/API backend (`cheapestgo-api-v2` mounted at `/api/v2/*`; `EXPO_PUBLIC_WEB_API_URL` configures the base URL).

## Setup and commands

### Current `staging` implementation (Expo / React Native)
- **Install:** `npm install`
- **Run dev server:** `npx expo start --clear`
- **Run Android / iOS:** `npm run android` (`expo run:android`), `npm run ios` (`expo run:ios`)
- **Lint:** `npm run lint` (`eslint . --ext .ts,.tsx`)
- **Test:** `npm test` (`jest`), `npm run test:coverage` (`jest --coverage`)

### Planned Flutter FAOS architecture (in migration on `feat/flutter-faos`)
- **Architecture:** 3-Tier FAOS (`lib/app/`, `lib/features/`, `lib/shared/`) modeled after `next-template-v1`, enforced by `tools/validate_architecture.dart`.
- **Commands:**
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
- **Legacy V1 vs `cheapestgo-api-v2` (`/api/v2/*`) endpoint mismatch:** The Expo app on `staging` called retired V1 routes (`/api/fn/travelgatex-search`, `/api/booking/prebook`, `/api/booking/create-payment`, `/api/booking/confirm`, `/api/auth/signup`), which caused hotel search, property details, and booking flows to fail against `cheapestgo-api-v2`. On `feat/flutter-faos`, all clients target `/api/v2/*`:
  - Destination autocomplete: `POST /api/v2/autocomplete` (fallback `GET /api/v2/hotels/destinations`)
  - Hotel search: `POST /api/v2/hotels/search` with `{ destination, checkIn, checkOut, adults, children, rooms, countryCode, currency }` (returns `price` as nightly rate and `stayTotal` as full stay price)
  - Hotel property details: `GET /api/v2/hotels/property/:id?checkIn=...&checkOut=...&adults=...&children=...` (returns `{ content, reviews, reviewItems, rooms }`)
  - Hotel prebook & checkout: `POST /api/v2/hotels/prebook`, `POST /api/v2/hotels/create-payment` (`requireAuth`), and `POST /api/v2/hotels/confirm` (`requireAuth`)
  - Flight search & booking: `POST /api/v2/flights/search` (requires top-level `origin`, `destination`, `departureDate`, `adults`, `children`, `infants`), `POST /api/v2/mobile/flights/book`, and `POST /api/v2/mobile/flights/confirm`
  - Trips: `GET /api/v2/mobile/trips` (`requireAuth`, returns `{ hotels: [...], flights: [...] }`)
  - Auth: `POST /api/v2/auth/register` (`first_name`, `last_name`), `POST /api/v2/auth/login` (sets `__Host-access_token` / `access_token` + `refresh_token` cookies; mobile parses `Set-Cookie` and sends both `Cookie` and `Authorization: Bearer <token>`), `GET /api/v2/auth/me`, `POST /api/v2/auth/request-reset`, `POST /api/v2/auth/logout`
  - Safe local hotel booking testing: `cheapestgo-api-v2` supports `HOTEL_PROVIDER=mock` (and `MOCK_HOTEL_SCENARIO`) to test the full search → prebook → payment → confirm flow without calling TravelgateX.
- In the existing Expo app, React Native 0.76+ non-writable `Event.prototype` constants require `polyfills/EventPatch.js` loaded first in `metro.config.js`.
- Landing page data (`flight_deals`, `unique_stays`) in the Expo app is stubbed in `lib/landing.ts`.

## Where its own docs live

- `README.md` (on `staging`): Expo CLI/EAS setup, environment variables, app directory layout, and known issues.
- `CONTEXT.md` (on `staging`): Hotel domain glossary (`Favorite` / `Saved hotel`, `Offer / Rate`, `Prebook`, `Booking`, `Lead guest`, `Aggregate score vs Review`).
- `docs/` (on `staging`): Existing repository notes.

## Current state

- **Checked-out branch:** `feat/map-v2` (branched from `staging`)
- **Open pull requests:** [#24](https://github.com/FORHU/cheapest-go-mobile/pull/24) `feat/presentation-polish` (#23) → `staging` (awaiting review, CI passed). #17, #20, #21 merged.
- **Current focus:** v2 redesign (issue #12) merged into `staging`: airport hubs, Stay & Play (hotels + golf) and flights on mock data, styled to match app_v2 in light and dark. Next: wire `TravelCatalog` to `cheapestgo-api-v2`.

## Tasks

- [Flutter FAOS Migration](tasks/rmValdez/flutter-faos-migration.md) (`done`)
- [Interactive 2D/3D Map with Airport Hubs and In-Flight Tracker](tasks/rmValdez/map-hub-and-flight-tracker.md) (`done`)
- [Native Mapbox 3D Globe and 2D Engine Integration](tasks/rmValdez/mapbox-globe-engine-integration.md) (`done`)
- [Mobile v2 redesign: airport hubs, golf and hotel booking](tasks/rmValdez/v2-airport-golf-redesign.md) (`done`)
- [Map v2: app_v2 look, stays & golf pins, airport → hub](tasks/rmValdez/map-v2.md) (`done`)
- [Track my flight: live position of your booked flight, offline in the air](tasks/rmValdez/track-my-flight.md) (`done`)
- [Hotels and flights from cheapestgo-api-v2 (phase 1)](tasks/rmValdez/api-catalog-phase1.md) (`planned`, paused: app stays on sample data)
- [Presentation polish: release map crash, pickers, pins on land, demo tools](tasks/rmValdez/presentation-polish.md) (`done`)