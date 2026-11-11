---
title: What is missing in the API (uploads, feed, privacy, moderation)
status: draft
created: 2026-11-11
created_by: As3l
updated_by: []
---

# What is missing in the API

**Verdict:**
- **Each file is checked well:** the API checks every file carefully and safely, and the checks are tested.
- **Not built for load:** uploads are held in server memory, there is no upload rate limit, people wait while the video encodes, posts accept any web link as media, and video details are thrown away.

Fix the quick wins (section 4) before the Republic gets real traffic.

Based on the code at `origin/staging` (API `9f742f3`, 10 Nov 2026), traced on 11 Nov 2026. Full analysis: [video upload analysis](../../../requirements/video-upload-analysis.md). Shareable copy with flowchart: https://claude.ai/artifact/EpuCfncwzWxNerfCZ832z9 (private; share it from its Share menu).

## 1. What already works (keep it)

- **Real file-type check:** reads the file's first bytes, never trusts the name or the type the app sends. Accepts JPEG, PNG, GIF, WebP, MP4, MOV and WebM; refuses empty files (`src/utils/file-signature.ts`).
- **Size limits by type:** 15 MB for images, 100 MB for video; multer stops anything over 100 MB with a 413 (`src/modules/file/file.routes.ts`).
- **Every video is re-encoded:** 720x1280 H.264 and AAC, about 3 MB, a JPEG poster, fast start. The original is never served (`src/utils/video.ts`, ADR 0007).
- **Clear limits and errors:** 30 s limit; `VIDEO_UNREADABLE` (400), `VIDEO_TOO_LONG` (400), `VIDEO_PROCESSING_FAILED` (422), `VIDEO_STORAGE_NOT_CONFIGURED` (503).
- **Encoding is kept in check:** at most 2 encodes at a time, a 2-minute kill timeout, temporary files deleted even after an error.
- **Images are re-encoded to WebP** on the direct upload path, which also strips location (EXIF) data (`src/modules/s3/s3.service.ts`).
- **Delivery:** a separate video bucket, one-year immutable caching, CDN support through `VIDEO_CDN_URL` (`src/utils/s3.ts`).
- **Sign-in required** on every upload route.
- **Tests:** `video.optimize.spec.ts` (real ffmpeg), `s3.upload-validation.spec.ts`, `file-signature.spec.ts`, `video-storage.spec.ts`.

## 2. Missing: uploads

Priority: **Must** = before real traffic · **Should** = next release · **Later** = when usage calls for it.

