---
title: Republic post action counts, view count, single-image fill — deliverables
status: active
created_by: As3l
updated_by: []
updated: 2026-11-18
---

# Republic post action counts, view count, single-image fill — deliverables

## Phase 1: Schema (api)
- [ ] `feed.prisma`: add `sendsCount`, `repostsCount` and `viewsCount` to `Post`, and add the `PostView` model.
- [ ] Hand-check the migration `add_post_views_and_action_counts`, including the backfill `UPDATE`s, then run `prisma generate`.

## Phase 2: Server logic (api)
- [ ] Repository: `incrementSends`, `incrementReposts`, `recordViews`. Use the summed counters in the "top" score. Add the new fields to every post `select`/`include`.
- [ ] Service: repost uses `incrementReposts`, the conversation send uses `incrementSends`, and add `recordViews`.
- [ ] Route `POST /feed/views` (authenticated, Zod), and a rate limiter on `POST /feed/:id/share`.
- [ ] Tests: `recordViews` (dedupe, author excluded, cap), counter wiring.

## Phase 3: Client (app)
- [ ] Types and API client: new count fields, `recordPostViews`.
- [ ] `formatCount` and `ActionCount` (hidden at 0).
- [ ] Store: new fields and `adjustCount`. Hook up Copy link, Facebook, Send and Repost.
- [ ] `usePostViewTracker`, attached in PostCard.
- [ ] PostCard: views stats row, action bar on one line on narrow screens, blurred fill behind single images.
- [ ] Tests: formatter, store, tracker, PostCard and ReactionButton zero handling.

## Phase 4: Verification
- [ ] api: `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`.
- [ ] app: `pnpm validate`, `lint`, `type-check`, `test` (run from an uppercase `C:\` working directory), `build`.
- [ ] Manual: views go up once per viewer, the author's views don't count, counts update straight away, the bar stays on one line at 360 px, and a narrow photo gets the blurred fill.

## Phase 5: Delivery
- [ ] PRs to `staging` (PR mode `auto`): app `Closes #303`. Section 3 (post insights) is a follow-up, so confirm with the owner before closing.

## Acceptance criteria
- Share, Send and Repost each show their own count. Zero is hidden on all of them.
- Counts update straight away after the viewer acts.
- Views are counted once per logged-in non-author viewer after about 1 s at 50% or more visible, and show as "N views".
- The action bar stays on one line with 4-digit counts on narrow screens.
- A narrow single image has no empty side bars.
