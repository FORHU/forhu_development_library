---
title: Video upload for Foxers, system analysis and plan
status: draft
created: 2026-11-11
created_by: As3l
updated_by: []
---

# Video upload for Foxers: system analysis and plan

Draft, waiting on management's answers to section 12. Shareable copy for stakeholders (a private Claude Doc; share it from the page's Share menu): https://claude.ai/artifact/EpuCfncwzWxNerfCZ832z9

## Context

The boss wants video as a content type in the Foxer Republic, the social feed. The goal is that event creators and service providers can promote events, show their work and build a portfolio. The umbrella request is API issue #210, "feat - Social Media" (open, created 2026-10-28), which asks for photo and video uploads, social links, a content feed and profiles.

This is an investigation only, and no code was changed. Every finding comes from the code at `origin/staging` in the three repositories (API `9f742f3`, web `64c8a29a`, mobile `f8222d8`, all from 2026-11-10), and from merged pull requests and the team's task records.

**The main finding: video is already partly built and live on `staging`. This is not a new feature.**

| PR | Repository | What it did | Merged |
|---|---|---|---|
| #216 | API | Keeps videos in real AWS S3 | 2026-10-29 |
| #279 | mobile | Lets you add a video to a post | 2026-10-29 |
| #233 | API | 30-second limit; every video is re-encoded to a small vertical 720p file with a poster image ([ADR 0007](https://github.com/FORHU/fox-passport-republic-api/blob/staging/docs/adr/0007-videos-are-re-encoded-on-upload.md)) | 2026-11-05 |
| #322 | mobile | Full-screen Reels, autoplay in the feed | 2026-11-05 |
| #250 | API | Sample reels for testing | 2026-11-06 |
| #368 | mobile | More room under the Posts \| Reels bar | 2026-11-10 |

The work left is to **finish, harden and extend** what exists, mostly on the web app and on the server data model. Nothing needs rebuilding.

---

## 1. Executive summary

**What we have:**
- A working social feed with:
  - posts of eight types, including event, service, gear and venue announcements
  - six reactions, comments with replies, reposts, saves, polls, @mentions, photo tagging, reports, hiding and notifications
- Video works end to end on the **phone**: pick, upload with a progress bar, server compression, autoplay in the feed, and a Reels page.
- On the **website**, a video can be uploaded but only plays when you open the photo viewer. It has no poster image, no progress bar and no inline playback.

**What we want:** Foxers post short promotional, highlight and demo videos that load fast and cheaply, play well on phone and desktop, link to the event or service being promoted, and show their reach.

**What's missing, in short:**
- The server doesn't store any video details (poster, length, size). Apps guess the poster from the file name.
- Video on the website is basic.
- Encoding happens while the uploader waits.
- There's no view count, no upload rate limit and no automatic content screening.
- Reports are recorded but never acted on automatically.
- A few security gaps found along the way (section 8).

---

## 2. Existing system architecture

**The pieces:**
- **API**: Node and Express with a PostgreSQL database through Prisma. It is the only authority: it owns the data, sign-in (Better Auth), permissions and file uploads.
- **Website**: Next.js. The browser reaches the API through the website's own `/api/proxy/*` route, which forwards the sign-in cookie.
- **Phone app**: Flutter. It calls the API directly with a bearer token.
- **Hosting**: AWS S3 for storage (CloudFront optional). Docker on a single shared dev EC2 server in Singapore (ap-southeast-1). Production deployment is still to be decided.

**How a video post travels, step by step:**

```
Phone / browser
  1. Pick a file (phone gallery; browser file input)
  2. POST /api/v1/files/upload-direct  (multipart, field "file", sign-in required)
        └─ web: via /api/proxy, which holds the whole file in memory first
API  (src/modules/file → s3.service.ts → utils/video.ts)
  3. multer keeps the upload in memory (limit 100MB)
  4. Checks the file's real signature (magic bytes), not its name: MP4/MOV/WebM
  5. ffprobe reads the length → refuses over 30s (VIDEO_TOO_LONG) or unreadable
  6. ffmpeg re-encodes to 720x1280 H.264 + AAC, ~3MB, poster JPEG beside it
     (at most 2 at a time per server, 2-minute timeout, client waits for it)
  7. Uploads video + poster to the S3 video bucket, Cache-Control 1 year
  8. Saves a File row (url + "video/mp4" only) and answers
     { url, posterUrl, durationSec, sizeBytes, width, height }
Client
  9. Keeps only the url, then POST /api/v1/feed { type, content, mediaUrls:[url,...] }
API  (src/modules/feed)
 10. Saves a Post row; mediaUrls is a plain list of text links (max 10)
 11. Sends mention/tag notifications, grants XP
Feed
 12. GET /api/v1/feed (cursor pages; tab; mode recent|top) returns mediaUrls
 13. Apps decide "is this a video?" by the link ending (.mp4/.mov/.webm/.m4v)
     and build the poster link by swapping .mp4 → .jpg
```

