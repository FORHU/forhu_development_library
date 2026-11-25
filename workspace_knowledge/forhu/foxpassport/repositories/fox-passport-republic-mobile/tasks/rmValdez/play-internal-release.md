---
title: Release to Google Play internal testing (mobile#518)
status: active     # active until State is done, then archived
updated: 2026-11-25
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Release to Google Play internal testing (mobile#518)

## Status and resume point

- **State:** in progress (test through internal app sharing next; the internal testing track is blocked on the upload key)
- **Done so far:**
  - mobile#520 merged to `staging`; environment and one secret created; bundle 1.0.0 (10) built and refused by Play for its signing key (rmValdez, 2026-11-25).
  - Test APK and bundle (both 1.0.0, code 10, signed with our key) built and checked; neither installed on a phone (rmValdez, 2026-11-25).
- **Next steps:**
  1. **rmValdez, when back:** upload `foxpassport-1.0.0-10.aab` at https://play.google.com/apps/publish/internalappsharing and copy the link. Files: `Documents\foxpassport-release\` on rmValdez's machine. No upload key needed ([Google](https://support.google.com/googleplay/android-developer/answer/9844679): signed with any key, version codes reusable). Needs the "Release apps to testing tracks" permission, or an admin adds the uploader (Test and release, Setup, Internal app sharing).
  2. Testers: Play Store, Menu, Settings, About, tap the version 7 times, turn on Internal app sharing, open the link. 100 people per link, 60 days. They need access to the store listing; if the link says not available, send `foxpassport-1.0.0-10-test.apk` instead. They uninstall it before the real Play release.
  3. Check App signing in Play Console for **Request upload key reset**: is it pending, or can rmValdez request it? Otherwise ask Joel (Play Console admin) for the original keystore or the reset; see [playstore-release-configuration.md](playstore-release-configuration.md). Joel doesn't need to build.
  4. Replace the pasted service-account key (Mapvot uses it too), and add the five secrets for the key Play ends up with.
  5. Deliver mobile `staging` to `main`, then run the workflow.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-mobile`: `chore/play-internal-release` (merged to `staging`, kept; clone still on it, clean).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-mobile#518`, open, board status `In progress`.
- **Blockers and open questions:** the upload key; the domain (renewed 2026-11-25, nameservers still not answering). No secrets in this file.
- **Last verified:** 2026-11-25

## Objective

Release the Android app to Play internal testing from GitHub Actions.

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
