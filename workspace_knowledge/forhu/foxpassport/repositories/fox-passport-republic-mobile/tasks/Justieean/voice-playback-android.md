---
title: Chat voice notes do not play on Android (local dev)
status: done
created: 2026-12-23
updated: 2026-12-23
created_by: Justieean
updated_by: []
owner: Justieean
---

# Chat voice notes do not play on Android (local dev)

## Status and resume point

- **State:** done. mobile#779 merged to `staging` by rmValdez on 2026-12-23. Fix works on the Pixel: a chat voice note that only spun before now plays with sound (Paul, 2026-12-23; API from the api preview worktree, app from this branch, `adb reverse` 6002 and 9000). A "no sound" moment was the phone routing media to Bluetooth earbuds, not the app. Not yet checked: the other person's notes, voice card, request hello, feed voice comment, and the 15 s toast.
- **Done so far:** (Justieean, 2026-12-23)
  - Branch `fix/voice-playback-android` from `origin/staging` `e012fae9`, worktree `fox-passport-republic-mobile.worktrees/voice-playback`, lock `fox-passport-republic-mobile#voice-playback` (claude).
  - `android/app/src/debug/AndroidManifest.xml`: `usesCleartextTraffic="true"` (debug builds only).
  - `VoicePill` (`lib/shared/voice/widgets/voice_pill.dart`) and `VoiceBubble` (`lib/features/messages/presentation/widgets/voice_bubble.dart`): network URLs go through `resolveAssetUrl`; `initialize()` times out after 15 s, which shows the existing `voicePlayFailed` toast.
  - Library mobile README: local dev also needs `adb reverse tcp:9000 tcp:9000`.
  - Checks: `dart format` clean, `flutter analyze` clean, targeted tests (`test/shared/voice`, `test/features/messages`, `comments_test.dart`) 148 passed. Full `flutter test` 2897 passed.
- **Next steps:**
  1. Connect the Pixel, `adb reverse tcp:6002 tcp:6002` and `adb reverse tcp:9000 tcp:9000`. On a build without the fix, tap play and run `adb logcat | grep -i -E "cleartext|ExoPlayer|video_player"`, expecting `Cleartext HTTP traffic to localhost not permitted`. Then run this branch and check: chat notes both ways, the sender replaying their own note, the private voice card and request hello, and a feed voice comment. With `adb reverse --remove tcp:9000`, the toast should show within about 15 s.
  2. Done: committed `ef859fe0`, opened mobile#779, merged to `staging` (2026-12-23). Lock released. The unchecked paths above remain for QA.
- **PR mode:** `auto`, but PRs only on Paul's explicit request.
- **Issues:** none. PR: https://github.com/FORHU/fox-passport-republic-mobile/pull/779
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-23 (local checks only).

## Objective

Make a sent voice note play back in chat on an Android phone against the local API.

## Cause

Locally the API stores a voice note as `http://localhost:9000/fox-passport-dev/users/<id>/uploads/<uuid>.m4a` (local MinIO, `getGetObjectPresignedUrl` in api `src/utils/s3.ts`). Three things stopped it from playing:

- The player (`video_player`, ExoPlayer) uses Android networking, which refuses plain http from Android 9 on unless the manifest allows it. API calls are not affected because Dio uses Dart's own HTTP stack.
- The phone reached only port 6002, so `localhost:9000` pointed at the phone itself.
- Voice widgets skipped `resolveAssetUrl`, unlike images and videos.

The init call had no timeout, so the failure showed as an endless spinner.

The 1-hour presigned link is not an issue in deployed environments: they set `S3_CDN_URL`, so the stored URL is stable (api README, `deploy-dev.yml`).

## Affected repositories

- `fox-passport-republic-mobile`
