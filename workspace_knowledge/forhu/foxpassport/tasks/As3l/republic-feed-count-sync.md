---
title: Keep Republic Feed like and comment counts in sync (BUG-25)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Keep Republic Feed like and comment counts in sync (BUG-25)

## Status and resume point

- **State:** done (merged into `staging`: `app#230` (2026-11-06), `api#249` (2026-11-06); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Investigated root causes and wrote the plan (As3l, 2026-11-05)
  - Linked app#139, moved it to `In progress`, and created the task branches (As3l, 2026-11-05)
  - Implemented the shared counts store and wired it into the app; added viewer likes to the API's `findSavedPosts`; added tests; ran all checks (As3l, 2026-11-05)
  - `/code-reviewer` passed with no blockers; committed, pushed, and opened app PR #230 and API PR #249 to `staging` (As3l, 2026-11-05)
- **Next steps:**
  1. Manual browser check of the reproduction steps in app#139.
  2. Team lead reviews and merges app #230 and API #249 (manual).
  3. When both are merged into `staging`, mark the task `done` and close app#139.
- **Working branches:**
  - library: `docs/As3l-foxpassport-workspace` (pull request: none; mid-task checkpoint)
  - `fox-passport-republic-app`: `fix/republic-feed-count-sync`, PR [#230](https://github.com/FORHU/fox-passport-republic-app/pull/230), Open (Awaiting review)
  - `fox-passport-republic-api`: `fix/republic-feed-count-sync`, PR [#249](https://github.com/FORHU/fox-passport-republic-api/pull/249), Open (Awaiting review)
  - Working trees: clean
  - CI: app #230 `Lint, Build & Test` pass; API #249 `Lint, Build & Test`, `Vercel` and `Vercel Preview Comments` pass
- **Issues:** `fox-passport-republic-app#139` (https://github.com/FORHU/fox-passport-republic-app/issues/139), board status `In progress` (FoxPassport #29) and `In Progress` (Foxpassport-app #18)
- **Blockers and open questions:** None. The PRs await review and must not be merged by an agent.
- **Last verified:** 2026-12-10

## Objective

Like and comment counts must match between the Republic feed card and the post detail modal, and update straight away without a page reload. The API already returns the correct counts.

## Affected repositories

- `fox-passport-republic-app`: shared per-post counts store, `PostCard`, `CommentSection`, feed and saved pages.
- `fox-passport-republic-api`: `findSavedPosts` returns `isLikedByMe` and `myReaction`, like the feed list does.

## Requirements

- **In scope:**
  - Like counts and reaction state agree between card and modal.
  - Comment count goes up right away when a comment is added, and goes down when one is deleted (by 1 + its replies).
  - Feed refetches update cards that are already on screen.
  - The Saved page shows the right liked state.
- **Out of scope:**
  - Mobile: it has no detail modal; it ignores the server's `likesCount` after a like.
  - Content, edit and poll drift between card and modal.

## Acceptance criteria

- Liking on the card shows the same count and state in the detail modal, and the other way round.
- Adding a comment in the modal updates the card's count right away.
- Counts stay correct after switching tabs and coming back, and on `?postId=` deep links, with no reload.
- A liked post on the Saved page shows as liked, and its count doesn't jump.

## Testing requirements

**App:**
- `pnpm validate`, `pnpm lint`, `pnpm type-check` and `pnpm test`.
- New tests for the store and for card/modal sync.

**API:**
- `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test` and `pnpm build`.

**Manual:** the reproduction steps in app#139.

## Dependencies and open questions

None.

## Implementation notes

Root causes:
- `PostCard` copied `likesCount`, `myReaction` and `commentsCount` into `useState` at mount and never re-synced them.
- `PostDetailModal` renders a second, independent `PostCard` from the stale prop object.
- Likes and comments never updated shared state.

The fix: a zustand store keyed by post id, `src/features/republic/store/usePostStatsStore.ts`.
- `seed` fills an entry only if it's missing.
- `syncFromServer` overwrites from fresh fetches, except while a reaction request is in flight.
- The store resets on account change.

## QA outcomes

Run on 2026-11-05 (As3l).

**App:**
- `pnpm validate`: passed.
- `pnpm lint`: passed.
- `pnpm type-check`: passed.
- `pnpm test`: passed, 94 files and 667 tests. This includes the new `usePostStatsStore.test.ts` (9 tests) and `PostCard.sync.test.tsx` (4 tests).
- `pnpm build`: passed.

**API:**
- `pnpm validate`: passed.
- `pnpm validate:rbac`: passed.
- `pnpm test`: passed, 120 files, 1637 passed and 5 skipped. This includes the new `tests/feed.saved-posts.spec.ts` (2 tests).
- `pnpm build`: passed.
- `pnpm lint`: pre-existing failure. All 2298 errors are prettier `Delete ␍`, caused by the CRLF checkout (`core.autocrlf=true`). The touched files lint clean.

**Manual browser check:** pending.

## Known limitations

- Mobile is not changed. See Out of scope.
- Content, edit and poll state are still card-local, so they can still drift between card and modal.
- The plan also mentioned adding `mediaTags` to saved posts. It was left out because it doesn't affect counts.

## Permanent documentation updated

None yet.