Images follow the same path, except that sharp resizes them to at most 1600 px and converts them to WebP.

The key files are in the appendix.

---

## 2a. Video upload flowchart (as built today)

A video passes up to 9 checks between being picked and showing in the feed. Each red box is where the upload stops, with the message or code the person gets. The blue box is where the poster, length and size are dropped. The dashed box is the image path, which this chart doesn't follow.

```mermaid
flowchart TD
  subgraph APP["1 · In the app"]
    P1["Phone: pick one video<br/>from the gallery; no camera"] --> P2{"Over 100 MB?"}
    P2 -- yes --> PE["Toast: over 100 MB<br/>upload stops"]
    P2 -- no --> P3["Phone uploads to /files/upload-direct<br/>progress bar · 10-minute timeout<br/>retries network errors 3 times; no cancel"]
    W1["Website: pick photos or videos<br/>any number of files"] --> W2{"Wrong type or<br/>over 100 MB?"}
    W2 -- yes --> WE["Error message<br/>upload stops"]
    W2 -- no --> W3["Website uploads via /api/proxy<br/>proxy holds the whole file in memory<br/>all files at once; no progress bar"]
  end

  subgraph CHECK["2 · API checks the file"]
    A1{"Signed in?"}
    A1 -- no --> E401["401 · Not signed in"]
    A1 -- yes --> A2{"Over 100 MB?"}
    A2 -- yes --> E413["413 · File too large"]
    A2 -- no --> A3{"File type OK?<br/>(read from its bytes)"}
    A3 -- no --> E400T["400 · File refused<br/>empty, unsupported or too big"]
    A3 -- yes --> A4{"Is it a video?"}
    A4 -- "no, an image" --> IMG["Image path<br/>resized to WebP, then stored"]
    A4 -- yes --> A5{"Video storage set up?"}
    A5 -- no --> E503["503 · VIDEO_STORAGE_NOT_CONFIGURED"]
  end

  subgraph ENC["3 · API encodes the video"]
    B1["Wait for an encode slot<br/>at most 2 at a time, then a temporary file"] --> B2{"Readable by ffprobe?"}
    B2 -- no --> EUN["400 · VIDEO_UNREADABLE"]
    B2 -- yes --> B3{"Over 30 seconds?"}
    B3 -- yes --> ELONG["400 · VIDEO_TOO_LONG<br/>(30 s + 0.5 s allowed)"]
    B3 -- no --> B4["Encode to 720x1280 H.264 + AAC<br/>800 kbit/s first; 2-minute limit"]
    B4 -- fails --> EENC["422 · VIDEO_PROCESSING_FAILED<br/>encode failed or timed out"]
    B4 --> B5{"Over 4 MB?"}
    B5 -- "yes: encode again at 600, then 450 kbit/s" --> B4
    B5 -- "no (or after 450)" --> B6{"Poster frame made?"}
    B6 -- no --> EPOS["422 · VIDEO_PROCESSING_FAILED<br/>poster frame failed"]
    B6 -- yes --> B7["Delete the temporary file<br/>always, also after an error"]
  end

  subgraph STORE["4 · Storage and database"]
    C1["Store video .mp4 + poster .jpg<br/>S3 video bucket, cached for one year"] --> C2["Save a File row<br/>link and video/mp4 only; no video details"]
    C2 --> C3["Answer 201 to the app<br/>url, posterUrl, durationSec,<br/>sizeBytes, width, height"]
  end

  subgraph POST["5 · Post and feed"]
    D1["App keeps only the link<br/>poster, length and size are dropped<br/>sends POST /feed with mediaUrls"] --> D2{"Post allowed?"}
    D2 -- no --> EPOST["400 or 403 · Post refused<br/>bad links, over 10, or wrong role"]
    D2 -- yes --> D3["Post saved<br/>mention and tag notifications, XP"]
    D3 --> D4["Feed shows the video<br/>video if the link ends .mp4; poster = .jpg<br/>Phone: autoplay + Reels · Website: viewer only"]
  end

  P3 --> A1
  W3 --> A1
  A5 -- yes --> B1
  B7 --> C1
  C3 --> D1

  classDef err fill:#fdecec,stroke:#d33,color:#222
  classDef lost fill:#e6f0fb,stroke:#2b6cb0,stroke-width:2px,color:#222
  classDef side stroke-dasharray:4 3
  class PE,WE,E401,E413,E400T,E503,EUN,ELONG,EENC,EPOS,EPOST err
  class D1 lost
  class IMG side
```

