---
title: Profile Republic Activity interactions Feature Architecture
status: completed
updated: 2026-11-25
created_by: Luwijiiiiiiii
updated_by: []
---

# Profile Republic Activity interactions Feature Architecture

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/Luwijiiiiiiii/2026-11-25-profile-activity-interactions/architecture.md`.
Technical design for [api#427](https://github.com/FORHU/fox-passport-republic-api/issues/427): react, comment, reply and react to comments from a profile's Republic Activity tab.

---

## 1. Feature Overview & Objectives

- **Purpose:** The Republic Activity tab on a profile (`PublicCitizenProfileView`) shows each post's reaction and comment counts but they are read-only; users must open the feed to interact. The issue asks for the full feed interaction set on the profile, kept in sync with the feed.
- **Decisions agreed with the developer (2026-11-25):**
  1. Comments open **inline inside the activity card** (not a modal).
  2. Comments take the **same six emoji reactions** as posts (like, love, haha, wow, sad, angry), replacing the heart-only comment like, on the feed as well as the profile.
  3. Profile posts respect **post visibility** for the viewer (fixes an existing leak, see §6).
  4. `ReactionButton` loses its washed-out tinted container when reacted; **only the emoji changes**.
- **Scope:** `fox-passport-republic-api` (schema, feed comments, users public profile) and `fox-passport-republic-app` (profile view, media viewer, comment section, reaction button). Mobile is not changed but must keep working (§3).

---

## 2. How The New Feature Works

### Domain model

- `CommentLike` gains `type ReactionType @default(like)`, mirroring `PostLike`: one reaction per user per comment; re-reacting with another emoji replaces the row. `PostComment.likesCount` stays the total reaction count.
- Existing rows become `like` through the column default; no backfill needed.

### API

- **New:** `POST /feed/:id/comments/:commentId/reaction` with body `{ type: ReactionType | null }` → `{ reaction, likesCount, liked }`. Same validation as the post reaction route. Checks that the comment belongs to `:id` and that the viewer can see the post (`FeedRepo.findPostById`).
- **Kept:** `POST /feed/:id/comments/:commentId/like` (mobile uses it) toggles the `like` reaction: no reaction → `like`; any reaction → none. Response stays `{ liked, likesCount }`.
- **Comment lists** (`GET /feed/:id/comments`) add `myReaction` next to the existing `isLikedByMe`, for comments and replies.
- **Public profile** (`GET /users/profile/:id`, `/users/:id/public`, `/users/foxers/:id` if it shares the service): posts are no longer part of the per-profile cache entry. `UsersSvc.getPublicProfile` loads them per viewer: visibility-filtered (public; plus `followers` when the viewer has an accepted follow; everything when the viewer is the author) and each post carries `myReaction` / `isLikedByMe`. `_count.posts` is computed with the same filter.
- **Notification** for a comment reaction uses the actor's display name (`actorName`), not their email, and carries `reaction` in metadata. Type stays `feed:comment_like` so existing notification links keep working.

### App

- `ReactionButton`: reacted state renders the reaction's emoji at full colour with no background, border, ring or text tint; unreacted state keeps the greyed 👍. Gains a `size="sm"` variant for comments.
- `CommentSection`: the heart-like becomes `ReactionButton size="sm"` calling the new endpoint; seeded from `myReaction` (fallback `isLikedByMe ? "like" : null`).
- `PublicCitizenProfileView` (text posts) and `ProfilePostViewer` (media posts): the static heart and comment counts become a `ReactionButton` and a comment toggle; the toggle expands `CommentSection` inside the card. Counts are read from and written to `usePostStatsStore`, seeded from the profile payload, so the feed and the profile show the same numbers in one session.
- **Live across accounts (added 2026-11-25):** socket events, public posts only, numbers only (never who acted or with what):
  - `feed:new` `{ tab, authorId }` (was `{ tab }`): an open profile whose id is `authorId` refetches.
  - `post:comments_count` `{ postId, commentsCount }` (existing, previously unused by the app) and new `post:reactions_count` `{ postId, likesCount }`: applied to `usePostStatsStore` through one ref-counted subscription started by `usePostStats`, so feed cards, the detail modal and profile cards all update. A post with the viewer's own reaction in flight is skipped.
  - New `comment:reactions_count` `{ postId, commentId, likesCount }`: an open `CommentSection` patches that row. A `post:comments_count` that doesn't match the comments shown triggers a debounced refetch of the list (new comments, replies, deletes).
  - Followers-only and only-me posts are never announced (every socket receives these events); they update on mount and focus as before. The socket connects only for signed-in users.
- **Freshness (added 2026-11-25):** the profile query (`["publicCitizenProfile", id]`) is live: `staleTime: 0`, refetched on every mount and on window focus. Before, it was kept 2 minutes on the client (and posts 120 s on the server), so a post made in the Republic didn't show on the passport until a manual refresh.

---

## 3. How It Collides & Integrates With The Project

- **Affected layers:** Prisma schema + migration (`feed.prisma`); feed repository/service/controller/routes; users repository/service; app `features/republic` components and store, `features/user` components, `shared/api/citizen.ts` types, feed API client.
- **Shared state:** `usePostStatsStore` already reconciles feed cards and the detail modal; profile cards join the same store keyed by post id. Socket `post:comments_count` keeps updating counts.
- **Mobile compatibility:** mobile (`comments_sheet.dart`, `republic_repository.dart`, `citizen_profile.dart`) calls `/comments/:commentId/like` and reads `isLikedByMe`/`liked`. Both stay. New fields are additive. A comment reacted with a non-like emoji on web shows as "liked" on mobile, which is the right fallback.
- **Cache:** `userCache` key `publicProfile:<idOrUsername>` is per profile, not per viewer, so viewer-dependent posts must be fetched after the cache. This adds one uncached query (≤10 posts + the viewer's reactions + one follow lookup) per profile view.
- **Risks:**
  - Changing `toggleCommentLike` semantics for a user who reacted with a non-like emoji: toggling removes it. Accepted; matches the post button's plain-click behaviour.
  - Profile post count drops for viewers who can't see some posts. Intended.
- **Boundaries:** repository code stays Prisma-only; users service may call the users repository only (visibility filter re-implemented there with the same rules as `FeedRepo.buildFeedWhere`/`canView`, or exposed from `FeedRepo` if `pnpm validate` allows cross-module repository imports).

---

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart TD
  subgraph App["fox-passport-republic-app"]
    Profile["PublicCitizenProfileView / ProfilePostViewer"]
    RB["ReactionButton"]
    CS["CommentSection"]
    Store["usePostStatsStore"]
    Profile --> RB
    Profile -->|"comment toggle"| CS
    CS -->|"size=sm"| RB
    RB <--> Store
    CS -->|"count +/-"| Store
  end

  subgraph API["fox-passport-republic-api"]
    UsersSvc["UsersSvc.getPublicProfile"]
    FeedCtl["Feed routes / controller"]
    FeedSvc["FeedService"]
    UsersSvc -->|"cached profile + per-viewer posts"| UsersRepo["UsersRepo"]
    FeedCtl --> FeedSvc --> FeedRepo["FeedRepo"]
  end

  DB[("Postgres: feed_posts, feed_post_likes, feed_post_comments, feed_post_comment_likes (+type)")]

  Profile -->|"GET /users/profile/:id"| UsersSvc
  RB -->|"POST /feed/:id/reaction"| FeedCtl
  CS -->|"GET/POST comments, POST .../reaction"| FeedCtl
  UsersRepo --> DB
  FeedRepo --> DB
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  autonumber
  actor U as Viewer
  participant P as Profile card
  participant C as CommentSection
  participant API as API
  participant DB as Postgres

  U->>P: Opens a profile
  P->>API: GET /users/profile/:id (session cookie)
  API->>DB: cached profile + visible posts with viewer's reaction
  API-->>P: posts[ myReaction, likesCount, commentsCount ]
  U->>P: Reacts 😂 on a post
  P->>API: POST /feed/:postId/reaction {type: "haha"}
  API-->>P: {reaction, likesCount} → store
  U->>P: Clicks comment icon
  P->>C: expand inline
  C->>API: GET /feed/:postId/comments
  U->>C: Reacts ❤️ on a reply
  C->>API: POST /feed/:postId/comments/:commentId/reaction {type: "love"}
  API->>DB: upsert feed_post_comment_likes(type)
  API-->>C: {reaction, likesCount, liked}
```

