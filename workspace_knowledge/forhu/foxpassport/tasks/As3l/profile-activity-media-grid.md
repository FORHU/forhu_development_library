---
title: Republic Activity goes media-first (app#307)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Republic Activity goes media-first (app#307)

## Status and resume point

- **State:** done (merged into `staging`: `app#336` (2026-11-17), `app#335` (2026-11-17); archived by rmValdez, 2026-12-10)
- **Done so far:** Investigated the bug. Every `mediaUrl` renders as an `<img>`, so videos break, and `isVideoUrl` lives in `features/republic`, out of the profile's reach. Planned the change. Created `fix/profile-activity-media-grid` stacked on `fix/profile-default-activity-tab` (the user's choice) and moved #307 to In progress. (As3l, 2026-11-17)
- **Done so far (cont.):** Implemented the change, uncommitted:
  - New `src/shared/lib/media.ts` (`isVideoUrl`). It replaces the 4 copies in PostCard, ComposePostBox, ImageLightbox and ChatPanel.
  - New `src/shared/components/ui/MediaTile.tsx` (plus `VideoPlayBadge`). PostCard's multi-item gallery tiles use it.
  - The profile Activity tab leads with a 2- or 3-column tile grid and shows text-only posts below it.
  - Tests added. All checks pass, including the visual check, and `/code-reviewer` found no blockers.
  - After the visual check showed the hover counts covering the centered ▶ badge, the profile grid's ▶ moved to the top-right corner, next to the multiple-media icon. (As3l, 2026-11-17)
- **Done so far (cont.):** User review feedback was that clicking a tile redirected to `/republic`. Tiles now open `ProfilePostViewer`, a new modal in `features/user/components/` that keeps the visitor on the profile:
  - The media is on top, and the description and the like and comment counts are below, like TikTok. The counts are display-only (the user's choice).
  - Icon-only ◀ ▶ buttons and the arrow keys step through the posts. A post with several items gets dots.
  - Escape, the X button or a backdrop click closes it.
  - Swipe changes items or posts, and ignores touches that start on the video, so seeking still works.
  - Images sit on zinc-900, so a dark transparent logo stays visible.
  - 6 viewer tests added. All checks pass, and the browser check passes at 360px, 768px and 1280px. (As3l, 2026-11-17)
- **Done so far (cont.):** The user approved.
  - Committed `3fea47ef` and pushed `fix/profile-activity-media-grid`.
  - Opened stacked PR app#336 (https://github.com/FORHU/fox-passport-republic-app/pull/336) with base `fix/profile-default-activity-tab`.
  - Linked it to #307's Development panel with GraphQL `addCloseIssueReferences`. The input is `{issueId, pullRequestIds:[…]}`. Verified: `closingIssuesReferences` = #307.
  - `gh pr checks 336`: no checks yet. CI runs only on PRs into `main` or `staging`. (As3l, 2026-11-17)
- **Next steps:** 1. After #335 merges, retarget #336 to `staging` and run `gh pr checks 336`. 2. Mark done once it merges.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/profile-activity-media-grid` (PR app#336), **stacked on `fix/profile-default-activity-tab`** (app#335, then #334 → … → #330).
- **PR mode:** `manual` for this task (the user reviews the code first). The project default is `auto`. When asked, the PR base is `fix/profile-default-activity-tab`, with `Closes #307`, linked to #307 under Development through `addCloseIssueReferences`. Retarget it to `staging` once #335 merges.
- **Issue:** `fox-passport-republic-app#307` (https://github.com/FORHU/fox-passport-republic-app/issues/307), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

On a passport profile (`/user/[id]`), Republic Activity leads with media: image and video posts appear as a tile grid that renders correctly, and text-only posts stay readable.

## Affected repositories

- `fox-passport-republic-app`:
  - new `src/shared/lib/media.ts` and `src/shared/components/ui/MediaTile.tsx`
  - `src/features/user/components/PublicCitizenProfileView.tsx` and its test
  - `PostCard.tsx`, `ComposePostBox.tsx`, `ImageLightbox.tsx`, `ChatPanel.tsx` (the shared helper replaces their local copies)

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-17-profile-activity-media-grid/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-17-profile-activity-media-grid/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-17-profile-activity-media-grid/diagrams.md)

## Requirements

- **In scope:** the media grid, video detection and the ▶ badge, the multiple-media icon, counts on hover or focus, text-only cards, moving `isVideoUrl` and the media tile into `shared/`.
- **Out of scope:** API changes. The profile endpoint returns the latest 10 posts (`take: 10`), and that stays as it is.

## Acceptance criteria

- [x] Image and video posts render correctly on Republic Activity, with no broken `<img>` for videos. Covered by tests and the visual check: 0 broken images, and the video renders as `<video>`.
- [x] The tab leads with media: tiles are the main element, and text and counts are secondary.
- [x] Videos are clearly marked (▶ in the tile's corner). A tile click opens the post viewer on the profile, with no redirect, where the video autoplays with controls. Verified in the browser.
- [x] Text-only posts still appear and are readable, below the grid.
- [x] The layout works from 360px (2 columns, 162px tiles, no horizontal scroll) to 768px and 1280px (3 columns). Images use `next/image` with `sizes="(max-width: 640px) 50vw, 300px"`.

## Testing requirements

`pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build` (shared lib and UI across features), plus a visual check in the browser.

## Implementation notes

- On Windows, run Vitest from a cwd with an uppercase `C:\`.

## QA outcomes

- `pnpm validate`: passed (2026-11-17)
- `pnpm lint`: passed, 0 errors. The changed files have no warnings; the 87 repo-wide warnings were already there.
- Prettier on the changed files: passed. PostCard's other unformatted lines were already there and were left alone.
- `pnpm type-check`: passed (2026-11-17)
- `pnpm test`: passed, 134 files / 941 tests (2026-11-17, after the viewer follow-up). New: `media.test.ts`, 5 media-grid cases and 6 post-viewer cases in `PublicCitizenProfileView.test.tsx`. `PostCard.media` and `PostCard.facebook` are unchanged and pass.
- Post viewer browser check (Edge, :6001), at 360px, 768px and 1280px:
  - The URL stays `/user/<id>`, and the video autoplays.
  - The counts render below the media.
  - Next post works; Previous is hidden on the first post.
  - Escape closes the viewer, with no page errors.
- `pnpm build`: passed (2026-11-17). Next.js sometimes stops after "Compiled successfully" with a `SecurityFatalError` upgrade notice for the installed Next version; a re-run completes. This is not caused by this change and is noted for the user.
- Visual check (Playwright with system Edge, against the user's dev server on :6001, profile `1f26fab3…` with 1 video, 4 image and 1 text-only post):
  - 360px, 768px and 1280px all pass, with no horizontal scroll, 0 broken images and no page errors.
  - Hover and keyboard focus show the counts, with a lime focus ring.
  - The video tile opens the detail modal.
- `/code-reviewer`: passed, no blockers (2026-11-17)
- CI: N/A until the PR is retargeted to `staging`

## Known limitations

- The profile API returns only the latest 10 posts (`take: 10`). That is unchanged, and out of scope.
- A post with no text and no media (for example a poll) shows a card with an empty body, as it did before this change.
- On touch screens there is no hover, so counts don't show on the tiles. They are in each tile's `aria-label` and in the post viewer.
- The post viewer doesn't move keyboard focus into the dialog or trap it there. Escape and the arrow keys work from anywhere, as in the existing `ImageLightbox`.
- Text-only cards still link to the feed ("View in Feed →"). The viewer covers media posts only.

## Permanent documentation updated

None yet.