Traced in the code on `staging`:
- **API:** `file.routes.ts`, `file.controller.ts`, `s3.service.ts`, `utils/video.ts`, `utils/file-signature.ts`
- **Web:** `ComposePostBox.tsx`
- **Mobile:** `lib/features/republic/`

---

## 3. Current capabilities we can reuse

| Area | What already exists | Where |
|---|---|---|
| Upload endpoint | `POST /files/upload-direct` accepts images and video, checks the real file type, 100 MB limit, 413 when too large | API `file.routes.ts:10-21`, `utils/file-signature.ts` |
| Video processing | ffprobe and ffmpeg, 30 s limit, 720x1280, about 3 MB, poster, faststart, concurrency limit and timeout, ffmpeg in the Docker images; tested with real encodes | API `utils/video.ts`, ADR 0007, `tests/video.optimize.spec.ts` |
| Storage | S3 video bucket separate from images, optional CDN address (`VIDEO_CDN_URL`), one-year caching | API `utils/s3.ts:177-237` |
| Presigned uploads | Direct-to-S3 upload with type and size signed into the link, then a signature check (images only today) | API `s3.service.ts:91-155` |
| Post model | Text, `mediaUrls`, visibility (public, followers, only me), counters, reposts, edits | API `prisma/schema/feed.prisma:53-110` |
| Links to business listings | A post can already point to a venue, gear item, service, event, review or stamp, and post types tie this to roles: only the event's organizer can post `event_announcement` | API `feed.prisma:63-68`, `feed.service.ts:183-376` |
| Engagement | Reactions, comments and replies, comment likes, reposts, share counter, saves, polls, @mentions, photo tags | API `feed.routes.ts` |
| Feed ranking | `recent`, and `top`: follows, likes, comments and shares, weighed against age | API `feed.repository.ts:304-349` |
| Notifications | Like, comment, reply, mention, tag and repost notifications, pushed live over Socket.io | API `feed.service.ts`, `user-notification.service.ts` |
| Moderation base | `POST /reports`; admin queue `GET /admin/reports`; admins can delete any post or comment (`content:moderate`) | API `reports.*`, `admin.routes.ts:13-22` |
| Profiles | `bio` and `socialLinks` (Instagram, Facebook, TikTok, X, YouTube, website) stored on the user | API `identity.prisma:39-43` |
| Mobile video | Video picker, 100 MB check, upload progress bar, autoplay when 60% on screen, muted by default, Reels with the next and previous videos loaded ahead, tap to pause, mute, like, comment, share | mobile `lib/features/republic/` |
| Web media | Upload checks (type, 15 MB images, 100 MB video), a viewer that plays video with the browser's controls | web `shared/lib/uploadRules.ts`, `ImageLightbox.tsx` |

---

## 4. Missing requirements

### Server (API)
1. **No video details are stored.** Poster, length, width, height and size are returned once and then thrown away. `File` has no link to `Post`.
2. **The video list is filtered on the phone.** There is no "videos only" filter on `GET /feed`, so the phone downloads general posts and keeps the videos, asking for up to 8 pages to find some (mobile `videos_page.dart:209-243`).
3. **Encoding happens during the request.** The uploader waits up to about 2 minutes plus queue time, the queue is unlimited, and up to 100 MB sits in memory per upload. ADR 0007 already names a queue with a "processing" status as the next step.
4. **No view counts or creator statistics** of any kind.
5. **Deleting a post leaves its files in S3**, so storage only grows.
6. **No rate limits** on posting, uploads, reactions or shares. The global limit is production-only.
7. **Reports are recorded but nothing acts on them.** Resolving a report only records the decision, there is no suspension or ban, and blocks are not applied in the feed.
8. **No automatic content screening:** no malware, nudity or violence checks.
9. **No hashtag index.** `#tag` is a plain text search.

