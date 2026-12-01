---
title: Feed video volume slider Feature Architecture
status: active
updated: 2026-11-27
created_by: As3l
updated_by: []
---

# Feed video volume slider Feature Architecture

Feature in `fox-passport-republic-app` on branch `feat/feed-video-volume-slider`. No issue is linked (the developer chose not to create one).

## 1. Overview and objective

Republic feed videos autoplay with a round button at the bottom right that only mutes and unmutes. `video.volume` is never set, so sound always plays at 100%, and the only way to change it is the full-screen viewer. The goal is a volume slider on the feed video itself.

## 2. Design decisions

- **UI:** a vertical slider pops up above the existing button.
- **Trigger:** hovering or keyboard focus. Clicking the icon still mutes and unmutes.
- **Devices:** desktop only (Tailwind `pointer-fine`). Touch keeps today's toggle, because iOS ignores volume set from JavaScript.
- **Persistence:** the volume level is saved in localStorage (`feed-video-volume`). `muted` is not saved, so a reload starts muted, as the autoplay policy requires.
- **Mute logic (YouTube-style):** dragging to 0 mutes and keeps the last non-zero level. Dragging above 0 unmutes. Unmuting with the icon restores that level (default 100%).
- **Icon:** `VolumeX` when muted, `Volume1` at 50% or below, `Volume2` above 50%.
- **Out of scope:** the full-screen viewer (`ImageLightbox`).

## 3. How it works

- `src/features/republic/store/useFeedVideoSound.ts` gains `volume` and `setVolume`, wrapped in zustand `persist` with `partialize` set to `{ volume }`. This is the same pattern as `src/shared/store/useMapThemeStore.ts`.
- `src/features/republic/components/FeedVideo.tsx` applies `volume` to the `<video>` in the existing effect, wraps the button in a named `group/volume`, and adds a native `<input type="range">` made vertical with `writing-mode`. CSS alone shows it on hover or focus-within, with no JS state.

## 4. Collision analysis

Two feature files and their tests change. `useFeedVideoAutoplay.ts`, which calls `setMuted(true)` when sound is refused, is unaffected. The open branches `fix/back-button-history-loop` (app#447) and `fix/user-menu-bottom-nav-overlap` (app#448) do not touch these files.
