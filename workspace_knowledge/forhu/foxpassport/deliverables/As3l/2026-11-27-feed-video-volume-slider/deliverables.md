---
title: Feed video volume slider Deliverables
status: active
updated: 2026-11-27
created_by: As3l
updated_by: []
---

# Feed video volume slider Deliverables

## 1. Steps

1. [x] Store: add `volume`/`setVolume` and persist `volume` (`useFeedVideoSound.ts`) (As3l, 2026-11-27).
2. [x] Component: apply the volume, add the vertical hover slider, and the three icon states (`FeedVideo.tsx`), and swallow the click that ends a slider drag over the video (As3l, 2026-11-27).
3. [x] Tests: slider, mute/volume interplay, persistence (`FeedVideo.test.tsx`), drag ending over the tile, bad saved values. `PostCard.media.test.tsx` now finds the tile with `closest(".relative")` (As3l, 2026-11-27).
4. [x] Checks: `pnpm vitest run src/features/republic`, `pnpm type-check`, ESLint on `src/features/republic`, `pnpm validate`, all passed (As3l, 2026-11-27).
5. [ ] Manual browser check (see §3).
6. [ ] Commit, push, and open the PR to `staging` (PR mode `auto`) once verified.

## 2. Files

- `src/features/republic/store/useFeedVideoSound.ts`
- `src/features/republic/components/FeedVideo.tsx`
- `src/features/republic/components/__tests__/FeedVideo.test.tsx`
- `src/features/republic/components/__tests__/PostCard.media.test.tsx` (tile lookup only)

## 3. Acceptance criteria

- [ ] Desktop: hovering or focusing the volume button shows a vertical slider above it, and dragging changes loudness.
- [ ] Dragging to 0 shows the muted icon. Clicking unmute restores the previous level.
- [ ] After a reload the feed starts muted, and unmuting plays at the saved level.
- [ ] Using the slider never opens the full-screen viewer.
- [ ] Touch devices show no slider, and the toggle works as before.