### Website
10. **No video playback in the feed.** Video tiles are silent first frames, playable only in the viewer. No posters, no Reels page.
11. **No upload progress** (no `onUploadProgress`). If one of several files fails, the whole batch is lost. The button still says "Add Photos".
12. **No limit on how many videos or files a post can have.** The API caps posts at 10 media items and the phone at 1 video, so the rules differ between the apps.
13. **Places that treat a video link as an image and break:** repost thumbnail (`PostCard.tsx:400-407`), `RepostComposer.tsx:85-87`, `SharePostModal.tsx:195-197`, profile activity (`PublicCitizenProfileView.tsx:698-704`).
14. **The proxy holds the whole upload in memory** (`api/proxy/[...path]/route.ts:47-50`). Multipart through the proxy is still an open item (`docs/NEXT.md:686`).
15. **Profiles don't show the social links the API stores.** The public Foxer profile shows no posts or videos.

### Phone
16. Video length isn't checked before upload, so a 2-minute clip uploads fully and is then refused. No trimming.
17. Uploads can't be cancelled or resumed.
18. Videos play in the app only on the Republic tab. On a single post, Saved and profiles, they open in an outside player.
19. The poster and other video details from the server are ignored; the poster is guessed from the file name.
20. No seeking, data-saver or slow-network handling.

---

## 5. Video upload: technical analysis and recommended approach

### A. Upload process
- **Selecting a video:** keep the existing composers. The website gets "Add photos or videos"; the phone keeps its gallery picker. Recording with the camera can come later.
- **Formats:** keep MP4, MOV, WebM and M4V, checked by the file's real contents, as the API does now. Everything is converted to MP4 anyway.
- **Size and length:** keep 30 s and a 100 MB upload limit for now (ADR 0007). Add a **length check on the device before uploading**:
  - Website: read the length with a hidden `<video>` element.
  - Phone: read it from the picker or the `video_player` metadata.

  Whether promotional or demo videos need 60–90 s is a management decision (section 12). Every extra 30 s costs about 3 MB of storage and bandwidth per video.
- **Direct to S3 or through the backend:** for the first release, keep the existing `upload-direct` path. It works and is tested.

  Next, move video to **presigned direct-to-S3 uploads**, reusing the presigned flow images already have, followed by server-side processing. This removes the 100 MB-in-memory load on the web proxy and the API, and allows resumable uploads (S3 multipart) later.
- **Progress:** the phone already has it. The website adds axios `onUploadProgress` and a "Processing…" state while the server encodes.
- **Failure or interruption:**
  - Show an error for each file with a Retry button, and don't throw away the other files.
  - The phone gets a cancel button.
  - With direct-to-S3 multipart, an interrupted upload continues where it stopped.

### B. Video processing
- **Compression and a standard format:** already done (H.264 and AAC, 720x1280, about 3 MB), so no new work is needed.
- **Thumbnails:** already made (JPEG poster). It only needs to be **stored** and used by the website.
- **Devices and connections:** 720p at 800 kbit/s or less already plays on most 3G/4G connections.
- **Adaptive streaming (HLS):** **not needed for the first release.** ADR 0007 deliberately put it off. It is worth adding only if real data shows stalls, and then a 360p copy at about 1 MB is the cheapest first step.
- **Large files:** limited by the 30 s cap and the 100 MB ceiling. Long term, move encoding to a **background worker**: SQS is already in the infrastructure (`src/infrastructure/queue/`), and the post shows "processing" until the video is ready.

### C. Storage and delivery
- **Where:** keep the existing S3 video bucket. No new storage vendor is needed.
- **CDN:** **yes, CloudFront in front of the video bucket.** The code already supports it through `VIDEO_CDN_URL`. Whether it is set on dev is **Pending (not verifiable from code)**. Without it, videos are served straight from S3, which costs as much per GB with no caching near the viewer.
- **Lowering cost:**
  - Already in place: small files and one-year caching.
  - To add:
    - delete S3 files when a post is deleted
    - an S3 lifecycle rule for orphaned uploads (uploaded but never posted)
    - a lower-cost storage class for old videos
