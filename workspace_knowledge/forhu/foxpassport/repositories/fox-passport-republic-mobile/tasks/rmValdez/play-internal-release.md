---
title: Release to Google Play internal testing (mobile#518)
status: active     # active until State is done, then archived
updated: 2026-11-27
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Release to Google Play internal testing (mobile#518)

## Status and resume point

- **State:** blocked (Play refuses internal app sharing until the app has a published release; the internal testing track needs the upload key)
- **Done so far:**
  - mobile#520 merged to `staging`; environment and one secret created; bundle 1.0.0 (10) built and refused by Play for its signing key (rmValdez, 2026-11-25).
  - Test APK and bundle (both 1.0.0, code 10, signed with our key) built and checked; neither installed on a phone (rmValdez, 2026-11-25).
  - Internal app sharing refused the test APK: "The app 'com.forhu.foxpassport' needs to be published before you can use internal app sharing." It is not a way around the upload key for this new app (rmValdez, 2026-11-26).
  - App signing page: Play App Signing is on; **Request reset** for the upload key is greyed out for rmValdez ("You need to be an admin"). Agreed route: Joel adds his keystore (SHA-1 `9E:83…`) as `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD` to the mobile `play-store` environment; rmValdez adds `ENV_PROD` (rmValdez, 2026-11-26).
  - Dedicated service account `play-upload@gen-lang-client-0116784058.iam.gserviceaccount.com` created for CI uploads (key ID `af0a7891…`); to go in `PLAY_SERVICE_ACCOUNT_JSON`, replacing the shared Mapvot key. Still needs Play Console access (Joel invites it with release permission) and the Google Play Android Developer API on in that project (rmValdez, 2026-11-27).
- **Next steps:** waiting for rmValdez's word that Joel has added his keystore secrets (2026-11-26). Already in the `play-store` environment: `ENV_PROD`, `ANDROID_KEY_PASSWORD` (check it is Joel's key's), `PLAY_SERVICE_ACCOUNT_JSON`. The release workflow only runs once `release-android.yml` is on `main`.
  1. Until Play works: send testers `foxpassport-1.0.0-10-test.apk` directly (Drive link or similar); they allow installing from unknown sources, and uninstall it before installing from Play (different signing key).
  2. Internal app sharing becomes usable after the first release on the internal testing track; then: upload `foxpassport-1.0.0-10.aab` at https://play.google.com/apps/publish/internalappsharing. Testers turn on Internal app sharing (Play Store, Settings, About, tap the version 7 times).
  3. Check App signing in Play Console for **Request upload key reset**: is it pending, or can rmValdez request it? Otherwise ask Joel (Play Console admin) for the original keystore or the reset; see [playstore-release-configuration.md](playstore-release-configuration.md). Joel doesn't need to build.
  4. Replace the pasted service-account key (Mapvot uses it too), and add the five secrets for the key Play ends up with.
  5. Deliver mobile `staging` to `main`, then run the workflow.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-mobile`: `chore/play-internal-release` (merged to `staging`, kept; clone still on it, clean).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-mobile#518`, open, board status `In progress`.
- **Blockers and open questions:** the upload key; the domain (renewed 2026-11-25, nameservers still not answering). No secrets in this file.
- **Last verified:** 2026-11-27

## Objective

Release the Android app to Play internal testing from GitHub Actions.

Not a production release (rmValdez, 2026-11-26): the build is for internal testers and talks to the staging site `dev.foxpassport.com`. FoxPassport has no production site yet.

## Affected repositories

- `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-11-25-play-internal-release/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-11-25-play-internal-release/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-11-25-play-internal-release/diagrams.md)

## Acceptance criteria

As on mobile#518.

## QA outcomes

Local `flutter build appbundle` with the signing check: passed. The workflow is **not tested**: it only runs from `main`.