| # | What is missing | Evidence | Impact | Fix | Priority | Complexity |
|---|---|---|---|---|---|---|
| U1 | Uploads are held in server memory | `file.routes.ts`: `multer.memoryStorage()`, 100 MB limit; the web proxy buffers another copy | 10 large uploads at once is about 1 GB of RAM on one shared server; risk of a crash that takes the whole API down | Multer disk storage (temporary files), then stream to ffmpeg and S3 | Must | Low–Medium |
| U2 | No rate limit on uploads | Only the global limiter applies (1,000 requests per 15 min per IP, production only, `src/app.ts`) | One account can keep the encoder busy and fill storage | `express-rate-limit` per user on `/files/upload-direct` (it's already a dependency) | Must | Low |
| U3 | Posts accept any web link as media | `feed.controller.ts`: `mediaUrls: Joi.array().items(Joi.string().uri()).max(10)` | A post can show outside content, such as tracking images or unsafe links, as if it were ours | Accept only our storage links or uploaded file ids, owned by the author | Must | Low |
| U4 | The uploader waits for the encode | `s3.service.ts` calls `optimizeVideo` inside the request; the queue in `video.ts` has no limit | Up to about 2 minutes per encode plus queue time; requests can time out under load | Background worker on SQS with a "processing" status (ADR 0007's next step) | Should | High |
| U5 | Video details are not stored | `file.controller.ts` returns `posterUrl, durationSec, sizeBytes, width, height` once; the `File` model stores the link and type only and has no link to `Post` | Apps guess the poster from the file name; no length or size for display or analytics | A `PostMedia` table (kind, link, poster, length, width, height, size, status, file id), filled at upload; keep `mediaUrls` during the change | Should | Medium |
| U6 | No server-side "videos only" filter | `GET /feed` has no media-type filter (`feed.repository.ts`) | The phone downloads general posts and keeps the videos, fetching up to 8 pages | `?media=video`, once U5 exists | Should | Low |
| U7 | Files are never deleted | Deleting a post doesn't remove its S3 objects (`feed.repository.ts` delete; `deleteObject` only used for refused presigned uploads) | Storage only grows; deleted content stays reachable by its link | Delete media with the post, plus an S3 lifecycle rule for uploads never posted | Should | Low–Medium |
| U8 | Length is known only after the full upload | `ffprobe` runs after multer has received the whole file | A 100 MB, 90 s clip uploads in full, then is refused, wasting the person's data and server memory | Length check in the apps before upload; later direct-to-S3 | Should (app side) | Low |
| U9 | Image links can expire | `utils/s3.ts`: without a CDN or public URL, images get a 1-hour signed link, which is saved into posts | Images in posts break after an hour in that setup | Require `S3_CDN_URL` or a public URL; never save a signed link | Should | Low |
| U10 | Presigned image uploads are not re-encoded | `POST /files/create` checks the file but keeps it as uploaded; GIFs are always stored as uploaded | Location data can stay in listing and avatar photos | Re-encode after `verifyUpload`, or move those uploads to the direct path | Later | Low–Medium |
| U11 | No malware or content scanning | None found | Inappropriate content goes live until someone reports it | Optional automatic screening (for example AWS Rekognition on posters and images) | Later | Medium |
| U12 | No direct-to-S3 or resumable video upload | Presigned upload is images only (`s3.service.ts`) | Large uploads go through our servers; an interrupted upload starts again | Presigned or multipart video upload to S3, then encode from S3 | Later | High |

## 3. Missing: feed, privacy and moderation

| # | What is missing | Evidence | Impact | Fix | Priority | Complexity |
|---|---|---|---|---|---|---|
| F1 | Public profiles may show private posts | `src/modules/users/users.repository.ts`: the profile's `posts` filter only `isArchived: false` | Followers-only and only-me posts may be shown to anyone | Apply the same visibility rules as the feed, with a test | Must | Low |
| F2 | Notifications show the other person's email | `feed.service.ts`: repost, comment-like and media-tag notifications use `user.email` (the file's own comment says never to) | Personal email shown to other users | Use the display name or username | Must | Low |
| F3 | Blocks are ignored in the feed | Nothing in `src/modules/feed/` checks blocks; only follow suggestions do | Blocked users still see each other's posts and can comment | Exclude blocked users from feed, comments and reactions | Must | Medium |
| F4 | The share counter can be inflated | `POST /feed/:id/share` uses optional sign-in, with no dedupe or limit | Fake share counts, which also feed the Top ranking | Require sign-in; count once per user per post | Must | Low |
| F5 | No rate limits on posts, comments or reactions | No limiter on feed routes; `countUserPostsToday` exists but is never called | Spam and flooding | Per-user limits and a daily post cap | Must | Low |
| F6 | Reports don't act | Resolving a report only records the decision (`reports.service.ts`; comment in `feed.prisma`) | Reported content stays up unless an admin deletes it by hand | Resolve with an action: hide or remove content, warn, suspend | Should | Medium |
| F7 | No suspension or ban | No such fields on `User`; admins can only delete an account | No middle step between a warning and deletion | Account status (active, restricted, suspended) checked at sign-in and on posting | Should | Medium |
| F8 | Archived posts open by direct link | `findPostById` doesn't check `isArchived` | Archived content still reachable | Add the check | Should | Low |
| F9 | No view counts or creator analytics | No view field, model or endpoint | Creators can't see reach; no data for ranking | View recording (after about 2 s of play, deduped), counts per post | Should | Medium |
| F10 | No hashtag index; posts aren't in global search | `#tag` is a text search; `/search` covers templates and Foxers only | Weak discovery | Hashtag table, then posts in search | Later | Medium |
| F11 | No live feed updates | No feed topics in the socket events (`socket.constants.ts`) | Counts update only on refresh | `data:invalidate` topics for posts | Later | Low–Medium |
| F12 | Editing a post may leave stale media tags | `feed.service.ts` edit changes `mediaUrls` without rechecking tags (needs checking) | Tags pointing at removed media | Drop or recheck tags on edit | Later | Low |
| F13 | Dead code | `src/middleware/fileUpload.ts` (image-only, 5 MB) is imported nowhere | Confusion about the real limits | Delete it | Later | Low |
| F14 | Top ranking doesn't scale | `top` mode scores 500 posts in memory, then slices (`feed.repository.ts`) | Slow, with odd paging, as posts grow | Precomputed scores | Later | Medium |

## 4. Suggested order

1. **Quick wins (Must, Low):**
   - U2 and F5: rate limits on uploads and on posts, comments and reactions
   - U3: own-storage media links only
   - F1: profile visibility filter
   - F2: no emails in notifications
   - F4: share counter
   - F3: blocks in the feed
2. **Next:**
   - U1: disk storage for uploads
   - U5 and U6: `PostMedia` and the videos filter
   - U7 and U9: file clean-up and links that don't expire
   - F6 to F8: moderation that acts, account status, archived check
   - F9: view counts
   - U8: app-side length check
3. **Later:**
   - U4 and U12: background encoding and direct-to-S3 upload
   - U11: scanning
   - F10, F11 and F14: search and hashtags, live updates, ranking
   - U10, F12 and F13: smaller clean-ups

## 5. Pending (not verified)

- Proxy and load-balancer timeouts on dev: they decide when a slow encode fails.
- How much memory the EC2 server has.
- Whether `VIDEO_CDN_URL` and `S3_CDN_URL` are set on dev.
- How the API behaves under many uploads at once (no load test has been run).
