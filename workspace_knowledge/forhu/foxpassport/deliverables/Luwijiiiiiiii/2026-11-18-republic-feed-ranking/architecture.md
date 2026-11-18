---
title: Republic feed ranking and refresh (app#308) — Architecture
status: active
updated: 2026-11-18
created_by: Luwijiiiiiiii
updated_by: []
---

# Republic feed ranking and refresh (app#308) Feature Architecture

Task record: [republic-feed-ranking](../../../tasks/Luwijiiiiiiii/republic-feed-ranking.md). Issue: [app#308](https://github.com/FORHU/fox-passport-republic-app/issues/308). Design agreed with Luwijiiiiiiii on 2026-11-18, including the open points (resurfacing storage A, mobile in scope, post count measured on the test database).

## 1. Feature Overview & Objectives

- **Purpose:** the Republic feed returns the same posts in the same order on every load. Recent is a fixed `isPinned desc, createdAt desc` order. Top's age penalty stops at 100 points (after ~67 hours), so old posts settle into a permanent order. Top also only ever considers the newest 500 posts, so anything older is never shown again.
- **Objective:** a **For you** feed that puts fresh posts first, changes its mix on every load or refresh, keeps older posts in circulation, and picks up new posts without a reload. **Recent** stays strictly newest-first.
- **Scope:**
  - `fox-passport-republic-api`: feed ranking, cursor, resurfacing state, new-post signal.
  - `fox-passport-republic-app`: sort menu, refresh, "New posts" pill, "From earlier" label.
  - `fox-passport-republic-mobile`: the same For you / Recent switch, pill and label on the Republic feed.

  Both clients send `mode` explicitly.

## 2. How The New Feature Works

### 2.1 Ranking pipeline (`mode=foryou`)

Each request rebuilds the same ranked list for its session from `{seed, anchorTime}`, then returns the slice at `offset`.

1. **Session.** A request without a cursor starts a session: the server draws a random `seed` and sets `anchorTime = now`. Every later page reuses both from the cursor. Posts created after `anchorTime` are excluded; they reach the user through the "New posts" pill (§2.4).
2. **Fresh pool.** The newest **400** visible posts with `createdAt <= anchorTime`. The line is a count, not an age, so the cost stays fixed in busy and quiet weeks. Only light columns are read: id, authorId, createdAt, counts, isPinned.
3. **Fresh score.** Age is measured against `anchorTime`, not the wall clock, so pages agree with each other.
   `w = (1 + likes×2 + comments×5 + shares×10) × affinity × 0.5^(hoursOld / 24)`
   - `affinity` is 1.5 if the viewer follows the author or wrote the post, otherwise 1.
4. **Seeded weighted shuffle.** For each post, `u = hash(seed, postId) ∈ (0,1)` and `key = u^(1/w)`, then sort by key descending. This is weighted random sampling (Efraimidis–Spirakis). Strong posts usually lead, but the order changes with every seed and is fixed for a given seed.
5. **Older pool.** Up to **100** posts sampled from all visible posts older than the fresh pool's oldest post, with the same keyed sampling.
   `w = (1 + likes×2 + comments×5 + shares×10) × min(1.25^daysSinceLastResurfaced, 10)`
   - There's no age decay. The `1 +` gives a post with no engagement a minimum chance.
   - The boost grows ×1.25 for each whole day a post has gone without resurfacing (compounding, capped at ×10, reached after ~10.3 days). It resets to ×1 once the post is served again, so a passed-over post eventually wins.
   - A post never resurfaced counts from its `createdAt`.
   - The boost is **shared per post** for now and becomes **per viewer** once app#303 adds view tracking.
6. **Merge.** Slots 4, 8, 12… (1 in 4, never position 1) take the next older-pool post; the rest take the next fresh post. When either pool runs out, the other fills the remaining slots. The pools don't overlap, so no post appears twice.
7. **Featured.** Page one, slot 0: at most one pinned post, chosen among the pinned posts by `hash(seed)`, so it rotates per session. The chosen post is removed from the pools. Other pinned posts compete as ordinary posts.
8. **Author spread.** A greedy reordering pass over the merged list: no two posts in a row from one author, and at most 2 per author in each window of 10. A slot keeps its fresh/older type when posts are swapped.
9. **Page.** Slice `[offset, offset + limit)`. Full post data (author, entities, reactions) is loaded for these ids only. Older-pool posts carry `resurfaced: true`. The new cursor is `{seed, anchorTime, offset + limit}`.

### 2.2 Recording resurfacing

A served older-pool post must reset its boost, but the reset must not change the ranked list for sessions already in progress. Otherwise page 2 would rebuild a different older pool than page 1 and duplicate or skip posts. The boost is therefore read **as of `anchorTime`**: only resurfacings at or before the anchor count.

- **Chosen: A** (Luwijiiiiiiii, 2026-11-18). B is kept for the record.
  - **A. Append table `post_resurfacings (postId, shownAt)`**, indexed on `(postId, shownAt desc)`. The boost uses the latest `shownAt <= anchorTime`. It stays deterministic under concurrent sessions, and per viewer later is just an added `viewerId` column (app#303). Rows older than ~11 days no longer change the boost (the ×10 cap), so a daily job (`src/jobs/`) prunes all but each post's latest row.
  - **B. Two columns on `Post`, `resurfacedAt` and `prevResurfacedAt`.** The boost uses `resurfacedAt` if it is at or before the anchor, otherwise `prevResurfacedAt`. It's simpler, but two resurfacings after one session's anchor lose that session's value, so client de-duplication becomes the backstop. Per viewer still needs a new table later.
- The write is best-effort and runs after the response, like the existing `broadcastCommentsCount`: 2–3 inserts per page served.

### 2.3 Recent (`mode=recent`)

Strict `createdAt desc` with the existing id cursor. No pinned-first ordering.

- **Mode omitted:** web and mobile both send `mode` from now on (Luwijiiiiiiii, 2026-11-18). A request without `mode` keeps today's pinned-first Recent, so older mobile builds already installed keep working until they update.

### 2.4 New posts while the page is open

- **Socket:** when a **public** post is created, the API broadcasts `feed:new` to every connected socket. This follows the existing `announcePostCommentsCount` rule: public only, so followers-only posts never reach people who can't see them. The payload carries no post content.
- **Polling fallback:** `GET /v1/feed/new-count?since=<anchorTime>&tab=…` runs every 60s while the tab is visible and the socket is down. It applies the viewer's own visibility rules, so the count includes followers-only posts the viewer may see.
- **Pill:** "↑ New posts" appears when the count is above 0. A click fetches Recent posts newer than `anchorTime`, prepends them above the For you list, scrolls to the top, and leaves the session cursor untouched. Nothing moves until the user clicks.
- **Refresh** (a desktop button, and pull-to-refresh at mobile widths) drops the cursor, so the next request starts a new session with a new seed.

## 3. How It Collides & Integrates With The Project

- **Affected layers:**
  - API: `feed.repository.ts` `findPosts` (new For you branch; Recent ordering); `feed.controller.ts` (accepts `mode`, validates the cursor); `feed.service.ts` (resurfacing write, `feed:new` broadcast on create); `infrastructure/socket` (new event); `prisma/schema/feed.prisma` (resurfacing storage, index).
  - Web: `app/republic/page.tsx` (default mode, refresh, pill, dedupe), `FeedSortMenu.tsx` (For you / Recent), the feed API client and types, the post card ("From earlier" label).
  - Mobile (`lib/features/republic/`): `republic_repository.dart` (sends `mode`), `feed_controller.dart` (mode in state, dedupe on `loadMore`, `refresh` gets a new session), `feed_realtime.dart` (a `feed:new` stream next to the comment-count one), `republic_page.dart` (sort switch, pill; pull-to-refresh already exists), `post_card.dart` ("From earlier"), `domain/post.dart` (`resurfaced`, `isFeatured`), and ARB strings (`lib/l10n/`).
- **Shared dependencies & state:** visibility rules (public, the viewer's own posts, followers-only from followed authors, `hiddenFor`) must be applied identically to both pools and to `new-count`. One `where` builder is reused; there's no hand-written SQL copy. `usePostStatsStore.syncFromServer` keeps receiving every page.
- **Potential collisions & mitigations:**
  - **Cursor format:** For you uses an opaque base64url cursor; Recent keeps the post-id cursor. An unreadable or foreign cursor returns 400, never a silent first page.
  - **`mode=top` removal:** old web bundles may still send `top`. The API maps `top` to `foryou` for a deprecation period.
  - **Query budget (acceptance criterion):** the fresh pool is bounded at 400 rows. The older-pool sample reads light columns of *every* older visible post, which is O(older posts). The production post count is unknown (Luwijiiiiiiii, 2026-11-18). It's measured on the test database, with a timing guard in the tests. The documented fallback is seeded random-time-point sampling on the `createdAt` index, for when the older-pool read gets slow.
  - **Index:** the web "All" tab sends no `tab`, so `@@index([tab, createdAt])` doesn't serve it. Add `@@index([createdAt(sort: Desc)])` if the query plan shows a sort over the table (Pending, measured with EXPLAIN).
  - **Concurrent work:** app#303 (view counts) also touches the post card and feed queries. Coordinate with whoever picks it up. No open branch was found on 2026-11-18.
  - **Featured:** no API endpoint sets `Post.isPinned` today; it's set in data. Rotation needs no admin change.
- **Architectural boundary rules:** Prisma access stays in `feed.repository.ts`. The scoring, shuffle, merge and spread are pure functions in a util module (`src/utils/feed-ranking.ts`, no business-layer imports), so they're unit-testable with fixed seeds. The service orchestrates them. `pnpm validate` enforces the layers.

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  subgraph Web["fox-passport-republic-app"]
    Page["republic/page.tsx<br/>useInfiniteQuery + dedupe"]
    Menu["FeedSortMenu<br/>For you | Recent"]
    Pill["New posts pill"]
    Card["Post card<br/>From earlier label"]
  end
  subgraph API["fox-passport-republic-api"]
    Ctrl["feed.controller<br/>mode + cursor validation"]
    Svc["feed.service<br/>orchestration, resurfacing write,<br/>feed:new broadcast"]
    Rank["utils/feed-ranking<br/>score, shuffle, merge, spread (pure)"]
    Repo["feed.repository<br/>pools (light), page (full), new-count"]
    Sock["socket server"]
  end
  DB[("Postgres<br/>feed_posts, post_resurfacings")]
  Menu --> Page
  Page -->|GET /v1/feed?mode=foryou&cursor| Ctrl
  Pill -->|GET /v1/feed/new-count| Ctrl
  Ctrl --> Svc --> Rank
  Svc --> Repo --> DB
  Svc -->|feed:new, public only| Sock -->|event| Pill
  Page --> Card
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  participant U as Viewer (web)
  participant C as feed.controller
  participant S as feed.service
  participant R as feed.repository
  participant K as feed-ranking (pure)
  U->>C: GET /feed?mode=foryou (no cursor)
  C->>S: new session: seed, anchorTime=now
  S->>R: fresh pool (newest 400 ≤ anchor, light)
  S->>R: older pool candidates + latest resurfacing ≤ anchor
  S->>K: score, keyed shuffle, merge 1-in-4, featured, author spread
  K-->>S: ranked ids
  S->>R: full rows for ids[offset..offset+limit]
  S-->>C: posts (+resurfaced flags), cursor {seed, anchor, offset}
  C-->>U: 200
  S--)R: record resurfacings (after response, best-effort)
  U->>C: GET /feed?mode=foryou&cursor=… (same seed/anchor ⇒ same list)
```

## 5. Data Contracts & Interfaces

- `GET /v1/feed?mode=foryou|recent&tab&search&limit&cursor` returns `{ success, data: Post[], nextCursor }`. The shape is unchanged.
  - For you posts add `resurfaced: boolean` and `isFeatured: boolean`.
  - The For you `nextCursor` is opaque base64url JSON `{ v: 1, s: <seed>, a: <anchor ISO>, o: <offset> }`. The client never parses it.
- `GET /v1/feed/new-count?since=<ISO>&tab` returns `{ success, data: { count } }`, with the same visibility rules as the feed.
- Socket event `feed:new` with payload `{ tab }`. There's no post id or content; the client asks `new-count` or simply shows the pill.
- Schema (if §2.2 A is chosen): `model PostResurfacing { id, postId → Post (Cascade), shownAt DateTime @default(now()), @@index([postId, shownAt(sort: Desc)]) }`, mapped to `post_resurfacings`. This is an additive migration and touches no existing table.

## 6. Security, Permissions & Access Control

- **Role scoping:** the feed stays public-readable, as today. The viewer only changes affinity and visibility. There are no new permissions, and `validate:rbac` is unaffected.
- **Leakage:** both pools, the featured pick, and `new-count` reuse the one visibility `where`. `feed:new` is broadcast for public posts only, with no content.
- **Input sanitization:** the cursor is decoded and validated (version, seed format, anchor not in the future and no older than 24h, offset an integer from 0 to 500); otherwise 400. `since` must be a valid ISO date. `limit` keeps its existing 1–50 clamp.
- **Audit logging:** none needed. These are read paths, plus an anonymous resurfacing counter with no viewer id (until app#303).
