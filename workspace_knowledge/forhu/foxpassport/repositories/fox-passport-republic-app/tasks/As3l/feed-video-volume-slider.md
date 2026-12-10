---
title: Feed video volume slider
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Feed video volume slider

## Status and resume point

- **State:** done (merged into `staging`: `app#449` (2026-12-01); archived by rmValdez, 2026-12-10)
- **Done so far:** planned and created the branch from `origin/staging` at `ca780609`. Implemented the store (`volume`, `setVolume`, persisted and validated) and the vertical hover slider in `FeedVideo.tsx`. Ran `/code-reviewer`, which found two problems, both fixed: a drag let go over the video opened the viewer, and a bad saved volume could throw. Tests, type-check, lint and validate passed (As3l, 2026-11-27).
  - Checks re-run and passed; committed `c4060a6d`, pushed, opened [app#449](https://github.com/FORHU/fox-passport-republic-app/pull/449) to `staging` (ready). CI `Lint, Build & Test` passed (4m51s). (As3l, 2026-11-27)
- **Next steps:** 1. Manual browser check (deliverables §3); record it here and on app#449. 2. Lead review and merge of app#449. 3. Mark done.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `feat/feed-video-volume-slider` (pushed, PR app#449)
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README
- **Issues:** none (the developer chose not to create one)
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

The Republic feed's video button only mutes and unmutes, and sound always plays at 100%. This task adds a volume slider on desktop, so the level can be adjusted without opening the full-screen viewer.

## Affected repositories

- `fox-passport-republic-app`: `FeedVideo.tsx`, `useFeedVideoSound.ts`, and their tests.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-27-feed-video-volume-slider/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-27-feed-video-volume-slider/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-27-feed-video-volume-slider/diagrams.md)

## Requirements

- **In scope:** a vertical hover/focus slider on autoplaying feed videos, desktop only. Volume is saved across reloads, mute works YouTube-style, and the icon has three states.
- **Out of scope:** the full-screen viewer (`ImageLightbox`) and a volume control on touch devices.

## Acceptance criteria

See [deliverables.md §3](../../../../deliverables/As3l/2026-11-27-feed-video-volume-slider/deliverables.md).

## Testing requirements

`pnpm test src/features/republic`, `pnpm type-check`, `pnpm lint`, `pnpm validate`. `pnpm build` is skipped because the change is local to one component.

## Dependencies and open questions

None.

## Implementation notes

See [architecture.md](../../../../deliverables/As3l/2026-11-27-feed-video-volume-slider/architecture.md).

## QA outcomes

- `pnpm vitest run src/features/republic`: passed, 121/121 (16 files)
- `pnpm type-check`: passed
- `pnpm exec eslint src/features/republic`: passed
- `pnpm validate`: passed
- Tailwind v4.1.18 compile of `pointer-fine:group-hover/volume:block`, `pointer-fine:group-focus-within/volume:block`, `[writing-mode:vertical-lr]` and `[direction:rtl]`: CSS generated
- `pnpm build`: skipped (change is local to one component and its store)
- CI on app#449 (`Lint, Build & Test`, includes build): passed
- Manual browser check: pending

## Known limitations

- iOS Safari ignores volume set from JavaScript, so there is no slider on touch devices.

## Permanent documentation updated

None yet.