- **Loading efficiently:**
  - poster first
  - `preload="metadata"`
  - play only when on screen (the phone does this already; the website should use IntersectionObserver)
  - only one video playing at a time

### D. Database and API changes
- **Keep the existing post structure.** A video is a post with video media, not a separate kind of content, so likes, comments, shares, reports and ranking keep working.
- **Add a `PostMedia` table** (recommended over adding more text lists). Fields:
  - `id`, `postId`, `position`
  - `kind` (image or video)
  - `url`, `posterUrl`, `durationSec`, `width`, `height`, `sizeBytes`
  - `status` (processing, ready, failed)
  - `fileId` (pointing to `File`), `viewsCount`

  Fill it from the existing `File` row at upload time. Keep `mediaUrls` working during the change so older apps don't break, and backfill existing posts from `mediaUrls` plus the `.jpg` poster naming.
- **API changes:**
  - `POST /feed` accepts the file ids (or URLs) returned by upload, and **refuses links that aren't on our own storage** (today it takes any URL: `feed.controller.ts:77`).
  - `GET /feed?media=video`, so the Reels page asks the server for videos only.
  - Posts return `media: [...]` alongside `mediaUrls`.
  - `POST /feed/:id/view` records a view, with rules against inflating the count.
  - Later: `GET /files/:id/status` for background processing, and a presigned video upload endpoint.
- **Metadata** lives in `PostMedia`, not only in the upload response.

### E. Frontend integration
- **Composer:** website label "Add photos or videos", a video preview with its length, a progress bar, Retry, and the same limits as the phone. Whether that is 1 video per post or 10 media items is a product decision.
- **Feed (website):** a `FeedVideo` component:
  - poster, muted autoplay when 60% visible, `playsInline`, loop
  - tap to pause, a mute button, fullscreen, replay at the end
  - it mirrors the phone's `feed_video.dart` rules
- **Autoplay:** muted autoplay when on screen, matching the phone and normal social apps, with sound only after a tap. Respect the system "reduce motion" setting and a data-saver setting.
- **Controls:**
  - Phone: add seeking on the progress bar, and play videos in the app everywhere, not in an outside player.
  - Website: native fullscreen through a custom button.
- **Mobile versus desktop:**
  - Phone: full-screen vertical Reels (exists).
  - Desktop: inline videos in the feed, plus an optional `/republic/reels` page with up/down arrow keys. Center 9:16 videos with side space, since a vertical video doesn't fill a wide screen.

---

## 6. Social media fundamentals: current status

| Component | Exists | Missing / to improve | First release? |
|---|---|---|---|
| **User profiles** | Bio and social links stored. Phone shows links and posts; web `/user/[id]` shows posts; `/foxer/[id]` shows listings and "Recent Work" (listing photos) | Web doesn't show social links; no video or portfolio grid; public Foxer profile shows no posts | Social links and video grid: **yes**; portfolio: later |
| **Content creation** | Text up to 5000 characters, up to 10 media items, 8 post types, polls, mentions, photo tags, visibility | Hashtag index; video captions or subtitles; camera capture | Already enough |
| **Social feed** | Cursor paging; sections community, marketplace, partners; recent and top ranking | Server-side "videos" filter; `top` mode scores 500 posts in memory (slow at scale) | Video filter: **yes** |
| **Engagement** | Reactions, comments, replies, reposts, saves, polls | **Views** missing; share count can be inflated (no sign-in, no dedupe); web Share button never calls the share counter | Views: **yes** (simple) |
| **Discovery** | Follow suggestions; `top` ranking; event/service links on posts | No "watch more from this Foxer", no topic-based recommendations | Later |
| **Search** | Feed text search (content, author name); `/search` for Foxers and event templates | Posts aren't in global search; no hashtag search | Later |
| **Notifications** | Like, comment, reply, mention, tag and repost notifications, live | "Your video is ready" (needed once encoding moves to the background); web lacks feed-specific notification types; 3 notifications show the actor's **email** (privacy bug) | Email fix: **yes** |
| **Moderation** | Reports, admin queue, admin delete | Resolving doesn't act; no suspension or ban; blocks ignored in the feed; no automatic screening | Act on reports and blocks in feed: **yes**; auto-screening: should-have |
| **Analytics** | Event stats only | Views, reach, watch time, creator dashboard | Basic views: **yes**; dashboard: later |
| **Privacy** | Public, followers and only-me visibility; hiding; blocking | **The public profile may show followers-only and only-me posts** (`users.repository.ts:847-850` filters only by `isArchived`); blocks ignored in the feed | **Yes (fix)** |
| **Performance** | Small videos, one-year caching, players disposed when off screen, cursor pages | CDN confirmation; client-side reels filtering; synchronous encoding; web proxy buffering | CDN: **yes**; the rest should-have |
| **Security** | Real-file-type check, size caps, sign-in on writes, role checks per post type | `mediaUrls` accepts any URL; no upload or post rate limits; no malware scan; files stay after deletion | URL check and rate limits: **yes** |

