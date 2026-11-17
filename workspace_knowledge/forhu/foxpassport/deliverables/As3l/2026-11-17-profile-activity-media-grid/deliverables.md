---
title: Republic Activity goes media-first — deliverables
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Republic Activity goes media-first — deliverables

1. [x] Create `fix/profile-activity-media-grid` stacked on `fix/profile-default-activity-tab` (the user's choice), and move #307 to In progress.
2. [x] `src/shared/lib/media.ts` (`isVideoUrl`). Replace the copies in `PostCard`, `ComposePostBox`, `ImageLightbox` and `ChatPanel`. Unit test.
3. [x] `src/shared/components/ui/MediaTile.tsx`. Use it in `PostCard`'s multi-item tiles.
4. [x] `PublicCitizenProfileView.tsx`: media grid first, then text-only posts. Remove the `<img alt="Media">` strip.
5. [x] Extend `PublicCitizenProfileView.test.tsx` with image, video, multi-media and text-only cases.
6. [x] `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.
7. [x] Visual check of `/user/<id>` at 360px, 768px and 1280px, plus the single-video branch in the `/republic?postId=` detail modal. There was no separate screenshot of the feed's multi-item gallery; the `PostCard.media` tests cover it.
8. [x] `/code-reviewer`. Then stop: the user reviews before any commit or PR.
8b. [x] Review follow-up: tiles open `ProfilePostViewer` on the profile, with no redirect. Media is on top, with the description and counts below. Icon-only ◀ ▶ buttons move between posts, and dots move between a post's items. Tests added and the browser check passes.
9. [x] (app#336, linked to #307 under Development, 2026-11-17) When the user says so: commit, push, open the stacked PR (base `fix/profile-default-activity-tab`, `Closes #307`), and link it to #307 under Development (`addCloseIssueReferences`).
