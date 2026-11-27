---
title: Republic post counts for shares, sends, reposts and views (mobile#541)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Republic post counts for shares, sends, reposts and views (mobile#541)

## Status and resume point

- **State:** done (code and automated checks; both PRs waiting for review and merge)
- **Done so far:**
  - Checked against `staging`. Mobile showed only likes and comments, never called `/feed/:id/share` and recorded no views; the API already has all of it (app#303). The developer chose the `visibility_detector` package and two PRs. Issue [mobile#541](https://github.com/FORHU/fox-passport-republic-mobile/issues/541) created, assigned and set to `In progress`. Branch `feat/post-action-counts` created from `origin/staging` (`7bfaca1`) in the worktree `active_workspace/fox-passport-republic-mobile-post-counts`. (eyyannnn, 2026-11-27)
  - PR 1 built:
    - `Post` reads the three counts.
    - `postActivityLine` and the new `compact_count.dart`.
    - `FeedController.updateShareCounts`.
    - `RepublicRepository.trackShare` and `ApiEndpoints.feedShare`.
    - `PostActions.share` raises the repost and send counts and counts a copied link.
    - 3 ARB strings and 9 tests in `test/features/republic/post_action_counts_test.dart`.
    - Analyze clean; republic tests pass (188). (eyyannnn, 2026-11-27)
  - PR 1: full `flutter test` 2016 passed (a first run that failed was overlapping with a second run started by mistake; run alone it passed). Code review added a `context.mounted` check before the send count. Commit `9842d9e`; PR [mobile#543](https://github.com/FORHU/fox-passport-republic-mobile/pull/543) to `staging` (`Part of #541`); CI `build_and_test` passed. (eyyannnn, 2026-11-27)
  - PR 2 built on `feat/post-view-counts` (branched from PR 1's branch, so it includes #543 until that merges; opened against `staging`, not stacked):
    - the `visibility_detector` ^0.4.0+2 dependency
    - `Post.viewsCount` and `ApiEndpoints.feedViews`
    - `RepublicRepository.recordViews`
    - `post_view_tracker.dart`: one queue per signed-in account, sent every 5 seconds, at most 50 ids, never your own posts
    - `FeedController` adds 1 view when the server counts it
    - `PostViewWatcher`: half on screen for 1 second, once
    - `PostCard.onSeen` and the "N views" line, wired into the feed, single post, saved and profile lists
    - `test/flutter_test_config.dart` sets the detector's interval to zero for tests
    - 10 tests in `post_view_counts_test.dart`; analyze clean. (eyyannnn, 2026-11-27)
  - PR 2: full `flutter test` 2025 passed. Code review found a reused list spot would keep "already counted"; fixed with `didUpdateWidget` and a test (republic 198 pass). Commit `bf7a4ac`; PR [mobile#544](https://github.com/FORHU/fox-passport-republic-mobile/pull/544) to `staging` (`Closes #541`; asks to merge #543 first); card moved to `Dev - Done`. (eyyannnn, 2026-11-27)
- **Next steps:**
  1. Review: #543 first, then #544. On merge, close #541 and move it to To QA.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request: none); `fox-passport-republic-mobile`: `feat/post-action-counts` (pushed, PR #543) and `feat/post-view-counts` (same worktree, current, clean, pushed, PR #544).
- **PR mode:** `auto` (visibility: `ready`; project default).
- **Issues:** `fox-passport-republic-mobile#541` (https://github.com/FORHU/fox-passport-republic-mobile/issues/541), board status `Dev - Done`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-27 (PR 1: full suite 2016, CI passed. PR 2: full suite 2025, republic 198 after the last fix; CI `build_and_test` passed on both; not tried on a phone).

## Objective

Show how often a Republic post was reposted, sent and shared, and how many people saw it, as the web does (app#303). The acceptance criteria are the checklist on mobile#541.

## Affected repositories

- `fox-passport-republic-mobile`: the post model, the stats line, share counting and view recording.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-27-post-counts/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-27-post-counts/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-27-post-counts/diagrams.md)

## Requirements

- **In scope:** the share, send, repost and view counts on every post list; counting a copied link; recording views.
- **Out of scope:** an analytics page for authors (optional on app#303); any API change.
