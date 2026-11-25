---
title: Profile Republic Activity interactions Deliverables & Execution Plan
status: completed
updated: 2026-11-25
created_by: Luwijiiiiiiii
updated_by: []
---

# Profile Republic Activity interactions Deliverables & Implementation Plan

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/Luwijiiiiiiii/2026-11-25-profile-activity-interactions/deliverables.md`.
Execution plan for [api#427](https://github.com/FORHU/fox-passport-republic-api/issues/427). Design: [architecture.md](architecture.md).

---

## 1. Deliverables Breakdown

1. **API: emoji reactions on comments.** `CommentLike.type`, migration, `POST /feed/:id/comments/:commentId/reaction`, `myReaction` on comment lists, `/like` kept for mobile.
2. **API: viewer-aware profile posts.** Visibility-filtered posts and count, each with the viewer's reaction, loaded outside the profile cache.
3. **App: interactive Republic Activity.** Reaction button and inline comments (with replies and comment reactions) on profile text cards and in the media viewer, synced through `usePostStatsStore`.
4. **App: reaction button restyle.** No tinted container; only the emoji changes. Small variant for comments.
5. **Tests** for each of the above.

---

## 2. Step-by-Step Implementation Process

- [ ] **Phase 1: Contracts & Data Schema (api)**
  - [ ] `CommentLike.type ReactionType @default(like)` in `prisma/schema/feed.prisma`.
  - [ ] Generate the migration, review the SQL (one `ALTER TABLE ... ADD COLUMN ... DEFAULT 'like' NOT NULL`), `pnpm exec prisma generate`.

- [ ] **Phase 2: Core Server Logic & API Endpoints (api)**
  - [ ] `FeedRepo.setCommentReaction(commentId, userId, type|null)` (mirror of `setReaction`); `toggleCommentLike` routed through it.
  - [ ] `FeedRepo.findComments` returns `myReaction` (and keeps `isLikedByMe`).
  - [ ] `FeedService.setCommentReaction`: comment exists, belongs to the post, post visible; notification on a new reaction using `actorName`.
  - [ ] Controller + route `POST /:id/comments/:commentId/reaction` with Joi validation.
  - [ ] `UsersRepo.findProfilePosts(authorId, viewerId?)` + count; remove `posts` from the cached `findPublicCitizenProfile` select; `UsersSvc.getPublicProfile` merges them.
  - [ ] Tests: comment reaction set/replace/remove and counts; `/like` back-compat; hidden post → 404; comment of another post → 404; profile visibility (signed out, follower, non-follower, author) and `myReaction`.

- [ ] **Phase 3: Frontend Client & UI Components (app)**
  - [ ] `ReactionButton`: drop `activeClass` container styles; add `size` prop.
  - [ ] Feed API client: `setCommentReaction`; `PostComment` type gains `myReaction`.
  - [ ] `CommentSection`: heart → `ReactionButton size="sm"`.
  - [ ] `shared/api/citizen.ts`: profile post gains `myReaction`, `isLikedByMe`.
  - [ ] `PublicCitizenProfileView`: text cards get `ReactionButton` + comment toggle with inline `CommentSection`; counts from `usePostStatsStore`.
  - [ ] `ProfilePostViewer`: same controls under the media.
  - [ ] Signed-out viewers: reacting/commenting goes through `signInThen` like the feed.
  - [ ] Tests: ReactionButton (no tint, emoji swap), CommentSection reactions, profile card reacting and expanding comments.

- [ ] **Phase 4: Automated Verification & Quality Gates**
  - [ ] api: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
  - [ ] app: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.

- [ ] **Phase 5: Staging Review & Delivery Gate**
  - [ ] Manual check by the developer on a local stack (profile ↔ feed sync, mobile `/like` unaffected).
  - [ ] Commit (human author), push, PRs to `staging` in api and app (`Closes #427` on api; app PR references api#427). PR mode `auto`, never merged by the agent.
  - [ ] `gh pr checks` on both PRs; repository owner reviews and merges.

---

## 3. Acceptance Criteria

- [ ] AC-1: On a profile's Republic Activity, a signed-in viewer can react to a post (6 emojis), and the count and their reaction match the feed.
- [ ] AC-2: The comment icon expands comments inside the card; the viewer can comment, reply, edit/delete their own, and react to comments and replies with the 6 emojis.
- [ ] AC-3: Comment reactions made on the profile show on the feed and vice versa (after reload, and live within a session via the store).
- [ ] AC-4: A reacted button shows only the chosen emoji at full colour; no tinted background, border or ring.
- [ ] AC-5: `followers` posts show only to the author and accepted followers; `only_me` posts only to the author; counts match.
- [ ] AC-6: Mobile's comment like (`/like`, `isLikedByMe`) behaves as before.
- [ ] AC-7: All quality gates pass in both repos.