---

## 7. Infrastructure recommendations

**Reuse with no new vendor:**
- S3 video bucket
- ffmpeg in the API image
- CloudFront (supported in code)
- SQS (already in the infrastructure)

**Add:**
1. **CloudFront for the video bucket**, set as `VIDEO_CDN_URL`, on dev and production.
2. **S3 lifecycle rules** for orphaned uploads, and deleting files when a post is deleted.
3. **A background encoding worker** (should-have). It reads SQS and can run on the same EC2 server at first, or separately so encodes don't slow the API.
4. **Rate limiting** on upload and post routes, with `express-rate-limit` (already a dependency).
5. **Automatic content screening (optional, paid):** for example AWS Rekognition video moderation, run on the poster or on sampled frames.

**Rough cost** (list prices, to be checked against the actual AWS account, Singapore region):
- Storage: about 3 MB per video, so 10,000 videos is about 30 GB, roughly **under US$1 a month**.
- Bandwidth dominates: 1 million plays × 3 MB is about 3 TB, roughly **US$300–420 a month** through CloudFront or S3.

  Poster-first loading and play-only-when-visible keep plays (and cost) close to real views.
- Processing: about 21 s of server CPU per 30 s clip. That figure was measured on a developer machine (task record, 2026-11-04), not on EC2. At 2 at a time, one server handles about **300 encodes an hour** before the queue grows.

---

## 8. Risks and challenges

| Risk | Impact | Mitigation |
|---|---|---|
| Large uploads | 100 MB held in memory by the web proxy and the API; slow or failed uploads; uploader's data used up | Check length on the device; trim on the phone; then presigned direct-to-S3 multipart |
| Slow connections | Uploads time out (phone timeout is 10 min); playback stalls | Phone retry interceptor already exists; add cancel and resume; small 720p files; HLS or 360p only if data shows the need |
| Storage limits | Files never deleted | Delete files with the post; lifecycle rules; lower-cost storage class for old videos |
| Bandwidth cost | The main cost driver | CDN; poster first; play only when visible; one video at a time |
| Processing cost and load | Encodes compete with API requests on one EC2 server; unlimited queue | Concurrency is capped already; move to a background worker; rate-limit uploads |
| Security: malicious files | Disguised files | Real-file-type check exists; ffmpeg re-encoding drops anything odd. Keep ffmpeg patched; run the worker separately later |
| Security: links to anything | A post can embed any outside URL as "media" | Accept only our own storage URLs or file ids |
| Privacy leak (found during this analysis) | Followers-only and only-me posts may appear on public profiles | Add the visibility filter to `users.repository.ts:847-850`, with a test |
| Unsupported formats | HEIC and odd codecs refused | Clear error messages exist; phone pickers usually hand over MP4 |
| Copyright and inappropriate content | Legal and brand risk; music in promo videos | Report flow exists; make reports act; takedown policy; optional automatic screening; terms of use |
| Interrupted uploads | The whole post must be redone | Per-file retry; drafts that keep media; resumable uploads later |
| Playback performance | Battery and memory on phones; many `<video>` tags on the web | Phone already disposes off-screen players; the web uses the same pattern |
| Abuse and spam | Floods of uploads; fake share counts | Rate limits; share requires sign-in and dedupe; daily post cap (`countUserPostsToday` exists but is unused) |
| Scale | `top` ranks 500 posts in memory; client-side reels filter; one EC2 server | Server-side video filter; precomputed scores later; production infrastructure decision |

---

## 9. Implementation roadmap (adjusted to what exists)

