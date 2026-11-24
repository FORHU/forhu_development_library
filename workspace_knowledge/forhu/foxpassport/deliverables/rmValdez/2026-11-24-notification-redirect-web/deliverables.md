# Deliverables: Redirect Notifications to the Relevant Post or Comment (Web)

Issue: api#451 (epic api#449). Repository: `fox-passport-republic-app`, branch `feat/notification-post-comment-routing`. Depends on api#450 (merged into API `staging`).

## Phase 1: Link helper
- [ ] Add `target` to `src/shared/types/notification.ts`.
- [ ] Add `src/shared/lib/notificationLink.ts` (`getNotificationLink`) with unit tests.

## Phase 2: Click handling
- [ ] `NotificationBell.tsx` and `NotificationListClient.tsx`: navigate with the helper; toast when the post is unavailable; show the chevron and pointer for routable items.

## Phase 3: Republic deep link
- [ ] `src/app/republic/page.tsx`: react to `postId` and `commentId` changes; toast and clear on a failed load; closing clears both params.
- [ ] Pass `focusCommentId` through `PostDetailModal` → `PostCard` → `CommentSection`.

## Phase 4: Comment focus
- [ ] `CommentSection`: page until the target is found (cap 10); `id="comment-<id>"`; scroll to center; highlight for about 3 seconds; toast when not found.
- [ ] Component tests for finding a comment on the first page, finding one on a later page, and a missing comment.

## Phase 5: Checks and hand-off
- [ ] `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.
- [ ] PR to `staging` (`Closes FORHU/fox-passport-republic-api#451`, PR mode `auto`).
