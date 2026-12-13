---
title: Release to Google Play internal testing (mobile#518)
status: active     # active until State is done, then archived
updated: 2026-12-13
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Release to Google Play internal testing (mobile#518)

## Status and resume point

- **Update (2026-12-13, Claude Code):** release PR mobile#651 (`staging` to `main`) is merged, and the Release Android run [49031177452](https://github.com/FORHU/fox-passport-republic-mobile/actions/runs/49031177452) finished with success (2026-12-12 22:15 UTC), so the upload to Play internal testing ran. **Next:** confirm in Play Console that the new build is in Internal testing and roll it out; then mark this task done and close mobile#518.
- **State:** in progress. **First automated upload accepted by Play** (2026-11-27 09:24 UTC): `com.forhu.foxpassport` 1.0.0 (1003) is a **draft** in Internal testing, waiting to be rolled out in Play Console. The new-app plan (PR mobile#554) is no longer needed.
- **Done so far:**
  - mobile#520 merged to `staging`; environment and one secret created; bundle 1.0.0 (10) built and refused by Play for its signing key (rmValdez, 2026-11-25).
  - Test APK and bundle (both 1.0.0, code 10, signed with our key) built and checked; neither installed on a phone (rmValdez, 2026-11-25).
  - Internal app sharing refused the test APK: the app must be published first (rmValdez, 2026-11-26).
  - App signing page: Play App Signing on; **Request reset** for the upload key greyed out for rmValdez ("You need to be an admin") (rmValdez, 2026-11-26).
  - Audit of `release-android.yml`; local keystore audit: `android/app/upload-keystore.jks` (alias `upload`, created 2026-11-25) is `5C:95:07:5B:CC:11:C1:58:7D:BF:B2:CD:09:A8:7D:28:1F:3F:22:71`; debug key `A2:B5:DE:65…` (rmValdez, 2026-11-27).
  - Workflow rewritten after FORHU/cheapest-go-mobile's `deploy-prod.yml` (push to `main` releases to internal, `play-store` approval, empty-secret preflight, artifact kept, draft status, record tag): [PR mobile#545](https://github.com/FORHU/fox-passport-republic-mobile/pull/545), merged to `staging` by rmValdez (rmValdez, 2026-11-27).
  - **Service account:** `PLAY_SERVICE_ACCOUNT_JSON` holds `play-upload@gen-lang-client-0116784058.iam.gserviceaccount.com` (key ID `af0a7891…`), set 07:16 UTC. It is invited in Play Console with 13 permissions on foxpassport. A second account, `foxpassport-republic@fox-passport-republic.iam.gserviceaccount.com`, was created in Google Cloud project `fox-passport-republic` and is **not used** (to delete, with its downloaded key file) (rmValdez, 2026-11-27).
  - **Google sign-in Android client** (Google Cloud): package corrected from `com.foxpassport.app` to `com.forhu.foxpassport`; SHA-1 set to the app signing key `34:20:1F:09:C8:2F:97:5C:47:2C:13:4F:98:A2:B6:9C:CA:B8:6A:F9` (was an unknown `90:6C:36:9E…`) (rmValdez, 2026-11-27).
  - Delivery mobile#552 `staging` to `main` merged 07:19 UTC; release run [45957700374](https://github.com/FORHU/fox-passport-republic-mobile/actions/runs/45957700374) stopped at Preflight: `ANDROID_KEYSTORE_BASE64` empty. Nothing built or uploaded (rmValdez, 2026-11-27).
  - **Key search:** Clyde holds only Airanggo's keystore, not FoxPassport's; the earlier note that the original key was Clyde's was wrong. Joel says rmValdez generated it, but our only key dates from 2026-11-25 10:38, after Play's first upload (2026-11-24 04:47 UTC). A full scan of rmValdez's drives found no `9E:83…` key and no bundle from 23–24 Nov; GitHub had no build then; the repo only got `com.forhu.foxpassport` on 2026-11-25 05:37. Who made the first upload is **unconfirmed** (rmValdez, 2026-11-27).
  - How Clyde did Airanggo (`com.forhu.airanggo`, 2026-11-25): own key in GitHub first, six failed runs, first success run #7 (manual) at 08:08 UTC, 16 successful runs since. His key was used for the app's first upload (rmValdez, 2026-11-27).
  - Decision (superseded the same day, see below): new Play app `com.forhu.foxpassport.app` (rmValdez, 2026-11-27). `play-store` secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_PASSWORD` set from our key (07:53 UTC), replacing Clyde's. [PR mobile#554](https://github.com/FORHU/fox-passport-republic-mobile/pull/554) (`b94f4e4`) changes `applicationId` and the workflow's package (namespace unchanged); CI `build_and_test` passed. First bundle 1.0.0 (1), signed `5C:95…`, package checked: `C:\Users\devrm\Desktop\foxpassport-play\foxpassport-1.0.0-1.aab` (rmValdez's machine) (rmValdez, 2026-11-27).
  - **Joel (`mamoyko`) took over the key:** ran the release by hand from `main` (run #2, 08:09 UTC, failed at the build on Maven Central's rate limit, 429); merged [PR mobile#556](https://github.com/FORHU/fox-passport-republic-mobile/pull/556) to `staging` (Gradle cache in the release workflow, not yet on `main`); replaced the three keystore secrets at 09:06 UTC with his key; run [#3 45966974473](https://github.com/FORHU/fox-passport-republic-mobile/actions/runs/45966974473) passed every step: Play accepted version code 1003 on the internal track as a draft, artifact `app-release-3` kept, tag `v1.0.0` pushed. So Joel's key is the registered `9E:83…` (not confirmed with `keytool` yet) (rmValdez, 2026-11-27).
  - Joel's stale run #2 (`45963568978`, version code 1002) cancelled and PR mobile#554 closed with a note, branch kept (rmValdez, 2026-12-01).
  - **Rolled out:** internal testing release 1.0.0 (1003) reviewed ("Ready to release", no errors; 23 MB, API 24+, target SDK 36) and published in Play Console by rmValdez; `play-store` variable `PLAY_RELEASE_STATUS=completed` set, so later releases from `main` go straight to testers (rmValdez, 2026-12-01).
- **Next steps:**
  1. Send testers the opt-in link (Internal testing, Testers tab). Install from Play on a phone and check Google sign-in (Android client: `com.forhu.foxpassport`, app signing SHA-1 `34:20:1F…`); add a debug-key client if `flutter run` sign-in fails.
  2. Ask Joel to confirm his key's SHA-1 and keep a backup of it; delete the unused `foxpassport-republic@` service account, its key file in Downloads, and `C:\Users\devrm\Desktop\foxpassport-play\`.
  3. Check in Play Console (Internal testing) that the 2026-12-01 release is live for testers. Release run [46567104377](https://github.com/FORHU/fox-passport-republic-mobile/actions/runs/46567104377) approved by rmValdez; attempt 1 failed at the Gradle build on Maven Central `429` (nothing uploaded); attempt 2 succeeded 04:39 UTC: 1 artifact uploaded to `internal`, status `completed` (straight to testers). Delivery [PR mobile#558](https://github.com/FORHU/fox-passport-republic-mobile/pull/558) (16 PRs, with mobile#556) merged to `main` by rmValdez 2026-12-01 03:14 UTC; api#538 and app#450 merged at the same time, both dev deploys succeeded. Was: deliver mobile#556 (Gradle cache) to `main` with the next release.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-mobile`: `chore/play-app-package` (`b94f4e4`, pushed, clean, PR #554 closed unmerged, kept); `chore/release-android-like-cheapest-go` (merged, kept).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-mobile#518`, open, board status `In progress`.
- **Blockers and open questions:** none blocking. Joel's key SHA-1 not confirmed with `keytool` (Play's acceptance shows it matches). No secrets in this file.
- **Last verified:** 2026-12-01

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
