---
title: Launch animation
status: done
updated: 2026-12-21
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Launch animation

## Status and resume point

- **State:** done (mobile#685 merged into staging 2026-12-17; mobile#684 closed 2026-12-21; closed 2026-12-21)
- **Done so far:**
  - Keyhole reveal designed and approved by the user in the canvas artifact (eyyannnn, 2026-12-16).
  - Built in the app, PR mobile#685 opened to `staging`; CI `build_and_test` passed (eyyannnn, 2026-12-16).
  - Local checks on Flutter 3.47.7 all pass: format, analyze, feature isolation, 2504 tests.
  - Moved from plain coral to the moving Nightfall gradient (shared `lib/shared/widgets/nightfall_background.dart`). The caption now sits in an ink pill near the bottom, and the native launch screens show still Nightfall. Pushed to #685; 2506 tests pass and CI passed (eyyannnn, 2026-12-16).
  - The fox now stays whole through the zoom instead of fading; pushed to #685, CI passed (eyyannnn, 2026-12-16).
- **Next steps:**
  - Check on the iPhone; delete and reinstall to see the Nightfall launch screen.
  - Add #684 to the board once `gh` has the `project` scope.
  - Team lead merges #685.
- **Working branches:**
  - library: `docs/eyyannnn-foxpassport-workspace` (pull request: none)
  - `fox-passport-republic-mobile`: `feat/launch-animation` (pull request: https://github.com/FORHU/fox-passport-republic-mobile/pull/685)
  - Local-only, never committed: the Xcode Team in `project.pbxproj` and the two `swiftpm` folders.
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-mobile#684` (https://github.com/FORHU/fox-passport-republic-mobile/issues/684). Not on the board yet: the `gh` token lacks the `project` scope.
- **Blockers and open questions:**
  - Local Homebrew Flutter 3.50.1 fails many existing tests. Use the CI version, Flutter 3.47.7, which is cloned in the session scratchpad only.
  - Known limitation: if the session check answers after the 10 s message appears, the user still taps Try again.
- **Last verified:** 2026-12-16

## Objective

Open the app with the FoxPassport logo drawing itself on the moving Nightfall gradient, then zoom into its keyhole onto Welcome, Log in or Home, slowing down while loading.

## Affected repositories

- `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-12-16-launch-animation/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-12-16-launch-animation/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-12-16-launch-animation/diagrams.md)

## Requirements

- **In scope:**
  - launch overlay and timings from the canvas
  - startup session check, error and Try again
  - native coral launch screens
- **Out of scope:**
  - Apple sign-in
  - Android adaptive icon