**Phase 0: Decisions** (no code)
- Management answers section 12.
- Confirm CloudFront and `VIDEO_CDN_URL` on dev.
- Agree the web and phone limits.

**Phase 1: Harden what has shipped** (API, small and independent changes)
- `mediaUrls` accepts only our own storage.
- Visibility filter on the public profile.
- Rate limits on uploads and posts.
- Share counter requires sign-in and dedupe.
- Remove email from the 3 notifications.
- Apply blocks in the feed.
- Delete S3 files when a post is deleted.

**Phase 2: Website parity**
- `FeedVideo` inline player with poster, muted autoplay when visible, mute, fullscreen and replay.
- Upload progress, per-file retry, length check, "Add photos or videos", consistent limits.
- Fix the 4 places that render video as an image.
- Show social links on profiles.

**Phase 3: Media data model**
- Add the `PostMedia` table and fill it at upload time.
- Backfill existing posts; posts return `media[]`.
- Add `GET /feed?media=video`.
- Phone and website use the stored poster and details instead of guessing.
- Phone plays videos in the app everywhere.

**Phase 4: Engagement and creator value**
- Views (counted after about 2 s of play, deduplicated per viewer per day).
- A "Book / View event" button on videos linked to an event or service; the database links already exist.
- A video grid on profiles and the public Foxer profile, as a portfolio.
- A simple per-post views count for the author.

**Phase 5: Scale and safety**
- Presigned direct-to-S3 video upload, then background encoding on SQS with a "processing" status and a "your video is ready" notification.
- Reports that act (hide content, suspend an account).
- Optional automatic screening.

**Phase 6: Future**
- HLS or a lower rendition.
- Recommendations ("more like this").
- A hashtag index.
- Featured or promoted videos.
- Creator analytics dashboard.
- Camera capture and in-app trimming.

**Testing each phase:**
- Different formats (MP4, MOV, WebM, HEIC refused).
- Over-length and oversized files.
- Slow connections: Chrome network throttling, and a real phone on 3G.
- Interrupted uploads.
- Playback on iOS Safari (`playsInline`), Android and desktop Chrome, Firefox and Safari.
- Storage and CDN cost checked in AWS Cost Explorer after a week.

---

## 10. Priority assessment

| Must-have (first release) | Should-have | Future |
|---|---|---|
| Phase 1 security and privacy fixes | `PostMedia` model (Phase 3) | HLS or adaptive streaming |
| Website inline player, progress, retry | Server-side video filter | Recommendations |
| Length check on the device | View counts and per-post views | Promoted or featured videos |
| Fix the web places that break on video links | Video grid on profiles and portfolio | Creator analytics dashboard |
| CloudFront for videos confirmed | Event or service button on videos | Hashtag index and post search |
| Social links shown on web profiles | Reports that act; blocks in feed | Camera capture and trimming |
| | Background encoding and direct-to-S3 upload | Resumable uploads |
| | Optional automatic screening | |

---

## 11. Estimated complexity

| Component | Complexity | Why |
|---|---|---|
| Phase 1 hardening fixes | **Low** | Each is a few lines plus a test, in existing files |
| Website inline player and composer progress | **Medium** | New component, but the phone's rules are a ready reference |
| Length check and limits on both apps | **Low** | |
| `PostMedia` table, backfill and API `media[]` | **Medium** | Database migration plus 3 clients, with a period where old and new apps both work |
| Server-side video filter | **Low** (after `PostMedia`) | |
| View counts | **Medium** | Rules against inflating the count; write load |
| Event or service button on videos | **Low** | The database links already exist |
| Profile video grid and social links | **Low–Medium** | |
| Reports that act, suspension, blocks in feed | **Medium** | New admin actions and account states |
| Presigned upload and background encoding | **High** | New worker, status flow, client waiting, infrastructure |
| HLS or adaptive streaming | **High** | Multiple renditions, player changes, storage ×2–3 |
| Automatic content screening | **Medium** | Integration plus a review flow, and ongoing cost |
| Recommendations or promoted content | **High** | Product, data and possibly payment work |

---

## 12. Questions for management

