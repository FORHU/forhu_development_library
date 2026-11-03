---
title: Native Mapbox 3D Globe and 2D Engine Integration
status: done
updated: 2026-11-02
created_by: rmValdez
updated_by:
  - rmValdez
owner: rmValdez
---

# Native Mapbox 3D Globe and 2D Engine Integration

Saved as `workspace_knowledge/forhu/cheapestgo/repositories/cheapest-go-mobile/tasks/mapbox-globe-engine-integration.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Added `mapbox_maps_flutter: ^2.31.0` dependency to `active_workspace/cheapest-go-mobile/pubspec.yaml` (rmValdez, 2026-10-29)
  - Configured Mapbox Maven repository in `android/build.gradle.kts` using `MAPBOX_DOWNLOADS_TOKEN` and subproject Kotlin plugin resolution (rmValdez, 2026-10-29)
  - Enabled Java desugaring (`isCoreLibraryDesugaringEnabled = true`) with `com.android.tools:desugar_jdk_libs:2.1.4` in `android/app/build.gradle.kts` to resolve Android 11 Mapbox Common runtime classes (rmValdez, 2026-10-29)
  - Initialized Mapbox GL in `lib/main.dart` with access token and re-architected `MapView` in `lib/features/map/views/map_view.dart` with Mapbox Standard dusk 3D globe and Dark 2D Mercator styles (rmValdez, 2026-10-29)
  - Built native Annotation Managers (`CircleAnnotationManager`, `PointAnnotationManager`, `PolylineAnnotationManager`) for interactive hub dots, fare callouts, and flight corridors (rmValdez, 2026-10-29)
  - Maintained headless test fallback (`_MapCanvasPainter`) to preserve 100% CI automated test compatibility (13/13 passing tests) (rmValdez, 2026-10-29)
  - Built debug APK and verified live execution on physical Realme C21Y (`0151312S28102753`) (rmValdez, 2026-10-29)
  - Clarified design scope with user: strictly porting the visual map styling and projection engine from `gate-closes-app-v2`, while keeping CheapestGo hubs, hotels, flights, and tracking features intact (rmValdez, 2026-10-29)
  - Registered and created GitHub issue #10 on Project Board 17 (cheapestgo) with status `In progress` (rmValdez, 2026-10-29)
  - Re-architected `MapView` layout replacing inner `Scaffold` with `ColoredBox` and adjusted camera options (`zoom: 2.8`, `pitch: 35.0`) to center the 3D globe above the bottom navigation bar (rmValdez, 2026-10-30)
  - Repositioned `AirportHubSheet` (`bottom: 84`) to cradle cleanly above `GlobeBottomNav`'s center dome with active tab synchronization (rmValdez, 2026-10-30)
  - Ported Gate Closed hardware capability ladder (`MapTierPolicy`, `DeviceCapabilities`, `No3dReason`) via native `MainActivity.kt` MethodChannel to detect 32-bit architecture, RAM threshold (5 GB), and Android OS version (API 29+) (rmValdez, 2026-10-30)
  - Enhanced AppBar user profile dropdown: displays Traveler header, navigation to Profile & Account, and Log Out button, keeping map view mode strictly within Profile & Account (rmValdez, 2026-10-30)
  - Revamped Profile & Account view with pure Material 3 styling (zero HTML): user summary, live device hardware diagnostics, and preferences for App Theme, Map View Mode (with hardware availability status), and Map Theme Style (rmValdez, 2026-10-30)
  - Revamped Authentication views (`LoginView`, `RegisterView`, `ForgotPasswordView`) with pure Material 3 form widgets, inline validation, and reactive `AuthStore` integration without modifying layout or UX (rmValdez, 2026-10-30)
  - Implemented Light and Dark map theme modes (`MapThemeMode.light` and `MapThemeMode.dark`) supporting both 2D Mercator and 3D Globe with dynamic Mapbox style switching and fallback palette (rmValdez, 2026-10-30)
  - Cleaned map viewport by removing floating toggle controls from `MapView`, centralizing all 2D/3D and Light/Dark settings in Profile & Account preferences (rmValdez, 2026-10-30)
  - Expanded automated test suite from 13 tests to 22 tests covering hardware ladder policies, UI settings store persistence, and widget interactions (22/22 passing tests) (rmValdez, 2026-10-30)
  - Resolved mobile viewport width overflows (~40px) on the Flights screen (`flights_view.dart`) across Smart Fare Forecast cards, price tracking rows, carrier details, and Duffel verified ECOSAVER ribbons using responsive `Expanded` flex layouts and ellipsis overflow handlers (rmValdez, 2026-10-30)
  - Verified live on physical Realme C21Y (`0151312S28102753`): clean map rendering, hardware 32-bit detection notification, theme mode switching, and 0 layout overflow errors (rmValdez, 2026-10-30)
  - Committed and pushed `feat/map-continents-and-tier-enhancements` to `FORHU/cheapest-go-mobile` and opened Pull Request #11 targeting `staging` linking `Closes #10` (rmValdez, 2026-10-30)
  - GitHub Actions CI check run #41031557763 on PR #11 passed 100% green (Validate job in 1m14s) (rmValdez, 2026-10-30)
  - PR #11 merged into `staging` (2026-10-30); closed issue #10 as completed, board 17 status `Done` (rmValdez, 2026-11-02)
