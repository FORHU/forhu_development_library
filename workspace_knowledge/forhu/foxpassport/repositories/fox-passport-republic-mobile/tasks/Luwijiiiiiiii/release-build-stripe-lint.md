---
title: Fix release APK build failing on Stripe lint
status: in progress
created: 2026-11-10
updated: 2026-11-11
created_by: Luwijiiiiiiii
updated_by: [Luwijiiiiiiii]
owner: Luwijiiiiiiii
---

# Fix release APK build failing on Stripe lint

## Status and resume point

- **State:** in progress
- **Next step:** install `build/app/outputs/flutter-apk/app-release.apk` on a device and check that it launches; then mark the task done (the PR is already merged).
- **Done so far:** release build fixed and verified locally (commit `159d373`); PR #372 opened to `staging`; CI `build_and_test` passed (Luwijiiiiiiii, 2026-11-10). PR #372 merged to `staging` by rmValdez on 2026-11-10; local branch fast-forwarded to `f8222d8` (Luwijiiiiiiii, 2026-11-11).
- **Branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (PR https://github.com/FORHU/forhu_development_library/pull/128, merged to `staging`); `fox-passport-republic-mobile`: `fix/release-build-stripe-lint` (from `origin/staging`), working tree clean, 1 commit ahead of origin (the staging merge commit `f8222d8`)
- **PR:** https://github.com/FORHU/fox-passport-republic-mobile/pull/372 (to `staging`): Merged 2026-11-10 by rmValdez. CI `build_and_test`: passed (4m59s).
- **Blockers:** none; on-device check pending.
- **Last verified:** 2026-11-11
- **Issues:** fox-passport-republic-mobile#371 — https://github.com/FORHU/fox-passport-republic-mobile/issues/371 (board #29: Dev - Done; closed (merged to staging) 2026-11-11). Related: #365 (FP-4c Provider build).

## Objective

`flutter build apk` (release) fails at `:stripe_android:lintVitalAnalyzeRelease` because Gradle
cannot resolve `com.google.android.gms:play-services-tapandpay:18.8.0`, required by
`com.stripe:stripe-android-issuing-push-provisioning:1.3.0` (from `flutter_stripe` ^14.2.0).
Google doesn't publish that artifact publicly, so only the release lint check fails; debug
builds succeed (verified 2026-11-10).

## Affected repositories

- `fox-passport-republic-mobile`

## Change

- `android/app/build.gradle.kts`: `lint { checkReleaseBuilds = false }` inside `android { }`.

## Checks

| Check | Result |
|---|---|
| `flutter build apk --debug` (before change) | pass |
| `flutter build apk` (release, before change) | fail (tapandpay not found) |
| `flutter build apk` (release, after change) | pass (app-release.apk, 98.7 MB, 2026-11-10) |
| `flutter analyze` | pass (no issues) |
| `flutter test` | pass (1608) |
| Release APK installs and launches on device | Pending |
| CI release build | skipped (CI has no Android build step) |
