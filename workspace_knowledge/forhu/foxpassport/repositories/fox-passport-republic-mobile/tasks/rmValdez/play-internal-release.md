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

- **State:** in progress (original upload key recovered from Clyde and in the `play-store` environment; PR mobile#545 CI passed, waiting for review; Clyde to confirm SHA-1 and alias; service account to reconcile)
- **Done so far:**
  - mobile#520 merged to `staging`; environment and one secret created; bundle 1.0.0 (10) built and refused by Play for its signing key (rmValdez, 2026-11-25).
  - Test APK and bundle (both 1.0.0, code 10, signed with our key) built and checked; neither installed on a phone (rmValdez, 2026-11-25).
  - Internal app sharing refused the test APK: "The app 'com.forhu.foxpassport' needs to be published before you can use internal app sharing." It is not a way around the upload key for this new app (rmValdez, 2026-11-26).
  - App signing page: Play App Signing is on; **Request reset** for the upload key is greyed out for rmValdez ("You need to be an admin"). Agreed route: Joel adds his keystore (SHA-1 `9E:83…`) as `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD` to the mobile `play-store` environment; rmValdez adds `ENV_PROD` (rmValdez, 2026-11-26).
  - Dedicated service account `play-upload@gen-lang-client-0116784058.iam.gserviceaccount.com` created for CI uploads (key ID `af0a7891…`); to go in `PLAY_SERVICE_ACCOUNT_JSON`, replacing the shared Mapvot key. Still needs Play Console access (Joel invites it with release permission) and the Google Play Android Developer API on in that project (rmValdez, 2026-11-27).
  - Decided to use **our** upload key (SHA-1 `5C:95:07:5B…`), not Joel's. `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD` set in the `play-store` environment from `android/app/upload-keystore.jks` and `android/key.properties` (rmValdez's machine) (rmValdez, 2026-11-27). Superseded the same day, see below.
  - Audit of `release-android.yml` (on `staging` only, not `main`): manual run from `main`, `play-store` approval (reviewer rmValdez, `main`-only branch rule), internal track, draft; it cannot publish to production by accident (rmValdez, 2026-11-27).
  - Local keystore audit (keytool, no passwords printed): `android/app/upload-keystore.jks` (alias `upload`, created 2026-11-25) and both `upload_certificate.pem` copies are `5C:95:07:5B:CC:11:C1:58:7D:BF:B2:CD:09:A8:7D:28:1F:3F:22:71`; debug key `A2:B5:DE:65…`. **No keystore on rmValdez's machine has the registered `9E:83:E0:B4…`** (rmValdez, 2026-11-27).
  - **Original upload key belongs to Clyde**, who created it on his machine and set `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD` and `ANDROID_KEY_PASSWORD` in `play-store` (04:09–04:10 UTC), replacing ours. `ANDROID_KEY_ALIAS` is no longer a secret there. **Clyde's key stays the signing key**; our `5C:95…` key is a fallback only, for an upload key reset if Clyde's check fails (rmValdez, 2026-11-27).
  - Workflow rewritten after FORHU/cheapest-go-mobile's `deploy-prod.yml`: alias from variable `ANDROID_KEY_ALIAS` (default `upload`), store password as key-password fallback, push to `main` releases to internal (Run workflow picks a track), every run waits for `play-store` approval, empty secrets refused, analyze + feature isolation + tests first, version code 1000 + run, `app-release-<n>` artifact kept 90 days before the upload, draft status (`vars.PLAY_RELEASE_STATUS`), `v<version>` record tag. [PR mobile#545](https://github.com/FORHU/fox-passport-republic-mobile/pull/545) to `staging` (Refs #518); CI `build_and_test` passed (rmValdez, 2026-11-27).
- **Next steps:**
  1. **Clyde** runs `keytool -list -v` on his keystore and confirms: SHA-1 starts `9E:83:E0:B4`, and the alias. PR #545 assumes `upload`; if his differs, set the `ANDROID_KEY_ALIAS` **variable** in `play-store` (not a secret).
  2. **Reconcile the service account:** `PLAY_SERVICE_ACCOUNT_JSON` still holds the old 25 Nov key (shared with Mapvot). Pick one account (that one, or `play-upload@gen-lang-client-0116784058.iam.gserviceaccount.com` with its key set in the secret), invite **that** account in Play Console for `com.forhu.foxpassport` with internal testing / testing-track release permission only, and turn on the Google Play Android Developer API in its Google Cloud project.
  3. Review and merge PR #545 into `staging` (CI passed; review pending; never auto-merged).
  4. Deliver mobile `staging` to `main` through a PR. **Merging into `main` starts the release automatically**; it waits for `play-store` approval.
  5. Approve the run; check the internal testing **draft** in Play Console and the kept `app-release-<n>` artifact; roll out the draft and add testers.
  6. After the first rollout: set `PLAY_RELEASE_STATUS=completed`; internal app sharing then works too.
  - Until then: testers can install `foxpassport-1.0.0-10-test.apk` directly (signed with our key: uninstall before installing from Play).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-mobile`: `chore/release-android-like-cheapest-go` (`43bb673`, pushed, clean, PR #545); `chore/play-internal-release` (merged, kept).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-mobile#518`, open, board status `In progress`.
- **Blockers and open questions:** Clyde's SHA-1 and alias not yet confirmed; which service account, and its Play Console access. Do not replace Clyde's signing secrets. No secrets in this file.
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
