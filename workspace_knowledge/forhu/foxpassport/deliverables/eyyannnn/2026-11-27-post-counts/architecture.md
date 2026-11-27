---
title: Republic post counts (mobile#541), architecture
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Republic post counts (mobile): architecture

Task: [post-counts](../../../repositories/fox-passport-republic-mobile/tasks/eyyannnn/post-counts.md) · Issue: fox-passport-republic-mobile#541 · Web: fox-passport-republic-app#303

## API (already on `staging`, nothing to change)

- Every post returns `sharesCount`, `sendsCount`, `repostsCount` and `viewsCount`. Shares count distinct people who copied the link; sends and reposts are counted on their own.
- `POST /feed/:id/share` counts a share once per person and returns `{counted, sharesCount}`.
- `POST /feed/views {postIds}` (at most 50 ids) records first views by people other than the author and returns the ids it counted.

## PR 1: share, send and repost counts (`feat/post-action-counts`)

- **`Post`:** reads the three counts. `copyWith` can set them.
- **`postActivityLine`** (`post_card.dart`): the stats line, e.g. "3 comments · 2 reposts · 1 sent · 4 shares".
  - The comment count always shows, as before.
  - The other three show only when above 0, in short form via the new `lib/shared/formatting/compact_count.dart` ("1.2K").
  - It's one line, cut short with an ellipsis if needed.
- **`FeedController.updateShareCounts`:** changes one post in the list right away.
- **`PostActions.share`:**
  - A repost adds 1 repost, then refreshes.
  - A send adds the number of chats it went to.
  - Copy link calls `RepublicRepository.trackShare` in the background and shows the server's total. If that fails, nothing is shown.
- The feed, single post, saved and profile lists all use `PostCard` and `PostActions`, so they all get the counts.

## PR 2: views (`feat/post-view-counts`)

- An "N views" label on the post when above 0.
- A shared view tracker using `visibility_detector`, with the same rules as the web's `usePostViewTracker`:
  - a post counts as seen when at least 50% of it is on screen for 1 second
  - one queue for the whole app, sent every 5 seconds, at most 50 ids per call
  - each id sent once per session
  - never for your own posts or when signed out
