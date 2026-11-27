---
title: Android Play Store release configuration and packaging
status: in_progress
created: 2026-11-25
updated: 2026-11-27
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Android Play Store Release Configuration and Packaging

## Status and resume point

- **State:** in progress (the `9E:83…` upload key was not found: Clyde has only Airanggo's key, and none is on rmValdez's machine. Decision 2026-11-27: publish as a new Play app `com.forhu.foxpassport.app` with our `5C:95…` key, PR mobile#554. Release continues in [play-internal-release.md](play-internal-release.md))
- **Done so far:**
  - Verified package name requirement on Google Play Console: updated `applicationId` and `namespace` to `com.forhu.foxpassport` (matching registered Play Console app entry).
  - Moved `MainActivity.kt` to `android/app/src/main/kotlin/com/forhu/foxpassport/MainActivity.kt` with package `com.forhu.foxpassport`.
  - Configured dynamic release signing in `build.gradle.kts` loading from `android/key.properties` with fallback to `debug` for CI / local test runs.
  - Added `android/key.properties.example` template for developers.
  - Configured the release build environment (named `prod` in code; it is a test build against the staging site) in `AppConfig.prod()` and `lib/main_prod.dart` pointing to `https://dev.foxpassport.com/api/v1` (with live OAuth, Stripe test keys, and Mapbox tokens).
  - Generated release (upload) keystore `upload-keystore.jks` and exported public certificate `upload_certificate.pem`.
  - Built release Android App Bundle (test build): `build/app/outputs/bundle/release/app-release.aab` (93.2 MB).
  - Committed and pushed `chore/android-playstore-release-build` (`3c908a2`), opened [PR #514](https://github.com/FORHU/fox-passport-republic-mobile/pull/514) to `staging`.
  - mobile#514 merged to `staging` and `main`. Bundle 1.0.0 (10) uploaded by hand and refused: Play expects SHA1 `9E:83:E0:B4…` (Joel, 2026-11-24), ours is `5C:95:07:5B…` (rmValdez, 2026-11-25).
  - Automated release: [play-internal-release.md](play-internal-release.md) (mobile#518).
- **Next steps:**
  1. Joel creates the new Play app (or grants rmValdez app creation), then the first bundle is uploaded by hand; see [play-internal-release.md](play-internal-release.md).
  2. If Joel still holds the `9E:83…` keystore instead, use it and keep `com.forhu.foxpassport`.
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - Mobile: `chore/android-playstore-release-build` (merged, kept); `chore/play-app-package` (PR #554, open)
- **PR mode:** `auto`
- **Blockers and open questions:**
  - Play Console app creation (or an upload key reset) needs Joel, the account owner. Who made the 2026-11-24 upload is unconfirmed.
- **Last verified:** 2026-11-27

## Objective

Configure the Android release build for Google Play Store compliance: correct package name (`com.forhu.foxpassport`), staging site endpoint wiring (`https://dev.foxpassport.com/api/v1`), signing configuration via `key.properties`, and a signed `.aab`. This is a test release for internal testers, not production.
