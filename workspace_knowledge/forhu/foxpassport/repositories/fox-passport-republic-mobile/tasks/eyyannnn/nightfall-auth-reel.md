---
title: Nightfall on the Welcome reel and sign-in screens
status: done
updated: 2026-12-21
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Nightfall on the Welcome reel and sign-in screens

## Status and resume point

- **State:** done (mobile#688 merged into staging 2026-12-17; mobile#687 closed 2026-12-21; closed 2026-12-21)
- **Done so far:**
  - Multi-step flows built to the canvas (eyyannnn, 2026-12-17):
    - Create account in 2 steps (social first, then details; then a password with a live rules checklist, ✓ Match, and terms; the button stays off until every rule is met).
    - Verify with 6 code boxes and "Wrong email?".
    - Forgot with "Back to log in"; Reset with code boxes, the checklist, ✓ Match and Resend.
    - Log in after a reset shows a green note with the email filled in.
    - Flow screens use the canvas header (back square, small fox, left-aligned title); Log in keeps design A.
    - Fields have labels above them.
    - Step 1 now uses the API's username rule (3–30 letters, numbers, dots, underscores).
    - Pushed to #688 (`078ccea`); 2513 tests pass on Flutter 3.47.7; CI passed.
    - Verify opens with the resend countdown (0:30, m:ss), since the API emails a code on sign-up and on a refused log-in. Pushed (`e7333af`); 2515 tests pass; CI passed.
  - Built: the reel plays on one moving Nightfall stage. The sign-in shell has a Nightfall top and a light sheet, and the top shrinks with the keyboard. New Log in and Create account copy. Apple button removed. PR mobile#688 opened to `staging`; CI `build_and_test` passed (eyyannnn, 2026-12-16).
  - Local checks on Flutter 3.47.7 all pass: format, analyze, feature isolation, 2508 tests.
  - Sign-in screens now swap without a page transition: Nightfall (one shared clock) and the top stay still, and only the form on the sheet animates. Pushed to #688; 2509 tests pass and CI passed (eyyannnn, 2026-12-16).
- **Next steps:**
  - Check the launch, the reel and all sign-in flows on the iPhone.
  - Team lead merges #685 first, then #688 (stacked on it).
  - Add #687 to the board once `gh` has the `project` scope.
- **Working branches:**
  - library: `docs/eyyannnn-foxpassport-workspace` (pull request: none)
  - `fox-passport-republic-mobile`: `feat/nightfall-auth-reel`, built on `feat/launch-animation` (pull request: https://github.com/FORHU/fox-passport-republic-mobile/pull/688)
  - Working tree (local only, never commit on this branch): the Nightfall app icon copied in from `feat/app-icon` so it shows on the iPhone (restore with `git restore android/app/src/main/res/mipmap-* ios/Runner/Assets.xcassets/AppIcon.appiconset`), plus the Xcode Team in `project.pbxproj` and the two `swiftpm` folders.
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-mobile#687` (https://github.com/FORHU/fox-passport-republic-mobile/issues/687). Not on the board yet: the `gh` token lacks the `project` scope (`gh auth refresh -s project`).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-17

## Objective

Carry the launch's moving Nightfall gradient onto the Welcome reel and the sign-in screens (design A), and remove Continue with Apple.

## Affected repositories

- `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- [architecture.md](../../deliverables/eyyannnn/2026-12-16-nightfall-auth-reel/architecture.md)
- [deliverables.md](../../deliverables/eyyannnn/2026-12-16-nightfall-auth-reel/deliverables.md)
- [diagrams.md](../../deliverables/eyyannnn/2026-12-16-nightfall-auth-reel/diagrams.md)
