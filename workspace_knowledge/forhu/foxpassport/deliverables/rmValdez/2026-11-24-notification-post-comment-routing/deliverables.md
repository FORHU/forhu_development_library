# Deliverables: Post and Comment Notification Routing Data

Issue: api#450 (epic api#449). Repository: `fox-passport-republic-api`, branch `feat/notification-post-comment-routing`.

## Phase 1: Target helper
- [ ] Add `src/modules/notifications/feed-notification-target.ts` with `feedTargetMetadata` and `readFeedTarget`.
- [ ] Add `target` to `NotificationDTO` in `user-notification.types.ts`.

## Phase 2: Write side
- [ ] `feed.service.ts`: add `targetType`, and `parentCommentId` where it applies, to `feed:like`, `feed:comment`, `feed:reply`, `feed:mention`, `feed:comment_like`, `feed:repost` and `feed:media_tag`.
- [ ] `feed:comment_like`: also store `postId`.

## Phase 3: Read side
- [ ] `NotificationRepository.findFeedTargets(postIds, commentIds)`: a batched existence lookup.
- [ ] `NotificationService.getForUser`: attach `target` to each notification, with `available` and the backfilled `postId` for old comment-like rows.
- [ ] `NotificationService.create`: include `target` in the socket push.

## Phase 4: Tests and checks
- [ ] Unit spec for the helper and the service resolution (mocked repository).
- [ ] Extend `tests/feed-notifications.integration.test.ts`: post, comment, reply, mention-in-reply and comment-like targets, plus a deleted comment or post giving `available: false` with no error.
- [ ] `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.

## Phase 5: Hand-off
- [ ] Document the `target` contract on api#450 for api#451 (web) and mobile.
- [ ] PR to `staging` with `Closes #450` (PR mode `auto`).
