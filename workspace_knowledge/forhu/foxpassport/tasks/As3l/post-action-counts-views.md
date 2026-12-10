---
title: Republic post action counts, view count, single-image fill (app#303)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Republic post action counts, view count, single-image fill (app#303)

## Status and resume point

- **State:** done (merged into `staging`: `api#388` (2026-11-18), `app#343` (2026-11-18); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Design Q&A, plan, branches, deliverables (As3l, 2026-11-18)
  - **api:**
    - schema and migration with backfill, checked on the local DB
    - counter split
    - `POST /feed/views`
    - share rate limit
    - Facebook shares counted on upload
    - tests
    - (As3l, 2026-11-18)
  - **app:**
    - stats store counters
    - view tracker
    - counts on every action (hidden at 0), views row
    - blurred single-image fill
    - tests
    - (As3l, 2026-11-18)
  - Automated checks run (see QA outcomes) (As3l, 2026-11-18)
  - Share is now one per user per post:
    - `feed_post_shares` table and `recordShare` (database-enforced)
    - guests copy without counting
    - backfill from known users
    - lime "shared" state on the Share button
    - (As3l, 2026-11-18)
- **Next steps:**
  1. Manual browser check (see Testing requirements).
  2. Owner review and merge (manual). Neither PR closes #303, since section 3 (post insights) is still open.
  3. `/checkpoint`.
- **Pull requests** (opened 2026-11-18, `Open (Awaiting review)`, not merged):
  - api: https://github.com/FORHU/fox-passport-republic-api/pull/388 (commit f1118b6). CI: pass (Lint, Build & Test; Vercel).
  - app: https://github.com/FORHU/fox-passport-republic-app/pull/343 (commit 40c7b227). CI: pass (Lint, Build & Test).
  - Both say `Refs` #303.
- **Working branches:**
  - library: `docs/As3l-foxpassport-workspace` (pull request: none)
  - `fox-passport-republic-api`: `feat/post-action-counts-views`, from `origin/staging` at 95d9578
  - `fox-passport-republic-app`: `feat/post-action-counts-views`, from `origin/staging` at 29c0b153
  - Both committed and pushed to `origin/feat/post-action-counts-views`.
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README.
- **Issues:** `fox-passport-republic-app#303` (https://github.com/FORHU/fox-passport-republic-app/issues/303), board status `In progress`.
- **Blockers and open questions:** none. Section 3 (post insights) is deferred, so #303 stays partly open. Confirm with the owner before closing it.
- **Last verified:** 2026-12-10

## Objective
Show a count on every post action, add a deduplicated view count, and remove the empty side bars around narrow single images.

## Affected repositories
- `fox-passport-republic-api`: schema, migration and backfill, counter split, `POST /feed/views`, share rate limit
- `fox-passport-republic-app`: stats store, view tracker, PostCard counts, stats row, single-image fill

## Deliverables & Architecture Reference
- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-18-post-action-counts-views/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-18-post-action-counts-views/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-18-post-action-counts-views/diagrams.md)

## Requirements
- **In scope:** app#303 sections 1, 2 and Layout. Decisions:
  - **Counters:** three, `sharesCount` (Copy link, Facebook, event page), `sendsCount` and `repostsCount`, with a backfill.
  - **Zeros:** hidden on all actions.
  - **Shares:** one per signed-in user per post, enforced by the `feed_post_shares` primary key. Guests can copy the link but aren't counted. Old anonymous counts were dropped. This replaces the earlier "every time, rate-limited" rule. The rate limit stays.
  - **Views:** logged-in viewers only, once per viewer, author excluded; a repost card counts for the repost and the original.
  - **Display:** views shown in a stats row above the action bar.
  - **Ranking:** the "top" score sums the three counters.
  - **Images:** blurred backdrop behind single images.
- **Out of scope:** section 3 (post insights in settings), and the Flutter mobile app.

## Acceptance criteria
See [deliverables.md](../../deliverables/As3l/2026-11-18-post-action-counts-views/deliverables.md#acceptance-criteria).

## Testing requirements
- **api:** `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`.
- **app:** `pnpm validate`, `lint`, `type-check`, `test` (run from an uppercase `C:\` working directory), `build`.
- **Manual:** feed check at 360 px.

## Dependencies and open questions
The app depends on the api fields and endpoint. Ship both PRs together.

## Implementation notes
See the architecture. The backfill is a single `UPDATE` per counter. Check the table size before running it on production.

## QA outcomes
2026-11-18, local:

**api**
- **`pnpm validate`:** passed.
- **`validate:rbac`:** passed, after adding an allow-list entry for `POST /feed/views`.
- **`pnpm test`:** passed (2409/2409), including 7 new tests in `feed.views-and-counters` and new share-count assertions in `facebook-share.http`.
- **`pnpm build`:** passed.
- **`pnpm lint`:** pre-existing failure. Working-copy CRLF in `booking.controller.ts`, `cancellation-policy.controller.ts` and `venue.controller.ts`, which aren't in the diff; git stores them as LF. Every changed file lints clean.
- **Migration on the local dev DB:** the drift check is empty, and the backfill moved 1 share to 1 repost on the only affected post.

**app**
- **`pnpm validate`, `lint`, `type-check`:** passed.
- **`pnpm build`:** passed on the second run. The first run compiled, then exited 1 on a Next.js security-advisory notice; that upgrade is handled separately on `chore/next-16-4-6-security`.
- **`pnpm test`:** 988/989. The one failure is pre-existing: `permissions.test.ts`, because API `staging` has `rewards:manage` (RR-8) and the app doesn't yet. All 193 republic, messages and shared-lib tests pass.

**Share-once change** (2026-11-18, local):
- **api:**
  - `validate`, `validate:rbac`, `build`: passed. Changed files lint clean.
  - `test`: passed (2420/2420). New tests in `feed.share-once.http.spec.ts`: same-session repeats, 5 simultaneous duplicate requests, a second user, a guest, and `isSharedByMe`. Extended integration tests cover the service-level repeats, concurrency, a hidden post, and Facebook plus copy link by the same user.
  - Migration `unique_post_shares` applied to the local dev and test DBs: no drift, and 0 posts whose `sharesCount` differs from their share rows. The dev DB's 23 anonymous shares on 2 posts were dropped.
- **app:**
  - `validate`, `lint`, `type-check`: passed.
  - `build`: passed on retry (the same Next.js security notice on the first run).
  - `test`: 997/998. The one failure is the known `permissions.test.ts`; all republic tests pass, including repeat copy link, the server's count winning, rollback, no counting for guests, and the lime shared state.

**Manual browser check:** pending.

## Known limitations
- Guest views aren't counted.
- Shares from the native OS share sheet aren't tracked (none exists in the app today).
- The embedded original inside a repost card doesn't show its own counts. `REPOST_SELECT` was left unchanged, since nothing displays them.
- The backfill is one `UPDATE` per counter. Check the `feed_posts` row count on production before deploying.

## Permanent documentation updated
- Project `architecture.md` deliverables index.
