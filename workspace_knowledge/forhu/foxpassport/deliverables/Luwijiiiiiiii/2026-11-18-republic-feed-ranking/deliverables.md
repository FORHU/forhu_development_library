---
title: Republic feed ranking and refresh (app#308) — Execution plan
status: active
updated: 2026-11-18
created_by: Luwijiiiiiiii
updated_by: []
---

# Republic feed ranking and refresh (app#308) Deliverables & Implementation Plan

Design: [architecture.md](architecture.md). Task record: [republic-feed-ranking](../../../tasks/Luwijiiiiiiii/republic-feed-ranking.md). Branch `feat/republic-feed-ranking` in api, app and mobile, from `staging`.

## 1. Deliverables Breakdown

| # | Deliverable | Repo |
| :--- | :--- | :--- |
| D1 | Resurfacing storage (migration) and a `createdAt` index if EXPLAIN calls for it | api |
| D2 | `src/utils/feed-ranking.ts`: seeded hash, scoring, keyed shuffle, 1-in-4 merge, featured pick, author spread (pure, fully unit-tested) | api |
| D3 | `mode=foryou` in `findPosts` with the opaque session cursor; strict `mode=recent`; `top` → `foryou` alias | api |
| D4 | Resurfacing write (best-effort, after response) and a prune job | api |
| D5 | `feed:new` socket broadcast on public post create, and `GET /v1/feed/new-count` | api |
| D6 | Sort menu For you / Recent (For you default), dedupe by id, "From earlier" label | app |
| D7 | Refresh (desktop button, pull-to-refresh at mobile widths) and the "New posts" pill (socket + 60s polling fallback) | app |
| D8 | Docs: API feed docs for the new mode, cursor and event | api |
| D9 | Mobile Republic feed: For you / Recent switch, `mode` sent, dedupe, new session on pull-to-refresh, "From earlier" label, New posts pill (realtime + polling), l10n strings | mobile |

## 2. Step-by-Step Implementation Process

### Phase 0: Decisions still open (before code)

Decided by Luwijiiiiiiii on 2026-11-18:

- [x] Resurfacing storage: append table `post_resurfacings` (A).
- [x] Mobile in scope: it sends `mode` like the web app; an omitted `mode` keeps the legacy pinned-first order for older installed builds.
- [x] Production post count unknown: measure on the test database and keep the fallback documented.

### Phase 1: Contracts & Data Schema (api)

1. [ ] `prisma/schema/feed.prisma`: the chosen resurfacing storage. Additive only.
2. [ ] Write the migration, **review the SQL**, and apply it to the local test database only. Then run `pnpm exec prisma generate`.
3. [ ] EXPLAIN the fresh-pool query with no `tab`; add `@@index([createdAt(sort: Desc)])` only if it sorts the table.
4. [ ] Types: `FeedMode = "foryou" | "recent"`, the cursor codec (`v`, `s`, `a`, `o`) with validation, and the `resurfaced` / `isFeatured` response fields.

### Phase 2: Core Server Logic & API Endpoints (api)

1. [ ] `feed-ranking.ts` pure functions, with tests first, using fixed seeds:
   - The same seed gives the same order, and different seeds give different orders.
   - Age decay halves every 24h and never caps.
   - The older-pool boost is ×1.25 per day, capped at ×10.
   - Slot 4, 8, 12… is older and position 1 never is.
   - Pool exhaustion fills from the other pool.
   - Author spread: no two in a row, at most 2 per 10.
   - The featured pick rotates across seeds.
2. [ ] Repository:
   - A light fresh-pool query (400, `createdAt <= anchor`).
   - Light older-pool candidates, with the latest resurfacing at or before the anchor.
   - A full-row fetch by ids, in the given order.
   - Visibility comes from the one shared `where` builder.
3. [ ] Service: the session (seed and anchor on the first page), ranking, the page slice, `nextCursor`, and the resurfacing write after the response.
4. [ ] Recent: strict `createdAt desc` for an explicit `mode=recent`; behaviour for an omitted mode per the Phase 0 decision.
5. [ ] Controller: `mode` (`foryou` | `recent` | `top`→`foryou`); a bad cursor returns 400.
6. [ ] Broadcast `feed:new` `{ tab }` after a public post is created, following the `announcePostCommentsCount` pattern.
7. [ ] Add `GET /v1/feed/new-count?since&tab`, with the route, controller, service and repository, and the same visibility rules.
8. [ ] Add a prune job in `src/jobs/` that keeps each post's latest resurfacing row (option A only).

### Phase 3: Frontend Client & UI Components (app)

Read the relevant guide in `node_modules/next/dist/docs/` first (app `AGENTS.md`).

1. [ ] Feed API client and types: `mode: "foryou" | "recent"`, plus `resurfaced` and `isFeatured`.
2. [ ] `FeedSortMenu`: For you (default) and Recent. Remove Top.
3. [ ] `republic/page.tsx`: For you is the default mode, and flattened pages are de-duplicated by post id.
4. [ ] Refresh drops the cursor (a new session) via query reset: a desktop button, and pull-to-refresh at mobile widths.
5. [ ] "New posts" pill:
   - It subscribes to `feed:new`, or polls `new-count` every 60s while the socket is down and the tab is visible.
   - A click fetches Recent posts newer than the session anchor, prepends them, and scrolls to the top.
   - The For you cursor is untouched, and nothing shifts before the click.
6. [ ] Post card: a "From earlier" label when `resurfaced`, and the Featured treatment when `isFeatured`.

### Phase 3b: Mobile Client (mobile)

1. [ ] `domain/post.dart`: `resurfaced` and `isFeatured` from JSON.
2. [ ] `republic_repository.dart`: send `mode` (`foryou` | `recent`); the saved tab stays unchanged.
3. [ ] `feed_controller.dart`: the mode is part of the provider family/state, `loadMore` de-duplicates by id, and `refresh` drops the cursor (a new session). For you is the default.
4. [ ] `feed_realtime.dart`: a `feed:new` stream provider beside `postCommentsCountProvider`. While signed out or with no socket, poll `new-count` every 60s while the page is visible.
5. [ ] `republic_page.dart`: a For you / Recent switch, and a New posts pill that prepends and scrolls to the top. `RefreshIndicator` already exists and now starts a new session.
6. [ ] `post_card.dart`: a "From earlier" label. All copy goes through ARB files plus `flutter gen-l10n`, and the styling uses theme tokens.

### Phase 4: Automated Verification & Quality Gates

- [ ] API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`. Tests run from PowerShell with an uppercase `C:` path.
- [ ] API integration tests against the test database:
  - A 3-page walk with one seed has no duplicates or skips, including while resurfacings are written between pages.
  - Two sessions give different top-10s.
  - Visibility: no followers-only post from an unfollowed author appears in either pool or in `new-count`.
  - A bad cursor returns 400.
  - Recent is strictly newest-first.
- [ ] App: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build` (routing and data-fetching changes, so all 5).
- [ ] Mobile: `flutter gen-l10n`, `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, the feature isolation scan, and `flutter test` (all 5: substantial change). Tests cover the controller (mode, dedupe, refresh) and the widgets (pill, label).
- [ ] `/code-reviewer` on all three branches.

### Phase 5: Staging Review & Delivery Gate

- [ ] Manual check (Luwijiiiiiiii): load and refresh twice and see a different mix; scroll 3+ pages with no repeats; post from a second account and see the pill appear; click it and the new post is on top; Recent is newest-first; "From earlier" shows on older posts.
- [ ] The same manual check on a phone (mobile).
- [ ] PRs to `staging` (`Closes #308` on the app PR; the api and mobile PRs reference FORHU/fox-passport-republic-app#308, and all three link each other), in PR mode `auto`. Merging is the owner's decision. Check deploy triggers first.

## 3. Acceptance Criteria

From app#308, with how each is verified:

- [ ] Opening or refreshing twice (no new posts) gives a noticeably different mix near the top, and pagination within a session doesn't duplicate or skip posts. *(unit + 3-page integration test + manual)*
- [ ] New posts made while the page is open show up through the "New posts" pill. *(manual, two accounts)*
- [ ] The same Featured post isn't pinned on top forever. *(featured rotation test)*
- [ ] Recent gives a strict newest-first order. *(integration test)*
- [ ] Ranking runs within the query budget: a 400-row fresh window, a light older-pool read, and full rows for the page only. *(EXPLAIN + timing on the test database; production count Pending)*
- [ ] Older posts stay in circulation, and a passed-over post's chance grows ×1.25 per day up to ×10. *(unit test)*
