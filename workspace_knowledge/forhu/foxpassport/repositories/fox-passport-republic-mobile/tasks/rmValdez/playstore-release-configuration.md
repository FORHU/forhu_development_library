---
title: Android Play Store release configuration and packaging
status: in_progress
created: 2026-11-25
updated: 2026-11-25
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Android Play Store Release Configuration and Packaging

## Status and resume point

- **State:** in progress (PR #514 open to `staging`, CI running)
- **Done so far:**
  - Verified package name requirement on Google Play Console: updated `applicationId` and `namespace` to `com.forhu.foxpassport` (matching registered Play Console app entry).
  - Moved `MainActivity.kt` to `android/app/src/main/kotlin/com/forhu/foxpassport/MainActivity.kt` with package `com.forhu.foxpassport`.
  - Configured dynamic release signing in `build.gradle.kts` loading from `android/key.properties` with fallback to `debug` for CI / local test runs.
  - Added `android/key.properties.example` template for developers.
  - Configured production/staging environment defaults in `AppConfig.prod()` and `lib/main_prod.dart` pointing to `https://dev.foxpassport.com/api/v1` (with live OAuth, Stripe test keys, and Mapbox tokens).
  - Generated production release keystore `upload-keystore.jks` and exported public certificate `upload_certificate.pem`.
  - Built production Android App Bundle: `build/app/outputs/bundle/release/app-release.aab` (93.2 MB).
  - Committed and pushed `chore/android-playstore-release-build` (`3c908a2`), opened [PR #514](https://github.com/FORHU/fox-passport-republic-mobile/pull/514) to `staging`.
- **Next steps:**
  1. Joel (Play Console Admin) resets the upload key using `upload_certificate.pem` or provides the original keystore from 2026-11-24.
  2. Upload `app-release.aab` to Google Play Console release track.
  3. Merge PR #514 into `staging` once reviewed and CI passes.
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - Mobile: `chore/android-playstore-release-build` ([PR #514](https://github.com/FORHU/fox-passport-republic-mobile/pull/514))
- **PR mode:** `auto`
- **Blockers and open questions:**
  - Google Play upload key reset requires Admin permission on Google Play Console (Joel).
- **Last verified:** 2026-11-25

## Objective

Configure Android release build for Google Play Store compliance: correct package name (`com.forhu.foxpassport`), production endpoint wiring (`https://dev.foxpassport.com/api/v1`), signing configuration via `key.properties`, and produce signed `.aab`.
