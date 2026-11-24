# Diagrams & Plain-Language Guide: Post and Comment Notification Routing Data

## Plain-English summary

When someone likes, comments on, replies to or mentions you in the Republic feed, you get a notification. Tapping it should take you straight to that post, and to the exact comment or reply. This work makes the server include the "address" of that content in every notification: the post, the comment and, for replies, the comment it answers. It also says whether the content still exists. If the post or comment was deleted, the app can show a friendly "no longer available" message instead of an error.

## Data flow

```mermaid
flowchart LR
    A["Someone comments / replies / likes / mentions"] --> B["FeedService writes notification<br/>metadata + targetType + parentCommentId"]
    B --> C[("notifications table")]
    B --> D["Socket push<br/>target.available = true"]
    C --> E["GET /v1/notifications"]
    E --> F["NotificationService.getForUser<br/>one batched lookup of posts & comments"]
    F --> G["Each item: target {type, postId,<br/>commentId, parentCommentId, available}"]
    G --> H["Web / mobile open the post,<br/>scroll to the comment (api#451)"]
```

## Target by notification type

| Notification | `target.type` | Points to |
|---|---|---|
| Reaction on your post, repost, photo tag, mention in a post | `post` | the post |
| Comment on your post, mention in a comment | `comment` | post + comment |
| Reply to your comment, a reply on your post, mention in a reply, like on a reply | `reply` | post + reply + parent comment |
| Like on your comment | `comment` | post + comment |
| Content deleted | (same) | `available: false` |
