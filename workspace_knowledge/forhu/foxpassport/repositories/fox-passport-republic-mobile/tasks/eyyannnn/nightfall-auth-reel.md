---
title: Nightfall on the Welcome reel and sign-in screens
status: active
updated: 2026-12-16
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Nightfall on the Welcome reel and sign-in screens

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Built: the reel plays on one moving Nightfall stage. The sign-in shell has a Nightfall top and a light sheet, and the top shrinks with the keyboard. New Log in and Create account copy. Apple button removed. PR mobile#688 opened to `staging`; CI `build_and_test` passed (eyyannnn, 2026-12-16).
  - Local checks on Flutter 3.47.7 all pass: format, analyze, feature isolation, 2508 tests.
  - Sign-in screens now swap without a page transition: Nightfall (one shared clock) and the top stay still, and only the form on the sheet animates. Pushed to #688; 2509 tests pass and CI passed (eyyannnn, 2026-12-16).
- **Next steps:**
  - **Planned for 2026-12-17 (user agreed):** build the canvas multi-step flows on #688, following the canvas boards RegisterStep1, RegisterStep2, VerifyEmail, ForgotPassword, ResetPassword and LoginAfterReset (generator `auth_flows.py`).
    - Create account step 1: social first, then name, email, username, Continue, "Step 1 of 2" bar.
    - Create account step 2: password with a live rules checklist, confirm, terms; the button stays off until every rule is met.
    - Verify: 6 code boxes, paste fills them, resend countdown, "Wrong email?".
    - Forgot: new subtitle, Send code, "Back to log in".
    - Reset: code boxes, rules checklist, ✓ Match on confirm.
    - Log in after a reset: green "Password updated" note with the email filled in.
    - Headers on these screens: small centred fox, left-aligned title (as the canvas).
    - Estimated 60–90 min plus CI.
  - Check on the iPhone.
  - Team lead merges #685 first, then #688 (stacked on it).
  - Add #687 to the board once `gh` has the `project` scope.
- **Working branches:**
  - library: `docs/eyyannnn-foxpassport-workspace` (pull request: none)
  - `fox-passport-republic-mobile`: `feat/nightfall-auth-reel`, built on `feat/launch-animation` (pull request: https://github.com/FORHU/fox-passport-republic-mobile/pull/688)
  - Working tree (local only, never commit on this branch): the Nightfall app icon copied in from `feat/app-icon` so it shows on the iPhone (restore with `git restore android/app/src/main/res/mipmap-* ios/Runner/Assets.xcassets/AppIcon.appiconset`), plus the Xcode Team in `project.pbxproj` and the two `swiftpm` folders.
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-mobile#687` (https://github.com/FORHU/fox-passport-republic-mobile/issues/687). Not on the board yet: the `gh` token lacks the `project` scope (`gh auth refresh -s project`).
- **Blockers and open questions:** none. The multi-step flows are approved and scheduled (see Next steps).
- **Last verified:** 2026-12-16

## Objective

Carry the launch's moving Nightfall gradient onto the Welcome reel and the sign-in screens (design A), and remove Continue with Apple.

## Affected repositories

- `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- [architecture.md](../../deliverables/eyyannnn/2026-12-16-nightfall-auth-reel/architecture.md)
- [deliverables.md](../../deliverables/eyyannnn/2026-12-16-nightfall-auth-reel/deliverables.md)
- [diagrams.md](../../deliverables/eyyannnn/2026-12-16-nightfall-auth-reel/diagrams.md)
