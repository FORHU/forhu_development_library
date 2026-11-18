---
title: Republic Activity goes media-first — architecture
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Republic Activity goes media-first — architecture

Task: [profile-activity-media-grid](../../../tasks/As3l/profile-activity-media-grid.md) · Issue: fox-passport-republic-app#307

## Cause

`src/features/user/components/PublicCitizenProfileView.tsx`, Activity panel, "Attached media preview":

- Every `mediaUrl` renders as a plain `<img alt="Media">` in a 112×80 strip (`w-28 h-20`).
- A video URL (`.mp4/.mov/.webm/.m4v`) can't load in an `<img>`, so video posts show the broken-image icon.
- The feed's `PostCard` checks the extension (`isVideoUrl`) and renders a `<video>` with a ▶ badge. The profile can't import it, because `tools/validate-architecture.mjs` blocks imports from one feature into another (`features/user` → `features/republic`).
- `isVideoUrl` is copied four times: `PostCard`, `ComposePostBox`, `shared/components/ui/ImageLightbox`, `messages/ChatPanel`.
- The API is fine. `users.repository.ts` selects `mediaUrls`, which are full CDN/S3 URLs, and `next.config.mjs` `remotePatterns` already allows those hosts.

## Design

- **`src/shared/lib/media.ts`:** `VIDEO_EXTENSIONS` and `isVideoUrl`, with the same logic as the copies. All four copies import it instead.
- **`src/shared/components/ui/MediaTile.tsx`:** fills a parent that sets the size, cropped with `object-cover`.
  - Video: `<video muted playsInline preload="metadata">`, with the feed's centered `PlayCircle` badge (`showPlayBadge`, default `true`).
  - Image: `next/image` with `fill` and a `sizes` prop.
  - `PostCard`'s multi-item gallery tiles use it. Its single natural-aspect item, `MediaTagOverlay`, `+N` and the lightbox are unchanged.
- **Profile Activity panel:**
  - Posts with media form a square grid that comes first: 2 columns below `sm`, 3 from `sm`.
  - Each tile is a `Link` to `/republic?postId=…`, which opens `PostDetailModal`, where videos play through the lightbox.
  - A `photo_library` icon marks a post with several media.
  - Like and comment counts show on hover or keyboard focus. They are always in the tile's `aria-label`.
  - Text-only posts follow as the existing compact cards, without the media strip. A "Posts" heading shows only when both groups exist.

## Collision analysis

- `PostCard` gallery: covered by `PostCard.media` and `PostCard.facebook` tests, which must pass unchanged.
- `ImageLightbox` and `ChatPanel`: the helper import replaces the local copy, with no behaviour change.
- No route, caching, auth or API impact. The profile is already a client component that fetches with `useQuery`.
- Stacked on `fix/profile-default-activity-tab` (app#335, then #334 → … → #330). #335 changes the same file, but only the default tab and the tab order. This change touches the panel body.
