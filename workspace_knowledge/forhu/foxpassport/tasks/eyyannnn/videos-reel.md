---
title: Videos, 30 seconds, vertical 720p, and a TikTok-style page
status: done
created: 2026-11-04
updated: 2026-11-27
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Videos, 30 seconds, vertical 720p, and a TikTok-style page

Saved in the owner's own folder: `workspace_knowledge/forhu/foxpassport/tasks/eyyannnn/videos-reel.md`.

Goal: every uploaded video is limited to 30 seconds and shrunk on the server to a small vertical file (about 3MB, 720x1280), and the app plays videos in a full-screen swipeable page, to keep storage and streaming cost low.

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in progress. Delivered to `staging` (API #233 and mobile #322 merged); still to check on a phone.
- **Repositories:** `fox-passport-republic-api` (server), `fox-passport-republic-mobile` (page).
- **Issues and pull requests:**
  - API [#232](https://github.com/FORHU/fox-passport-republic-api/issues/232) Videos: limit to 30 seconds and compress to vertical 720p: pull request [#233](https://github.com/FORHU/fox-passport-republic-api/pull/233) (open, clean, `Closes #232`).
  - mobile [#320](https://github.com/FORHU/fox-passport-republic-mobile/issues/320) Videos: a full-screen vertical video feed in Republic: pull request [#322](https://github.com/FORHU/fox-passport-republic-mobile/pull/322) (open, CI passed, `Closes #320`).
  - Both issues are closed (merged to staging, 2026-11-05) and set to Dev - Done on the board.
- **Done so far (eyyannnn, 2026-11-04):**
  - API: every video through `POST /files/upload-direct` is checked and re-encoded with ffmpeg. Over 30 seconds or unreadable is refused with a message. Output is 9:16, 720x1280, H.264 main, AAC 64k; landscape sits on a blurred copy; 60fps comes down to 30. About 3MB per 30 seconds (800 kbit/s ceiling, redone at 600 and 450 if over 4MB); a synthetic 43MB clip became 3.2MB in about 21 seconds. Index at the front (faststart), a keyframe every 2 seconds, a JPEG poster beside the video, a one-year immutable Cache-Control on both. At most 2 encodes at once, 2 minute timeout, ffmpeg added to both Dockerfiles. The answer adds `posterUrl`, `durationSec`, `sizeBytes`, `width`, `height`. Decision record: `docs/adr/0007-videos-are-re-encoded-on-upload.md` in the API.
  - Mobile: a Videos page, one video per screen, plays the one on screen (muted, looping, sound button, tap to pause, progress line, poster first), prepares the next and the last, like, comments, share and the post menu on the right. Not a sixth bottom tab (the bar already has five); three ways in from the Republic: a Videos shelf under the composer, tapping a video inside a post, and a header button. Adds the `video_player` package.
  - Mobile, 2026-11-05 (merged in #322): Videos became **Reels**, a second view of the Republic tab with a `Posts | Reels` pill (tap or swipe). A lone video in the feed plays by itself, one at a time (muted, a sound button, a tap opens it in Reels). The four section tabs became a filter button with a chip. A lime **+** posts a reel. The pill and the buttons stay fixed at the top and clear of each other down to 320 wide.
  - Tests: API `video.optimize.spec.ts` runs real ffmpeg on generated clips; mobile `videos_page_test.dart` and `videos_entry_test.dart` use a fake player. Writing them found the page never rebuilt after its players were ready; fixed.
- **Next steps:**
  1. Done: API #233 and mobile #322 are merged into `staging`.
  2. Try a real upload from the app on a phone, and watch it play (and autoplay in the feed) on a slow connection. Sample reels for the feed: `pnpm seed:reels` (see the seed-reels task).
  3. Not built: a lower rendition or HLS ladder (needs the apps to choose by network speed), a queue so encoding is off the request, and the apps trimming to 30 seconds before they upload (the 100MB upload limit is unchanged).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; API `feat/video-compression` and mobile `feat/videos-reel` are merged (both clones have moved on to other task branches).
- **Blockers and open questions:** none blocking; whether to apply the 30 second limit to chat attachments too (today every video through the upload path is limited, which includes them).
- **Last verified:** 2026-11-05 (mobile: 1279 tests, format and analyze clean at the last push of #322; API on 2026-11-04: tsc, eslint, architecture check, file, s3 and video specs pass; mobile: 1263 tests, format, analyze and the feature isolation check pass; not seen on a phone, not run against S3).
