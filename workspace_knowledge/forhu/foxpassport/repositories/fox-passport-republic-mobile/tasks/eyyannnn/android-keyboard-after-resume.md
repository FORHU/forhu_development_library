---
title: Android keyboard not appearing after switching apps (mobile#285)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Android keyboard not appearing after switching apps (mobile#285)

## Status and resume point

- **State:** done in code (PR open; the cause is not confirmed on a phone).
- **Done so far:**
  - Read the lifecycle, focus and Android setup; nothing in `lib/` touches focus or the keyboard on resume. `MainActivity` extends `FlutterFragmentActivity` (Stripe); manifest has `adjustResize`, `singleTop`, `taskAffinity=""` (eyyannnn, 2026-11-18)
  - No phone or emulator available on 2026-11-27; eyyannnn chose to ship the likely fix and leave the confirmation to QA on a phone (eyyannnn, 2026-11-27)
  - `ReleaseFocusOnBackground` at the app root clears focus on `hidden`/`paused`, Android only; `inactive` keeps it. 3 widget tests; `flutter analyze` clean; feature isolation OK (eyyannnn, 2026-11-27)
  - `flutter test` 2010 passed; PR [mobile#557](https://github.com/FORHU/fox-passport-republic-mobile/pull/557) → `staging` (`Closes #285`), linked to #285; card in Dev - Done (eyyannnn, 2026-11-27)
  - CI build_and_test passed on #557 (eyyannnn, 2026-11-27)
- **Next steps:** (1) after merge: card to Merged at staging, remove the worktree; (3) QA reproduces on a phone; if it still fails, see "Not ruled out" in the architecture.
- **Working branches:** mobile: `fix/android-keyboard-after-resume` (worktree `active_workspace/fox-passport-republic-mobile-keyboard`). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#285` (https://github.com/FORHU/fox-passport-republic-mobile/issues/285), board `Dev - Done`.
- **Blockers and open questions:** the cause is not confirmed: not tried on a phone.
- **Last verified:** 2026-11-27

## Objective

Tapping a text field after returning from another app shows the Android keyboard.

## Affected repositories

- `fox-passport-republic-mobile`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-27-android-keyboard-after-resume/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-27-android-keyboard-after-resume/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-27-android-keyboard-after-resume/diagrams.md)
