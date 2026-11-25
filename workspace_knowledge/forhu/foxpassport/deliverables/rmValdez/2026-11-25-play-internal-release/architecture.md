---
title: Architecture - Release to Google Play internal testing (mobile#518)
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: []
---

# Architecture: Release to Google Play internal testing (mobile#518)

- `release-android.yml`: manual, `main` only, approved in the `play-store` environment (reviewer rmValdez, branch `main`). Builds the signed bundle and uploads a **draft** to internal testing. Actions pinned to commits. Version codes start at 101.
- `REQUIRE_RELEASE_SIGNING=true` makes a build without its key fail instead of using the debug key.
- Based on the FORHU "Play Release Kit" guide, but the app uses `.env.prod`, not `env.json`.

## Signing key mismatch (blocks the first upload)

Play expects upload certificate SHA1 `9E:83:E0:B4:35:D2:2F:64:A4:89:A6:21:34:F0:03:AE:79:D8:2D:DA` (Joel Ralph Balignasay, Forhu, 2026-11-24). Our keystore is `5C:95:07:5B:CC:11:C1:58:7D:BF:B2:CD:09:A8:7D:28:1F:3F:22:71` (Fox Passport, 2026-11-25). Options: get Joel's keystore privately; Joel builds and uploads; or Joel, the Play Console admin, resets the key with `upload_certificate.pem` (already asked, per [playstore-release-configuration.md](../../../repositories/fox-passport-republic-mobile/tasks/rmValdez/playstore-release-configuration.md)).

**Testing doesn't need the key:** Play internal app sharing accepts a bundle signed with any key, and the test APK installs directly.

## Security

- The service-account key (`play-upload`, shared with Mapvot) was pasted in a chat on 2026-11-25. It must be replaced, and Mapvot updated. Only its secret is in GitHub; nothing is in the repository.
- The Play build uses `https://dev.foxpassport.com`, on the expired domain.