---

## 5. Data Contracts & Interfaces

```typescript
// POST /feed/:id/comments/:commentId/reaction
type CommentReactionBody = { type: ReactionType | null };
type CommentReactionResult = {
  reaction: ReactionType | null;
  likesCount: number;
  liked: boolean; // = reaction !== null, for parity with /like
};

// GET /feed/:id/comments — each comment and reply
interface PostComment {
  // ...existing fields
  likesCount: number;
  isLikedByMe: boolean; // kept for mobile
  myReaction: ReactionType | null; // new
}

// GET /users/profile/:id — each item of posts[]
interface ProfilePost {
  // ...existing fields
  isLikedByMe: boolean; // new
  myReaction: ReactionType | null; // new
}
```

---

## 6. Security, Permissions & Access Control

- **Visibility leak fixed:** today the profile query selects every non-archived post regardless of `visibility`, so `followers` and `only_me` posts appear on the profile to anyone, including signed-out visitors. After this change the profile applies the same rule as the feed (`canView`).
- **Comment reactions** require a session (`authenticate`) and a post the viewer can see; reacting on a comment of a hidden post is a 404, as for post reactions. The comment must belong to the post in the URL.
- **Email leak fixed:** the comment-like notification message used `user.email`; it now uses the display name.
- No new permissions; routes follow the existing ownership-free feed interaction pattern (allowed by `validate:rbac` baseline).
