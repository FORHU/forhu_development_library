# Architecture: Post and Comment Notification Routing Data

## Overview

Implements **api#450 (BE - Implement Post and Comment Notification Routing Data)**, the backend half of epic **api#449**. The frontend half is **api#451**: open the post and scroll to the comment or reply. Every Republic (`feed:*`) notification must carry enough references for a client to open the right post, comment or reply, and must say when that content is gone.

### Current state (API `staging` `180cd0d`)

- `Notification.metadata` is free-form `Json?` written by `src/modules/feed/feed.service.ts`.
- What each type stores today:

  | Type | Metadata today | Gap |
  |---|---|---|
  | `feed:like` | `postId`, `reactorId`, `reaction` | no target kind |
  | `feed:comment` | `postId`, `commentId`, `authorId` | a reply to someone else's comment on your post looks like a top-level comment; no parent |
  | `feed:reply` | `postId`, `commentId`, `authorId` | no `parentCommentId` |
  | `feed:mention` | `postId` (+ `commentId` when in a comment) | no parent when the mention is in a reply |
  | `feed:comment_like` | `commentId`, `likerId` | **no `postId`**, so it can't be routed at all |
  | `feed:repost` | `postId` (original), `repostId`, `reposterId` | no target kind |
  | `feed:media_tag` | `postId` (+ `tagId`, `taggerId`) | no target kind |

- Posts and comments are **hard-deleted** (`prisma.post.delete`, `postComment.delete`, replies cascade), so an old notification can point at content that no longer exists.
- Mobile (`lib/features/notifications/domain/entities/user_notification.dart`) already reads `metadata.postId` and `metadata.commentId` and builds `/republic?postId=…&comments=1`. **Those keys must keep their meaning.**

## Solution

### 1. A single target shape (additive, no migration)

New helper `src/modules/notifications/feed-notification-target.ts` (pure, no DB):

```ts
type FeedTargetType = "post" | "comment" | "reply";
interface FeedNotificationTarget {
  type: FeedTargetType;
  postId: string;
  commentId: string | null;        // the comment or the reply itself
  parentCommentId: string | null;  // set only for replies
  available: boolean;              // false when the post or comment was deleted
}
```

- `feedTargetMetadata({ postId, commentId?, parentCommentId? })` returns the metadata keys the writers spread in: `postId`, `commentId`, `parentCommentId`, `targetType`.
- `readFeedTarget(type, metadata)` turns any stored `feed:*` row into a target, old or new. It returns `null` for non-feed types and for rows without a usable `postId`.

### 2. Write side (`feed.service.ts`)

Every `feed:*` writer spreads `feedTargetMetadata(...)` into its existing metadata. The existing keys stay as they are:

- comment and reply notifications pass `parentCommentId` when the new comment is a reply.
- mentions in a reply pass the parent.
- `feed:comment_like` adds `postId` and the liked comment's `parentId`.

### 3. Read side (`NotificationService.getForUser`)

- After loading the page of notifications, collect the referenced post and comment ids. One batched repository call (`NotificationRepository.findFeedTargets`) returns which posts exist and each existing comment's `{ id, postId, parentId }`.
- Each DTO gains a top-level `target: FeedNotificationTarget | null`. `available = post exists && (no commentId || comment exists)`.
- Old `feed:comment_like` rows have no `postId`, so it is filled in from the comment lookup. If the comment is also gone, the target is `null`, since there is nothing to route to, and that is not an error.
- The socket push from `create()` gets the same `target`, with `available: true` because the content was just written.
- `metadata` is returned unchanged, so existing clients keep working.

## Collision analysis

- **Mobile:** it reads only `metadata.postId` and `metadata.commentId`, and both keep their meaning. It can adopt `target` later.
- **App:** it doesn't route feed notifications yet. api#451 consumes `target`.
- **Schema:** no change. `metadata` stays `Json?`.
- **Layering:** Prisma access goes in `user-notification.repository.ts`, logic in the service, and the pure helper has no imports from business layers (`pnpm validate`).
- **Performance:** at most two extra `findMany` calls with `id IN (…)` per list request (the limit is ≤100), using primary keys.

## Out of scope

- Checking visibility per viewer (a followers-only post the recipient can no longer see). The client still gets a 404 when it opens the post, and api#451 handles that fallback.
- `feed:repost` and `feed:comment_like` messages use `user.email` instead of the person's name. This is noted as a follow-up, not changed here.
