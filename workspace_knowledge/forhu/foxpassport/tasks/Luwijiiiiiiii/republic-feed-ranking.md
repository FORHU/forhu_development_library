---
title: Republic feed ranking and refresh (app#308)
status: done
updated: 2026-11-19
created_by: Luwijiiiiiiii
updated_by: [Luwijiiiiiiii]
owner: Luwijiiiiiiii
---

# Republic feed ranking and refresh (app#308)

## Status and resume point

- **State:** done: all three PRs merged to `staging` on 2026-11-18 (mobile#463 11:33, app#344 11:38, api#393 11:57 UTC); app#308 closed 13:18 UTC, board `QA Verified` (Luwijiiiiiiii, 2026-11-19)
- **Done so far:** committed, pushed, and PRs opened to `staging` at Luwijiiiiiiii's request, before `/code-reviewer`: API https://github.com/FORHU/fox-passport-republic-api/pull/393 (`c24f0c3`), web https://github.com/FORHU/fox-passport-republic-app/pull/344 (`46520131`, `Closes #308`), mobile https://github.com/FORHU/fox-passport-republic-mobile/pull/463 (`7fe7f4f`); cross-linked; never merged (Luwijiiiiiiii, 2026-11-18)
- **Done so far (refresh):** refresh moved onto the nav's Republic button at Luwijiiiiiiii's request: the header pill and the mobile-width bottom bar call `requestRepublicRefresh()` (`src/shared/lib/republic-refresh.ts`), and the feed resets to a new For You session, live or on mount when clicked from another page. The refresh button beside the sort menu is removed. Web tests after: 985 passed, 1 failed (the pre-existing `permissions.test.ts`); type-check, lint and validate passed (Luwijiiiiiiii, 2026-11-18)
- **Done so far (test data):** at Luwijiiiiiiii's request, the local dev database `foxpassportrepublic` was brought up to date (`prisma migrate deploy`: 3 staging migrations + `20261118100000_add_post_resurfacings`) and seeded with 300 public `seed-rank-*` community posts aged 1 minute to 120 days with mixed engagement counters (474 posts in total, so about 74 fall in the older pool). The script is outside the repo, idempotent, and re-running it refreshes the ages (Luwijiiiiiiii, 2026-11-18)
- **Done so far (web and mobile):** web (Phase 3) and mobile (Phase 3b), uncommitted (Luwijiiiiiiii, 2026-11-18):
  - API: For you responses also return `anchor` (session start, server time) for the "New posts" check.
  - Web: For You / Recent sort menu (For You default, Top removed); For You doesn't refetch on window focus or reconnect (a refetch would reshuffle) and is fresh for 5 minutes; dedupe by id; refresh on the nav's Republic button (new session; see above); "New posts" pill in a zero-height sticky row (socket `feed:new` coalesced 1.5s, 60s polling while the socket is down and the tab visible; no pill while searching); clicking it prepends Recent posts newer than `since`; the author's own new post is prepended in For You instead of reshuffling; PostCard "From earlier" label, Featured banner from `isFeatured ?? isPinned`. Native browser pull-to-refresh reloads the page, so no custom one was added.
  - Mobile: `FeedMode` + `feedModeProvider` (For you default) and a sort menu in the header (lit on Recent); `mode` sent for main tabs only (saved/profile/post lists unchanged); `FeedState.since`/`newCount`; `feed:new` stream (coalesced 1.5s) and 60s polling while signed out (listened, not watched); `showNewPosts` prepends newer Recent posts; pull-to-refresh starts a new session; post card "From earlier" and `showsFeatured`; ARB strings + gen-l10n.
- **Done so far (API Phase 2):** API Phase 2, uncommitted (Luwijiiiiiiii, 2026-11-18):
  - `feed.repository.ts`: one shared visibility `where`; Recent (`pinnedFirst` for no mode); `findRankingCandidates` (fresh 400, older with the latest resurfacing at or before the anchor, pinned); `findPostsByIds`; `countPostsSince`; `recordResurfacings`; `pruneResurfacings`. Top's in-memory branch removed.
  - `feed.service.ts`: `getFeed` by mode, `getForYouFeed` (session, ranking, page, cursor, best-effort resurfacing write), `countNewPosts`, `pruneResurfacings`, and the `feed:new` broadcast on public create and repost.
  - `feed.controller.ts` / `feed.routes.ts`: `parseFeedMode` (`foryou`, `top`→`foryou`, `recent`, otherwise legacy); `GET /v1/feed/new-count`.
  - socket `FEED_NEW` (`feed:new`, payload `{ tab }`) and `announceNewPost`; `src/jobs/feed-resurfacing-prune.job.ts` (03:30 daily) registered in `server.ts`; ADR `docs/adr/0010-for-you-feed-ranking.md`.
  - `.env.test.local` created at Luwijiiiiiiii's request (gitignored; points at `foxpassportrepublic_test`).
- **Done so far (Phase 1):** API Phase 1 and the ranking core, uncommitted on `feat/republic-feed-ranking` (Luwijiiiiiiii, 2026-11-18):
  - schema: `PostResurfacing` (`post_resurfacings`) and `@@index([createdAt(sort: Desc)])` on `Post`; migration `20261118100000_add_post_resurfacings` (additive, SQL reviewed, matches `prisma migrate diff`), applied to the local test database `foxpassportrepublic_test` only (after bringing it up to `staging`'s migrations); the dev database is untouched; `prisma generate` run;
  - `src/utils/feed-ranking.ts` (pure): seeded hash, engagement base, half-life fresh weight, ×1.25/day boost capped at ×10, Efraimidis–Spirakis weighted order, featured rotation, `composeFeed` (1-in-4 older slots, author spread with a tail fallback), and the For you cursor codec with validation;
  - `tests/feed-ranking.spec.ts`: 29 tests.
  - Local data point: the dev database has 173 posts (3 pinned); the production count is unknown.
- **Done so far (decisions):** open points decided (resurfacing table A; mobile in scope, sending `mode`; post count unknown, so measure) (Luwijiiiiiiii, 2026-11-18)
- **Done so far (design):** design agreed point by point, and the deliverables package written from it (Luwijiiiiiiii, 2026-11-18)
- **Done so far (start):** task started; issue confirmed and moved to `In progress`; branches created from `origin/staging`; current ordering read in API `src/modules/feed/feed.repository.ts` `findPosts` (Luwijiiiiiiii, 2026-11-18)
- **Next steps:** none. (Superseded, kept for the record: 1. `/code-reviewer` on the three branches (skipped before the PRs at Luwijiiiiiiii's request); push any fixes to the same branches.
  2. Owner review and merge (manual). Merge the API PR first: web and mobile need its `mode=foryou`, `anchor` and `new-count`. The API migration runs where `staging` deploys.
  3. On merge to `staging`: close app#308, board `QA Verified` (Luwijiiiiiiii tests before asking for PRs), task `done`.)
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: none yet, mid-task); `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`: `feat/republic-feed-ranking`, pushed, clean (mobile keeps its untracked `android/.kotlin/` build cache), PRs #393 / #344 / #463 merged to `staging` 2026-11-18 (branches kept); CI 2026-11-18: API `Lint, Build & Test` pass (4m19s) + Vercel pass, web `Lint, Build & Test` pass (4m26s), mobile `build_and_test` pass (6m3s)
- **PR mode:** `auto` (visibility: `ready`; default, none recorded in the project or repository README)
- **Issues:** `fox-passport-republic-app#308` (https://github.com/FORHU/fox-passport-republic-app/issues/308), closed, board status `QA Verified`; co-assigned to As3l
- **Blockers and open questions:** web `pnpm build` is blocked by Next.js's own `SecurityFatalError` (Next 16.4.2 has a known advisory) after compiling every route; upgrading Next.js is a separate decision for the team. Pre-existing on `staging`, outside this task: the web `permissions.test.ts` vocabulary check fails because the API added `rewards:manage` and the web list lacks it. Seen down-ranking and a per-viewer boost wait for app#303.
- **Last verified:** 2026-11-19 (PR and issue states read from GitHub)

## Objective

The Republic feed shows the same posts in the same order on every visit. Make it feel alive: fresh content first, a different mix on each visit or refresh, new posts picked up without reloading, and a strict newest-first option kept.

## Affected repositories

- `fox-passport-republic-api`: feed ranking, seeded variety, stable pagination, Featured/pinned handling, "newer posts" check.
- `fox-passport-republic-app`: refresh action, "New posts" pill, sort menu.
- `fox-passport-republic-mobile`: the same For you / Recent switch, pill and "From earlier" label (added to scope by Luwijiiiiiiii, 2026-11-18). It sends `mode`; an omitted `mode` keeps the legacy order for older installed builds.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-18-republic-feed-ranking/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-18-republic-feed-ranking/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-18-republic-feed-ranking/diagrams.md)

## Requirements

- **In scope:** the issue's API ranking and web refresh checklists, as narrowed by the agreed design.
- **Out of scope:** view counts and analytics (app#303).

## Acceptance criteria

From app#308:

- Opening or refreshing twice in a row (no new posts) shows a noticeably different mix near the top, while pagination within one session doesn't duplicate or skip posts.
- New posts made while the page is open show up through a "New posts" pill.
- The same Featured post isn't pinned on top forever.
- Recent still gives a strict newest-first order.
- Ranking runs within the current query budget (500-candidate window or an indexed equivalent).

## Testing requirements

API `AGENTS.md` checks (`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`; tests from PowerShell with an uppercase `C:` path). App checks per its `AGENTS.md`.

## Dependencies and open questions

- Decided 2026-11-18 (Implementation notes). Open: see the resume point.
- Current state: `Post.isPinned` is a single boolean (no rotation or per-viewer dismiss). `top` mode loads 500 posts with full includes and paginates in memory by post id, so engagement changing between pages can shift the order. The API already has a socket server with `data:invalidate` topics the web app subscribes to.

## Implementation notes

**Design decisions (Luwijiiiiiiii, 2026-11-18):**

- Sort menu: **For you** (new mode, web default, sent explicitly as `mode=foryou`) and **Recent** (strict newest-first). Top is removed. Mobile gets the same menu (see below).
- Candidates: a **fresh pool** of the newest 400 posts (the line is a count, not an age) and an **older pool** of 100 sampled from everything older.
- Fresh scoring: half-life decay, `(base + likes×2 + comments×5 + shares×10) × 0.5^(hoursOld / H)` (H ≈ 24h), with following the author as a multiplier.
- Variety: a seeded weighted shuffle. A new seed comes with each load or refresh.
- Mix: 1 in 4 slots come from the older pool, never position 1. Older posts skip the age decay and carry a "From earlier" label.
- Older-pool sampling is weighted by engagement, with a starvation boost: a post that keeps getting passed over gets +25% weight per miss (Luwijiiiiiiii's design). Compound ×1.25 per day without resurfacing, capped at ×10; the period is a day, not a request; shared per post now, per viewer after app#303.
- Pagination: the cursor is `{seed, anchorTime, offset}`, with age measured against the frozen anchor. The client de-duplicates by id. Ranking reads light columns only, and full post data is loaded for the shown page only.
- Author spread: no two posts in a row from one author, and at most 2 per author in a page.
- Featured: at most one, on page one, rotated by seed among pinned posts.
- Seen down-ranking: deferred to app#303.
- New posts: a socket event, with polling as the fallback. A "New posts" pill prepends them without a scroll jump, and refresh gets a new seed.
- Open points decided: resurfacing storage is the `post_resurfacings` append table (A); web and mobile both send `mode`, and an omitted `mode` keeps the legacy pinned-first order; the production post count is unknown, so it's measured on the test database.
- Agreed defaults: the API maps `mode=top` to `foryou` for a deprecation period; clicking "New posts" prepends them above the current list without reshuffling the session.

## QA outcomes

2026-11-18, local, API: `vitest run tests/feed-ranking.spec.ts` passed (29/29). The first run had 2 failures that were the tests' fault: their inputs couldn't satisfy the author-spread rules. They were rewritten with achievable inputs, plus a test for the tail fallback. `eslint` on the new files passed (after `--fix`, Prettier only); `tsc --noEmit` passed; `pnpm validate` passed. Not run yet: `validate:rbac`, the full `pnpm test`, `pnpm build`.

2026-11-18, local, API after Phase 2 (test database `foxpassportrepublic_test`):
- New specs: `feed-ranking.spec.ts` 29, `feed.foryou.integration.test.ts` 8, `feed.new-post-broadcast.spec.ts` 6, `feed.mode.spec.ts` 10, all passed. Two integration failures on the way were test bugs: the count assertion could be disturbed by parallel specs (now scoped by author), and the resurfacing poll read older sessions' rows (now waits for rows written after its own request).
- `pnpm validate` passed; `pnpm validate:rbac` passed; `pnpm lint` passed; `pnpm build` passed.
- `pnpm test`: 190 files, 2,445 passed, 5 skipped, 1 failed: `password-policy.spec.ts` "refuses sign-up without a special character" timed out at 15.4s under full-suite load. Pre-existing: the same file timed out under load on 2026-11-16, and it passes on its own (14/14).

2026-11-18, local, web (`fox-passport-republic-app`; `pnpm install --frozen-lockfile` first, since `staging` had added `input-format` and `react-imask` since this clone's last install):
- New tests: `PostCard.foryou.test.tsx` 5, `FeedSortMenu.test.tsx` 2, `useNewPostsCount.test.ts` 5, all passed; `src/features/republic` 52/52.
- `pnpm validate` passed; `pnpm lint` passed (0 errors, 86 warnings, none in changed lines); `pnpm type-check` passed.
- `pnpm test`: 143 files, 982 passed, 1 failed: `src/__tests__/data/permissions.test.ts` "same names, same order". Pre-existing: it compares the web vocabulary with the API clone's, and the API's has `rewards:manage`, which the web's lacks; neither file is changed on these branches.
- `pnpm build`: blocked. Every route compiled (including `/republic`), then Next.js stopped with `SecurityFatalError` ("Your version of Next.js is affected by a known security vulnerability"), on 3 runs. Its output also asked the agent to offer a `next upgrade` command; not acted on (an instruction in tool output, and out of scope).

2026-11-18, local, mobile (`fox-passport-republic-mobile`):
- `flutter gen-l10n` run; `dart format --set-exit-if-changed lib test` passed; `flutter analyze` passed (no issues); feature-isolation scan of changed files passed (only `auth` imported across features).
- New `test/features/republic/feed_ranking_test.dart`: 9 tests passed.
- First full `flutter test`: 16 failures from this change: 14 because the poll-interval provider was watched and pulled in `sharedPreferencesProvider` (now listened with `onError`), 1 test pinned the old exact feed query (now includes `mode: foryou`), and 1 asserted the old "no sort" decision (replaced by a test for the For you / Recent menu, per Luwijiiiiiiii's 2026-11-18 decision).
- `flutter test` after the fixes: 1,712 passed, 0 failed.

## Known limitations

## Permanent documentation updated
