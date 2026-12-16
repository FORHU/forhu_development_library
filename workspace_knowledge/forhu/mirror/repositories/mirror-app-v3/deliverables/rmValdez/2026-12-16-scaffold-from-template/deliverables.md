---
title: Scaffold mirror-app-v3 from flutter_template_v1 Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-12-16
created_by: rmValdez
updated_by: []
---

# Scaffold mirror-app-v3 from flutter_template_v1 Deliverables & Implementation Plan

## 1. Deliverables Breakdown

1. The template's files are in `mirror-app-v3`, renamed to `mirror_app`, with the sample features removed.
2. Android, iOS, and web build targets with the correct app IDs and camera permissions.
3. CI that runs on `staging`/`main` and also builds web.
4. Env example files pointing at `mirror-api-v2`.

## 2. Step-by-Step Implementation Process

Phases follow the library template; this task has no API work.

- **Phase 1: Contracts & Data Schema.** N/A (no schema). Define the env keys `API_BASE_URL` and `SOCKET_URL`.
- **Phase 2: Core Server Logic & API Endpoints.** N/A.
- **Phase 3: Client.**
  1. Export the template from its `main` branch (`git archive`, no history) into the v3 clone. Keep v3's `LICENSE`; merge the two `.gitignore` files; replace the README with a v3 one.
  2. Rename the package: `pubspec.yaml` `name: mirror_app`, all `package:flutter_template/` imports, the CI grep, the `.iml` names, and the web `manifest.json` and `index.html` titles.
  3. Set the Android `applicationId`/namespace and move `MainActivity.kt`; set the iOS bundle ID and the display name.
  4. Delete the `home`, `quiz`, and `worldMap` features and their tests, and decide whether to keep `profile`; fix the routes with a placeholder home.
  5. Add `camera`/`image_picker` (check their compatibility with Flutter 3.44.2 first), the Android `CAMERA` permission, and the iOS `NSCameraUsageDescription`.
  6. Remove machine-specific `.idea/workspace.xml`.
- **Phase 4: Automated Verification & Quality Gates.** Run `flutter pub get`, `flutter gen-l10n`, `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, `flutter test`, `flutter build web --release`, and `flutter build apk --debug`. Run on Chrome with a mobile viewport. Check that `grep -r flutter_template` finds nothing. Run `/code-reviewer`.
- **Phase 5: Staging Review & Delivery Gate.** PR mode is `auto`: when the task is verified done, `/checkpoint` opens the PR to `staging` with `Closes #1`. CI must pass (`gh pr checks`).

## 3. Acceptance Criteria

- [ ] `flutter analyze`, the format check, and `flutter test` pass
- [ ] `flutter build web` and `flutter build apk` succeed
- [ ] The app launches in Chrome (mobile viewport) and on Android
- [ ] No `flutter_template` references remain
- [ ] CI runs on the PR to `staging` and passes
