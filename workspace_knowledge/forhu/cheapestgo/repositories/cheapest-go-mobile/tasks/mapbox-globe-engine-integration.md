---
title: Native Mapbox 3D Globe and 2D Engine Integration
status: active
updated: 2026-10-29
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Native Mapbox 3D Globe and 2D Engine Integration

Saved as `workspace_knowledge/forhu/cheapestgo/repositories/cheapest-go-mobile/tasks/mapbox-globe-engine-integration.md`.

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Added `mapbox_maps_flutter: ^2.31.0` dependency to `active_workspace/cheapest-go-mobile/pubspec.yaml` (rmValdez, 2026-10-29)
  - Configured Mapbox Maven repository in `android/build.gradle.kts` using `MAPBOX_DOWNLOADS_TOKEN` and subproject Kotlin plugin resolution (rmValdez, 2026-10-29)
  - Enabled Java desugaring (`isCoreLibraryDesugaringEnabled = true`) with `com.android.tools:desugar_jdk_libs:2.1.4` in `android/app/build.gradle.kts` to resolve Android 11 Mapbox Common runtime classes (rmValdez, 2026-10-29)
  - Initialized Mapbox GL in `lib/main.dart` with access token and re-architected `MapView` in `lib/features/map/views/map_view.dart` with Mapbox Standard dusk 3D globe and Dark 2D Mercator styles (rmValdez, 2026-10-29)
  - Built native Annotation Managers (`CircleAnnotationManager`, `PointAnnotationManager`, `PolylineAnnotationManager`) for interactive hub dots, fare callouts, and flight corridors (rmValdez, 2026-10-29)
  - Maintained headless test fallback (`_MapCanvasPainter`) to preserve 100% CI automated test compatibility (13/13 passing tests) (rmValdez, 2026-10-29)
  - Built debug APK and verified live execution on physical Realme C21Y (`0151312S28102753`) (rmValdez, 2026-10-29)
  - Clarified design scope with user: strictly porting the visual map styling and projection engine from `gate-closes-app-v2`, while keeping CheapestGo hubs, hotels, flights, and tracking features intact (rmValdez, 2026-10-29)
- **Next steps:**
  1. Adjust `MapView` body layout (replace inner `Scaffold` with `ColoredBox` / `Stack`, adjust globe camera center, zoom, and padding above `GlobeBottomNav`).
  2. Verify full-screen globe rendering and annotation tap behavior on physical Realme device.
  3. Run verification suite (`dart run tools/validate_architecture.dart`, `flutter analyze`, `flutter test`).
  4. On user approval, push `feat/map-continents-and-tier-enhancements` and open PR to `staging`.
- **Working branches:** library: `docs/cheapestgo-workspace` (pull request: https://github.com/FORHU/forhu_development_library/pull/46); `cheapest-go-mobile`: `feat/map-continents-and-tier-enhancements`; working tree clean
- **Issues:** none (direct feature iteration on mobile map engine)
- **Blockers and open questions:** None
- **Last verified:** 2026-10-29

## Objective

Replace the custom vector canvas math renderer in `cheapest-go-mobile` with the native Mapbox GL engine (`mapbox_maps_flutter: ^2.31.0`), importing the visual map styling (3D globe projection, dusk lighting preset, custom `#1D4A70` water and `#4C7656` terrain palette, and 2D Mercator switch) from `gate-closes-app-v2`, while keeping all CheapestGo destination hubs, airport hotels, direct flights, and live flight tracking functional.

## Affected repositories

- `cheapest-go-mobile`: Mapbox dependency, Android Gradle desugaring, `MapView` implementation with native annotation managers.

## Requirements

- **In scope:**
  - Mapbox GL 3D Globe with Standard style and dusk lighting.
  - Mapbox GL 2D Lite mode with Mercator projection.
  - Native annotations for CheapestGo hubs (MNL, CRK, DPS, SIN, HND, DXB, LHR, JFK), fare badges, and flight corridors.
  - Retain headless canvas painter fallback in test environment to preserve CI test suite.
  - Maintain compatibility with Android 11 physical devices.
- **Out of scope:**
  - Copying gate-closes business logic or offer models (CheapestGo retains its own inventory and models).

## Acceptance criteria

- [x] Mapbox GL compiles and runs on physical Android 11 device without desugaring crashes.
- [ ] 3D Globe renders across full viewport and centers above bottom navigation bar.
- [ ] Hub selection pins and `AirportHubSheet` interact seamlessly.
- [x] Architecture boundary validation passes (0 violations).
- [x] Automated test suite passes (13/13 passing tests).

## Testing requirements

- `dart run tools/validate_architecture.dart`
- `flutter analyze`
- `flutter test`
- `flutter build apk --debug` & physical device verification

## QA outcomes

- `dart run tools/validate_architecture.dart`: passed (0 violations) (rmValdez, 2026-10-29)
- `flutter analyze`: passed (0 issues found) (rmValdez, 2026-10-29)
- `flutter test`: passed (13/13 passing tests) (rmValdez, 2026-10-29)
- `flutter build apk --debug`: passed (assembled in 29.6s, installed and launched on Realme C21Y) (rmValdez, 2026-10-29)