1. **Length:** is 30 seconds enough for promotional, highlight and service-demo videos, or do Foxers need 60–90 s? Longer videos raise storage, bandwidth and encoding cost about proportionally.
2. **Who can post video:** everyone (Citizens included), or only verified or approved Foxers?
3. **Per post:** one video per post (the phone's current rule), or up to 10 mixed photos and videos (what the website allows)?
4. **Website experience:** inline videos in the feed only, or a full Reels page on desktop as well?
5. **Budget:** approve CloudFront for video and a monthly bandwidth budget. Also: where and when does production run? The architecture records production deployment as Pending.
6. **Moderation:** manual review of reports only, or paid automatic screening? What is the takedown policy for copyrighted music and content?
7. **Chat:** should the 30-second limit apply to videos sent in chat too? Today it does, because chat uses the same upload path. This is an open question from the existing task.
8. **Views and analytics:** what should creators see first (views, reach, clicks to bookings), and should view counts be public?
9. **Promotion:** is featured or promoted video content meant to make money (paid boosts)? This affects data and payment design.
10. **Retention:** should videos be deleted when a post or account is deleted, or kept for a time for disputes or legal reasons?

---

## Answers to the final-goal questions

1. **How the platform works:** see sections 2 and 3. The API owns everything, posts hold a list of media links, and the apps upload, then create the post.
2. **Adding video without disruption:** keep videos as normal posts. Add `PostMedia` beside `mediaUrls` instead of replacing it, so old apps keep working; then roll out by phase.
3. **What to reuse:**
   - upload endpoint, file-signature checks and ffmpeg pipeline
   - S3 video bucket and CDN support, presigned uploads, SQS
   - post, engagement, notification and report systems
   - the phone's Reels and autoplay code as the reference for the web
4. **What to add:**
   - CloudFront configured for video
   - S3 lifecycle rules
   - rate limiting
   - later, a background worker and optional screening

   No new vendor is needed.
5. **Fundamentals:** see section 6.
6. **What first:** Phase 1 (security and privacy fixes), then Phase 2 (web parity).
7. **Costs, risks and limits:** see sections 7 and 8. Bandwidth is the main cost; synchronous encoding and in-memory uploads are the main scale limits.
8. **Decisions needed:** see section 12.

---

## How this analysis was verified

- All findings come from `git show` and `git grep` against `origin/staging` in each repository, plus `gh pr view` for PRs #216, #233, #250, #279, #322 and #368.
- High-impact claims were checked directly:
  - the public profile visibility filter (`users.repository.ts:847-850`)
  - `mediaUrls` accepting any URI (`feed.controller.ts:77`)
  - encoding happening during the request, and the left-open items (ADR 0007, lines 28-52)
  - the multer limit (`file.routes.ts:8-22`)
- **Not verified (Pending):**
  - whether `VIDEO_CDN_URL` and CloudFront are set on dev
  - real-phone playback on slow networks (the existing task notes it has not been checked on a phone)
  - encode speed on the EC2 server
  - AWS prices for this account

## Appendix: critical files

- **API:**
  - `prisma/schema/feed.prisma`
  - `prisma/schema/platform.prisma` (File, Notification)
  - `prisma/schema/identity.prisma` (bio, socialLinks)
  - `src/modules/feed/` (routes, controller, service, repository)
  - `src/modules/file/`
  - `src/modules/s3/s3.service.ts`
  - `src/utils/video.ts`, `src/utils/s3.ts`, `src/utils/file-signature.ts`
  - `src/modules/reports/`
  - `src/modules/users/users.repository.ts`
  - `docs/adr/0007-videos-are-re-encoded-on-upload.md`
- **Web:**
  - `src/app/republic/`
  - `src/features/republic/components/ComposePostBox.tsx` and `PostCard.tsx`
  - `src/shared/components/ui/ImageLightbox.tsx`
  - `src/shared/lib/uploadRules.ts`, `src/shared/api/feed.ts`, `src/shared/types/feed.ts`
  - `src/app/api/proxy/[...path]/route.ts`
  - `src/features/user/components/PublicCitizenProfileView.tsx`
  - `src/features/match/components/FoxerProfile.tsx`
- **Mobile:**
  - `lib/features/republic/data/`: `media_picker.dart`, `republic_repository.dart`, `feed_video_focus.dart`, `reel_player.dart`
  - `lib/features/republic/presentation/pages/`: `compose_post_page.dart`, `videos_page.dart`
  - `lib/features/republic/presentation/widgets/feed_video.dart`
  - `lib/shared/widgets/post_media.dart`
  - `lib/core/services/api_service.dart`
