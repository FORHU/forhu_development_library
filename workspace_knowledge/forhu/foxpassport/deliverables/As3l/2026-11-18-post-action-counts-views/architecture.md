---
title: Republic post action counts, view count, single-image fill — architecture
status: active
created_by: As3l
updated_by: []
updated: 2026-11-18
---

# Republic post action counts, view count, single-image fill — architecture

Issue: [app#303](https://github.com/FORHU/fox-passport-republic-app/issues/303), sections 1, 2 and Layout. Section 3 (post insights in settings) is out of scope.

## How it works today

- **Action bar** in `PostCard.tsx` (~L772-836): a `grid grid-flow-col auto-cols-fr` with Reaction, Comment, Share menu, Send and Repost.
  - Only Like and Comment print a number, and they print 0 too.
  - Repost is hidden on repost rows.
- **`Post.sharesCount`** (`feed.prisma`) is bumped by three different flows:
  - Repost (`feed.service.ts` ~L555)
  - Send by message (`conversation.service.ts` ~L968)
  - Event-page share (`POST /feed/:id/share`)
  - Copy link and Facebook share bump nothing. No UI shows the count.
- **Views:** not tracked.
- **Stats store:** `usePostStatsStore` holds `{ likesCount, commentsCount, myReaction }` per post.
- **Single image:** shown with `object-contain` and `max-h-[min(80vh,720px)]` on a full-bleed wrapper, so a narrow image leaves empty side bars.

## Design

### Data (api)

- **New `Post` columns:** `sendsCount`, `repostsCount`, `viewsCount` (all `Int @default(0)`).
- **`sharesCount`** now means the number of distinct signed-in users who shared the post outside the feed: Copy link, Facebook and event page. Each user counts once.
- **New `PostShare` table** (`feed_post_shares`): primary key `(postId, userId)`. A repeat or concurrent duplicate share is a no-op, enforced by the database. Guests can copy the link but aren't counted.
- **New `PostView` table** (`feed_post_views`): `postId`, `userId`, `createdAt`.
  - Primary key `(postId, userId)`.
  - Cascades on post and user delete.
- **Migration backfill:**
  - `repostsCount` = number of rows with `originalPostId` = post
  - `sendsCount` = number of messages with `sharedPostId` = post
  - `sharesCount` = `GREATEST(sharesCount − reposts − sends, 0)`
  - A second migration (`unique_post_shares`) rebuilds `sharesCount` from known users: successful Facebook shares go into `feed_post_shares`, and old anonymous counts are dropped.
- **Counter writes:**
  - Repost → `incrementReposts`
  - Message send → `incrementSends`
  - `/share` and a successful Facebook upload → `FeedRepo.recordShare(postId, userId)`, a single `INSERT ... ON CONFLICT DO NOTHING` + `UPDATE` statement that counts only when a row was inserted. It returns `{ counted, sharesCount }`. The per-user Redis rate limit stays.
  - Feed reads return `isSharedByMe`.
- **"Top" score:** `(sharesCount + sendsCount + repostsCount) * 10`, the same ranking as before.

### Views (api)

- **Endpoint:** `POST /feed/views`, `authenticate`, body `{ postIds: string[] }` (max 50). Returns `{ recorded: string[] }`.
- **Recording**, one transaction:
  1. `INSERT ... SELECT` the visible posts not written by the viewer, with `ON CONFLICT DO NOTHING RETURNING post_id`.
  2. `UPDATE feed_posts SET views_count = views_count + 1` for the returned ids.
- **Rules:**
  - Logged-in viewers only.
  - Counted once per viewer per post.
  - The author's own views are excluded.

### Client (app)

- **Store:** `usePostStatsStore` gains `sharesCount`, `sendsCount`, `repostsCount` and `viewsCount`, plus `adjustCount(id, key, delta)`.
  - Copy link, Facebook, Send and Repost update their count straight away.
- **View tracker:** `usePostViewTracker` uses one shared IntersectionObserver.
  - A view counts after 1 s at 50% or more visible.
  - Ids are batched and flushed every ~5 s and on `visibilitychange: hidden`, using `fetch` with `keepalive`.
  - On a repost card, both `post.id` and `originalPostId` are queued.
  - Each recorded id adds +1 to `viewsCount` in the store.
- **Count formatter:** `formatCount` uses compact Intl notation (`1.2k`). The shared `ActionCount` renders nothing at 0.
- **Card:**
  - Views go in a right-aligned stats row above the action bar, hidden at 0.
  - Single images get a blurred, dimmed `object-cover` copy behind the contained image.

## Collision analysis

- **Meaning change:** `sharesCount` loses reposts and Sends. Only the feed "top" score reads it, and that score is compensated. Mobile never reads it.
- **New response fields** are additive in `findPosts`, `findPostById`, `findSavedPosts`, `REPOST_SELECT`, and the profile post `select` in `users.repository.ts`.
- **Zero counts:** Like and Comment change from showing 0 to hiding it. Existing PostCard and ReactionButton tests need updating.
- **Security:**
  - `/feed/views` checks visibility in SQL, so ids of private or blocked posts are ignored silently.
  - The response only echoes ids that were recorded.
  - No view data is exposed per viewer.
- **Load:** one batched request per ~5 s per active viewer, plus one INSERT and one UPDATE per batch. No cron is needed.

```mermaid
sequenceDiagram
  participant Card as PostCard
  participant T as usePostViewTracker
  participant API as POST /feed/views
  participant DB as Postgres
  Card->>T: observe(el, ids)
  T->>T: ≥50% visible for 1 s → queue
  T->>API: flush {postIds}
  API->>DB: INSERT feed_post_views ON CONFLICT DO NOTHING RETURNING
  API->>DB: UPDATE feed_posts views_count + 1
  API-->>T: {recorded}
  T->>Card: store.adjustCount(viewsCount, +1)
```
