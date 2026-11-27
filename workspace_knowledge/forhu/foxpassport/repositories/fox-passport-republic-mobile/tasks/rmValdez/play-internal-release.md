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

- **State:** in progress, **blocked on Play Console**: the upload key Play registered for `com.forhu.foxpassport` (SHA-1 `9E:83:E0:B4…`) can't be found, so FoxPassport moves to a new Play app, `com.forhu.foxpassport.app`, with our key (`5C:95…`). rmValdez can't create apps in the Forhu Play account ("You don't have permission to create new apps").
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
  - **Decision: new Play app `com.forhu.foxpassport.app`** (rmValdez, 2026-11-27). `play-store` secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_PASSWORD` set from our key (07:53 UTC), replacing Clyde's. [PR mobile#554](https://github.com/FORHU/fox-passport-republic-mobile/pull/554) (`b94f4e4`) changes `applicationId` and the workflow's package (namespace unchanged); CI `build_and_test` passed. First bundle 1.0.0 (1), signed `5C:95…`, package checked: `C:\Users\devrm\Desktop\foxpassport-play\foxpassport-1.0.0-1.aab` (rmValdez's machine) (rmValdez, 2026-11-27).
- **Next steps:**
  1. **Joel** (account owner) either gives rmValdez "Create, edit, and delete draft apps", or creates the app himself. Or, if Joel still has the `9E:83…` keystore, use it, keep `com.forhu.foxpassport`, and close PR #554 (restore the secrets from his file).
  2. Create app **FoxPassport** in Play Console; Internal testing, Create new release, upload `foxpassport-1.0.0-1.aab` by hand, save.
  3. Give `play-upload@gen-lang-client-0116784058…` "Release to testing tracks" on the new app.
  4. Merge PR #554 into `staging`; open the `staging` to `main` delivery PR; merge; approve the run; check the internal draft and the `app-release-<n>` artifact; roll out.
  5. Google sign-in: set the Android client to `com.forhu.foxpassport.app` with the new app's App signing key SHA-1; add a client for the debug key if missing.
  6. App content: Advertising ID declaration, "No" (no ads or analytics SDKs, no `AD_ID` permission).
  7. Back up `upload-keystore.jks` and `key.properties` outside the repository; delete the unused `foxpassport-republic@` service account and its key file in Downloads.
  8. After the first rollout: set `PLAY_RELEASE_STATUS=completed`.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-mobile`: `chore/play-app-package` (`b94f4e4`, pushed, clean, PR #554 open); `chore/release-android-like-cheapest-go` (merged, kept).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-mobile#518`, open, board status `In progress`.
- **Blockers and open questions:** Play Console app creation needs Joel. Who made the 24 Nov upload, and whether that keystore still exists. No secrets in this file.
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