- **Next steps:** None (task completed and delivered).
- **Working branches:** library: `docs/rmValdez-cheapestgo-workspace` (PR #73 https://github.com/FORHU/forhu_development_library/pull/73, merged to `staging` 2026-11-02, CI N/A); `cheapest-go-mobile`: `staging` (in sync with `origin/staging`; PR #11 merged)
- **Issues:** `cheapest-go-mobile#10` (https://github.com/FORHU/cheapest-go-mobile/issues/10), closed, board status `Done`
- **Blockers and open questions:** None
- **Last verified:** 2026-11-02

## Objective

Replace the custom vector canvas math renderer in `cheapest-go-mobile` with the native Mapbox GL engine (`mapbox_maps_flutter: ^2.31.0`), importing the visual map styling (3D globe projection, dusk lighting preset, custom `#1D4A70` water and `#4C7656` terrain palette, and 2D Mercator switch) from `gate-closes-app-v2`, while keeping all CheapestGo destination hubs, airport hotels, direct flights, and live flight tracking functional.

## Affected repositories

- `cheapest-go-mobile`: Mapbox dependency, Android Gradle desugaring, `MapView` implementation with native annotation managers, phone availability ladder, profile/account and auth Material 3 upgrades.

## Requirements

- **In scope:**
  - Mapbox GL 3D Globe with Standard style and dusk lighting.
  - Mapbox GL 2D Lite mode with Mercator projection.
  - Native annotations for CheapestGo hubs (MNL, CRK, DPS, SIN, HND, DXB, LHR, JFK), fare badges, and flight corridors.
  - Retain headless canvas painter fallback in test environment to preserve CI test suite.
  - Phone hardware capability ladder (32-bit, RAM, Android OS version) checks.
  - Light and Dark map theme modes for 2D and 3D globe.
  - User icon dropdown in top navigation with traveler header and logout.
  - Material 3 revamp of Profile & Account screen and Auth screens (`LoginView`, `RegisterView`, `ForgotPasswordView`).
  - Maintain compatibility with Android 11 physical devices.
- **Out of scope:**
  - Copying gate-closes business logic or offer models (CheapestGo retains its own inventory and models).

## Acceptance criteria

- [x] Mapbox GL compiles and runs on physical Android 11 device without desugaring crashes.
- [x] 3D Globe renders across full viewport and centers above bottom navigation bar.
- [x] Hub selection pins and `AirportHubSheet` interact seamlessly.
- [x] Phone availability checks enforce 2D fallback on 32-bit devices (< 5GB RAM or < Android 10).
- [x] Light and Dark map styling options switch cleanly without breaking rendering.
- [x] Map view mode and map theme settings live cleanly within Profile & Account.
- [x] Architecture boundary validation passes (0 violations).
- [x] Automated test suite passes (22/22 passing tests).

## Testing requirements

- `dart run tools/validate_architecture.dart`
- `flutter analyze`
- `flutter test`
- `flutter build apk --debug` & physical device verification

## Dependencies and open questions

- `MAPBOX_DOWNLOADS_TOKEN` configured in local developer properties (`~/.gradle/gradle.properties`) for Mapbox Maven SDK access.
- `MAPBOX_ACCESS_TOKEN` loaded at runtime via `.env` / `--dart-define` (untracked, never committed to git).

## Implementation notes

- Android 11 / API 30 compatibility requires Java 8 desugaring (`isCoreLibraryDesugaringEnabled = true` with `desugar_jdk_libs:2.1.4`) in `android/app/build.gradle.kts` to satisfy Mapbox Common HTTP backend classes.
- Standard style uses `basemap` import configurations (`lightPreset: 'dusk'`, `colorWater: '#1D4A70'`, `colorLand: '#4C7656'`).
- The test environment (`Platform.environment.containsKey('FLUTTER_TEST')`) falls back to `_MapCanvasPainter` to ensure CI automated tests run headlessly without OpenGL hardware contexts.

## QA outcomes

- `dart run tools/validate_architecture.dart`: passed (0 violations) (rmValdez, 2026-10-30)
- `flutter analyze`: passed (0 issues found) (rmValdez, 2026-10-30)
- `flutter test`: passed (22/22 passing tests) (rmValdez, 2026-10-30)
- `flutter build apk --debug`: passed (assembled in 13.5s, installed and launched on Realme C21Y) (rmValdez, 2026-10-30)

## Known limitations

- Mapbox GL renders via an Android SurfaceTexture/TextureView; layout bounds must not be constrained by redundant nested `Scaffold` widgets within `IndexedStack`.

## Permanent documentation updated

- [CheapestGo Project README](../../../../README.md)
- [cheapest-go-mobile Repository README](../../README.md)
