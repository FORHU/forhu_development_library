---
title: App icon
status: done
updated: 2026-12-21
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# App icon

## Status and resume point

- **State:** done (mobile#683 merged into staging 2026-12-17; mobile#682 closed 2026-12-21; closed 2026-12-21)
- **Done so far:** deep-coral fox icon generated for every iOS and Android size (eyyannnn, 2026-12-16); PR mobile#683 to `staging` opened, CI `build_and_test` passed (eyyannnn, 2026-12-16); icon moved onto the Nightfall gradient, pushed to #683, CI passed (eyyannnn, 2026-12-16)
- **Next steps:** check the icon on a real iPhone; add #682 to the board once `gh` has the `project` scope; team lead reviews and merges #683
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request: none); `fox-passport-republic-mobile`: `feat/app-icon` (pull request: https://github.com/FORHU/fox-passport-republic-mobile/pull/683). Local-only, never committed: the Xcode Team in `project.pbxproj` and the two `swiftpm` folders
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-mobile#682` (https://github.com/FORHU/fox-passport-republic-mobile/issues/682); not on the board yet: the `gh` token lacks the `project` scope
- **Blockers and open questions:** local `flutter test` fails with Flutter 3.50.1 (Homebrew); CI pins 3.47.7 and passes on the same base. `flutter analyze`: 506 infos, no warnings or errors
- **Last verified:** 2026-12-16

## Objective

Replace Flutter's default icon with the FoxPassport logo on iOS and Android.

## Affected repositories

- `fox-passport-republic-mobile`: icon assets only

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-12-16-app-icon/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-12-16-app-icon/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-12-16-app-icon/diagrams.md)

## Requirements

- **In scope:** iOS AppIcon set, Android launcher icons
- **Out of scope:** Android adaptive icon, launch screen and opening animation (planned next)
