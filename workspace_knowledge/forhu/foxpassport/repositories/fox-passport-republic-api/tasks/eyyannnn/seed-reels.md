---
title: Seed sample reels for the Republic feed
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Seed sample reels for the Republic feed

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** merged into `staging` (PR #250, issue #242 closed 2026-11-06). Left: look at the reels on a phone (`adb reverse tcp:9000 tcp:9000`).
- **Issue:** `fox-passport-republic-api#242` (https://github.com/FORHU/fox-passport-republic-api/issues/242), board status `In progress`.
- **Done so far (eyyannnn, 2026-11-05):**
  - `pnpm seed:reels` (`prisma/seeder/reels.seeder.ts`): generates 8 vertical clips (720x1280, H.264/AAC, 10 seconds, about 250 to 300 KB) with ffmpeg and a poster beside each, uploads both to the local MinIO bucket, and adds a feed post for each across several seeded citizens and sections. Re-running replaces its own `seed-reel-*` posts and leaves other posts alone. It refuses to run unless `S3_ENDPOINT` is set, so it never writes to real S3 (the API keeps videos in real S3 on purpose). It does not run the migration check, because it only reads users and writes posts.
  - Ran it twice against the local database: 8 posts both times; the files answer from MinIO with the right content types. API checks (`validate`, `validate:rbac`, `lint`, `test` 1580, `build`) passed before the merge of `staging`.
- **Next steps:**
  1. Done: pushed and opened PR #250 on 2026-11-06 after merging `origin/staging`; all five API checks pass (test 1654/1654; the `_test` database needed the four 2026-11-05 migrations applied first, `prisma migrate deploy`). CI: Vercel pending at the time.
  2. Make local storage reachable from the phone (`adb reverse tcp:9000 tcp:9000`) and look at the reels in the app.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; API: `feat/seed-reels` (commit `f10160f`, then `origin/staging` merged as `6c21e61`; clean, not pushed).
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-06 (validate, validate:rbac, lint, build, test 1654 pass after merging staging; not seen on a phone).

## Objective

See the Reels view, the autoplay in the feed and the Reels shelf without uploading by hand.

## Affected repositories

- `fox-passport-republic-api`: the seeder and one `package.json` script.

## Requirements

- **In scope:** generated clips, posters, local MinIO upload, feed posts, safe re-run.
- **Out of scope:** real footage; seeding real S3.

## Acceptance criteria

- `pnpm seed:reels` adds the reels and posts, and a second run does not duplicate them (met on the local database).
- The mobile Reels view and the feed show and play them (not yet seen on a phone).
