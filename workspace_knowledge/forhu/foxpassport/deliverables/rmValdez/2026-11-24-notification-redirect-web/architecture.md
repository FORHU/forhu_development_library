# Architecture: Redirect Notifications to the Relevant Post or Comment (Web)

## Overview

Implements **api#451 (FE - Redirect Users to the Relevant Post or Comment When Clicking Notifications)** in `fox-passport-republic-app`, completing epic **api#449**. It consumes the `target` field the API added in api#450 / api#452:

```ts
target: { type: "post" | "comment" | "reply"; postId: string; commentId: string | null;
          parentCommentId: string | null; available: boolean } | null
```

### Current state (app `staging` `a4e32b6e`)

- `src/shared/components/layout/NotificationBell.tsx` (the header dropdown) and `src/features/notifications/components/NotificationListClient.tsx` (`/notifications`) navigate only when `metadata.link` is set. Feed notifications never set it, so **clicking one does nothing**.
- `src/app/republic/page.tsx` already opens `PostDetailModal` from `/republic?postId=`, but:
  - it only reads the URL on first mount, so clicking a notification while already on `/republic` opens nothing;
  - a failed load is only logged with `console.error`, with no message to the user.
- `CommentSection` loads the first page of top-level comments (the API default is 50, with replies nested) and has no way to focus a particular comment.

## Solution

### 1. One link helper (`src/shared/lib/notificationLink.ts`)

`getNotificationLink(n)` returns `{ href, unavailable }`:
- `metadata.link` wins, so existing notification types behave as before.
- Otherwise `target` (or, for a notification without `target`, such as one pushed by an older API, `metadata.postId` / `metadata.commentId` on `feed:*` types) gives `/republic?postId=<id>[&commentId=<id>]`.
- `unavailable` is true when `target.available === false` and there is no comment to fall back from, meaning the post itself is gone.

Both the bell and the list call it. On an unavailable post they show a toast ("This post is no longer available.") instead of navigating. When the comment may be the missing part, they navigate, and the Republic page tells the user if the comment is gone.

### 2. Republic page deep link

- The effect depends on the `postId` and `commentId` search params, so it runs again on each notification click.
- Load failure: a toast ("This post is no longer available."), and the params are cleared.
- Closing the modal removes both `postId` and `commentId`.
- `commentId` is passed down: `PostDetailModal` → `PostCard` (`focusCommentId`) → `CommentSection`.

### 3. Comment focus (`CommentSection`)

- With `focusCommentId`: after the first page, if the comment or reply isn't loaded, fetch the next pages (cursor = last top-level id) until it's found or the comments run out, with a cap of 10 pages.
- Each row gets `id="comment-<id>"`. Once found: `scrollIntoView({ block: "center", behavior: "smooth" })` and a highlight ring for about 3 seconds. Replies are found the same way, since they come nested under their parent.
- Not found: a toast ("That comment is no longer available."). The post stays open as the fallback.

## Collision analysis

- **Layering:** the helper lives in `shared/lib`, so it can be used by the shared bell and the notifications feature without a cross-feature import (`pnpm validate`).
- **Caching:** notifications and the feed are already dynamic, client-fetched data; no cache tags are involved.
- **Auth:** unchanged. The post and comment requests use the existing axios client and session.
- **Mobile app:** out of scope. It already opens `/republic?postId=…&comments=1`, and comment highlighting there can be a follow-up.

## Out of scope

- A standalone post page: the Republic modal is the existing post view.
- Visibility per viewer: a post the viewer can't see fails to load, which shows the same "no longer available" toast.
