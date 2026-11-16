---
title: Republic media seeder (photo and video mixes) and video checks
status: active     # active until State is done, then archived
updated: 2026-11-16
created_by: As3l
updated_by: [As3l]
owner: As3l
---

# Republic media seeder (photo and video mixes) and video checks

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Added `prisma/seeder/republic-media.seeder.ts` and the `pnpm seed:republic-media` script; seeded 8 posts locally and checked each layout in the app's `/republic` feed with Playwright. (As3l, 2026-11-11)
  - Installed ffmpeg on this machine (winget `Gyan.FFmpeg`). (As3l, 2026-11-11)
  - Checked a video upload from the local web app: the API answers 503 `VIDEO_STORAGE_NOT_CONFIGURED`. (As3l, 2026-11-11)
  - Investigated videos not playing on dev: every video and poster link answers S3 403 `AccessDenied`. (As3l, 2026-11-11)
  - Added a `seed-media-mixed-sizes` post (tall 800×1400, square 800×800 and wide 800×450 photos; tall 720×1280 and square 720×720 clips); type-check and lint pass, local run seeded 9 posts. Not yet checked in the browser. (As3l, 2026-11-11)
- **Next steps:**
  1. Decide whether to commit the seeder as its own PR: move the two files to a fresh `chore/` branch from `origin/staging`, run `/code-reviewer`, then `/commit-pr-workspace fox-passport-republic-api`.
  2. After the dev video fix ([dev-video-cdn-url](dev-video-cdn-url.md), merged to staging) reaches dev: re-check a dev video post.
- **Working branches:** library: `docs/As3l-foxpassport-workspace`; `fox-passport-republic-api`: the uncommitted `package.json` script line and new `prisma/seeder/republic-media.seeder.ts` are carried on `fix/inline-email-error` (2026-11-16; earlier `feat/facebook-video-share`, `fix/otp-send-rate-limits`). They belong to no PR and must never be committed with the branch that carries them.
- **PR mode:** `auto` (default)
- **Issues:** none
- **Blockers and open questions:** dev video storage is the owner's (AWS access). Local AWS video storage is not allowed for this developer (senior's decision, 2026-11-12), so local video uploads keep answering 503.
- **Last verified:** 2026-11-16

## Objective

Give testers posts covering every media mix the Republic feed gallery lays out differently (for app PR #281), and find out why video doesn't work locally and on dev.

## Affected repositories

- `fox-passport-republic-api`: a standalone local seeder.

## Requirements

- **In scope:** one post each for 1 photo, 1 tall photo, 1 video, 2 videos, 3 photos, 2 photos, 1 photo + 1 video, 6 photos, and mixed sizes (tall, square and wide photos + a tall and a square video); local DB and MinIO only, like `seed:reels`; re-runnable.
- **Out of scope:** dev seeding; changing where videos are stored.

## Acceptance criteria

`pnpm seed:republic-media` creates the 9 `seed-media-*` posts and replaces them on a re-run; each shows the expected layout in `/republic`.

## Testing requirements

Type-check and lint of the seeder; a local run; a browser check of each post.

## Dependencies and open questions

Needs local Postgres, MinIO, `S3_ENDPOINT`, ffmpeg and the main seed's accounts.

## Implementation notes

- Modelled on `prisma/seeder/reels.seeder.ts`; its helpers are copied because that file runs `main()` on import.
- Photos: Unsplash ids already used by `feed.seeder.ts` (tall one cropped 800×1400). Videos: 6-second ffmpeg clips (1280×720 or 720×1280, quiet sine tone) uploaded to MinIO under `seed/republic-media/`, linked by presigned URL (1 h; re-run the seeder when they expire).

## Findings

- **Local video upload:** the web app accepts MP4/MOV/WebM/M4V up to 100 MB and posts to `/files/upload-direct`. The local API refuses with 503 because no `AWS_S3_VIDEO_BUCKET` is set; videos are kept off MinIO on purpose (API commit 46584b3, `tests/video-storage.spec.ts`). The app shows the generic "Couldn't upload that file. Try a different file." because `getApiErrorMessage` hides 5xx messages.
- **Dev videos don't play:** the 4 video posts in dev's community feed link to `https://fox-passport-republic-staging.s3.ap-southeast-1.amazonaws.com/users/<id>/uploads/<id>.mp4`; each, and its `.jpg` poster, answers 403 `AccessDenied` (also through `d1bdogktone6hj.cloudfront.net`). `getVideoUrl` (`src/utils/s3.ts`) uses the bucket's own address when `VIDEO_CDN_URL` is unset, which needs public read. Fix (AWS, owner): public `s3:GetObject` on `users/*/uploads/*.mp4` and `*.jpg` (existing posts start working), or CloudFront with `VIDEO_CDN_URL` (new uploads only; old links stay broken). CORS for `https://dev.foxpassport.com` may also be needed.
- In the web feed, videos are `muted` previews; the lightbox plays them with sound and controls.

## QA outcomes

- Seeder type-check (`tsc --noEmit`) and eslint: passed.
- `pnpm seed:republic-media` locally: passed, 8 posts.
- Playwright on `localhost:6001/republic` (1280px): all 8 posts found; images and videos load (videos 1280×720 and 720×1280); 6-photo post shows "+2"; no console errors.
- Local upload test: 503 as above. Dev link checks: 403 as above.
- `/code-reviewer`: not run yet.

## Known limitations

Seeded video links are presigned and expire after an hour.

## Permanent documentation updated

- [Open items](../../../../tasks/open-items.md): dev video 403 finding added to the video bucket item.
