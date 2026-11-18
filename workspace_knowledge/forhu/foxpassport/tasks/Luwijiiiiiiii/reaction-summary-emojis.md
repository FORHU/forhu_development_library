---
title: Facebook-style reaction emojis on Republic posts
status: done
updated: 2026-11-16
created_by: Luwijiiiiiiii
updated_by: [Luwijiiiiiiii]
owner: Luwijiiiiiiii
---

# Facebook-style reaction emojis on Republic posts

## Status and resume point

- **State:** done (both PRs merged to `staging`; tested on a phone by Luwijiiiiiiii before the PRs were opened)
- **Done so far:** found the cause in mobile and the API; opened api#311 and linked it from mobile#381 (Luwijiiiiiiii, 2026-11-11). API: `FeedRepo.findReactionCounts` adds `reactionCounts` to the feed list (including profile posts), single post, and saved posts; spec `tests/feed.reaction-counts.spec.ts`. Mobile: `Post.reactionCounts` / `topReactions`, `ReactionCount.change` in the optimistic update, `ReactionStack` in the summary row; tests in `reactions_media_test.dart`. Opened api#319 and mobile#394 to `staging`; CI passed on both (Luwijiiiiiiii, 2026-11-11). Follow-up commit on both PRs, live comment counts: API `d55b195` emits `post:comments_count {postId, commentsCount}` to every socket after a comment is added or deleted, public posts only (review finding: followers/only-me activity must not reach everyone), spec `tests/feed.comments-count-broadcast.spec.ts`; mobile `0222150` adds `postCommentsCountProvider` (`feed_realtime.dart`), every `FeedController` applies it, and `PostActions` reloads the post after commenting instead of counting locally, test `comment_count_realtime_test.dart` (Luwijiiiiiiii, 2026-11-11). The patch had been left uncommitted in the main clones on `perf/add-missing-db-indexes` (API) and `fix/passport-tab-highlight` (mobile); it was moved onto the PR branches, and a backup stash remains in each clone (`backup: realtime comment count patch ...`). mobile#394 and api#319 merged to `staging` by rmValdez on 2026-11-11; api#311 closed and moved to `QA Verified`, because Luwijiiiiiiii tests every change before asking for a PR (Luwijiiiiiiii, 2026-11-16).
- **Next steps:**
  1. Optional cleanup: drop the backup stashes (API and mobile clones, `stash@{0}`, `backup: realtime comment count patch ...`); the patch is merged.
  2. mobile#381 (assigned to eyyannnn) is still open, `In progress`, though mobile#394 is merged: ask eyyannnn whether to close it.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: none); `fox-passport-republic-api`: `fix/reaction-summary-emojis` (PR #319, https://github.com/FORHU/fox-passport-republic-api/pull/319); `fox-passport-republic-mobile`: `fix/reaction-summary-emojis` (PR #394, https://github.com/FORHU/fox-passport-republic-mobile/pull/394). Both PRs merged; the clones have since moved to `feat/facebook-sign-in`. The earlier `*-reactions` worktrees no longer exist.
- **PR mode:** `auto` (default; none recorded)
- **Issues:** `fox-passport-republic-api#311` (https://github.com/FORHU/fox-passport-republic-api/issues/311) closed (merged to staging), board `QA Verified`; `fox-passport-republic-mobile#381` (https://github.com/FORHU/fox-passport-republic-mobile/issues/381), board `In progress`
- **Blockers and open questions:** The live comment counts are a scope addition to the reaction PRs; reviewers may want them split. Windows: run API tests from PowerShell with an uppercase `C:` path, because `vi.mock` doesn't apply when the path is `c:/...` from Git Bash. The worktrees got copies of the gitignored `.env` (API) and `.env.dev`/`.env.prod` (mobile). mobile#381 is assigned to eyyannnn (opened by yzaBellaSP); check with them about the mobile PR.
- **Last verified:** 2026-11-16 (PR and issue states; the clones are now on `feat/facebook-sign-in`)

## Objective

A post's reaction summary row shows one icon only. It shows the viewer's own reaction emoji, or the heart for no reaction and for 👍 Like, so a Like appears as ❤️ +1. It should show the distinct reaction types the post received, highest count first and overlapping (Facebook-style), next to the total.

## Affected repositories

- `fox-passport-republic-api`: send per-type counts with each post; announce public posts' comment counts over the socket.
- `fox-passport-republic-mobile`: render the stacked emojis and keep them in sync on react; apply live comment counts.

## Requirements

- **In scope:** `reactionCounts: [{type, count}]` (count descending) on feed list, single post, saved posts, and profile posts; mobile summary row showing up to 3 emojis; optimistic per-type updates; a fallback to the viewer's own reaction when the field is missing.
- **Out of scope:** the reactions breakdown sheet; the web app.

## Acceptance criteria

- The counts add up to `likesCount`; a post with no reactions returns `[]`.
- Reacting 👍 on a post with only ❤️ shows 👍❤️ (ordered by count) and the total goes up by 1. Changing a reaction moves one count from the old type to the new one; removing it takes one away.

## Testing requirements

- API: `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`.
- Mobile: `dart format`, `flutter analyze`, `flutter test`.

## Implementation notes

- Cause, mobile: `post_card.dart` summary row (emoji only for the viewer's non-like reaction, otherwise `Icons.favorite_rounded`).
- Cause, API: `feed.repository.ts` maps only `myReaction` and `likesCount`; the per-type breakdown exists only in `getReactionBreakdown` (`GET /feed/:id/reactions`).

## QA outcomes

2026-11-11, before the phone check:
- API: `pnpm validate` passed; `validate:rbac` passed; `lint` passed; `build` passed. `test`: 1697 passed, 9 failed, 222 skipped. All 32 failing files are database-backed and blocked by a missing local `foxpassportrepublic_test` database; none involve the feed. The targeted feed specs pass (13/13 with `achievements.spec.ts`).
- Mobile: `dart format` made no changes; `flutter analyze` found no issues; `flutter test` passed all 1617 tests.
2026-11-11, live comment-count follow-up:
- API: `build` and `lint` passed; prettier clean on touched files; `test`: same 32 DB-backed files fail on the missing local `foxpassportrepublic_test` database (unrelated); feed and socket specs pass (18/18 across `feed.comments-count-broadcast`, `feed.reaction-counts`, `feed.saved-posts`, `socket-ticket`).
- Mobile: `dart format` made no changes; `flutter analyze` found no issues; `flutter test` passed all 1619 tests.
- Phone check: pending.

## Known limitations

Pending.

## Permanent documentation updated

None yet.
