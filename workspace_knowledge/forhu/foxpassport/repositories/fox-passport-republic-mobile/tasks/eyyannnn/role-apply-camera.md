---
title: Role applications on the phone: honest apply button and camera capture
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Role applications on the phone: honest apply button and camera capture

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in review, not merged. [mobile#438](https://github.com/FORHU/fox-passport-republic-mobile/pull/438) open to `staging` (`Closes #437`), commit `e44848e`; CI `build_and_test` passed. Verified locally: format, gen-l10n, analyze, isolation scan, full `flutter test` 1664 passed. **Not run on a phone**, so the camera, front lens and denied-permission path are unverified on a device.
- **Done so far:** (2026-11-16, after a phone look) a role already Active or Under review opened the sheet with "Apply": it now shows "You already have this role." or "Your application is in review..." with a single Close button, two tests added (full suite not re-run after this change, only `test/features/roles` and `cancel_and_roles_test.dart`: 53 passed, analyze clean); issue [mobile#437](https://github.com/FORHU/fox-passport-republic-mobile/issues/437) created, on board 29 as In progress; branch `fix/role-apply-camera` cut from `origin/staging`; role sheet button fixed; `PhotoCapture` with camera or gallery in `DocumentRow` (front lens for the selfie, plain messages when the camera is refused or missing); iOS camera purpose text widened; tests added. (eyyannnn, 2026-11-16)
- **Next steps:** 1) a real phone check of the camera, the front lens and the denied-permission path; 2) ask the owner before merge; after merge move #437 to To QA.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request: none); `fox-passport-republic-mobile`: `fix/role-apply-camera` (pushed, PR #438; working tree has the old line-ending-only edit to `test/shared/widgets/achievements_row_test.dart` is also in the working tree and is not part of this task, do not stage it).
- **PR mode:** `auto` (ready; default, not overridden).
- **Issues:** `fox-passport-republic-mobile#437`, board `In progress`.
- **Blockers and open questions:** none. Investor stays on the web (decision 2026-11-03, reconfirmed 2026-11-16). The Identity verification page still picks from the gallery only (follow-up).
- **Last verified:** 2026-11-16

## Objective

Make the role application's button honest and let people photograph their documents and take a selfie in the app.

## Affected repositories

- `fox-passport-republic-mobile`: roles pages, `DocumentRow`, shared photo picker, l10n, iOS plist.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-11-16-role-apply-camera/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-11-16-role-apply-camera/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-11-16-role-apply-camera/diagrams.md)

## Requirements

- **In scope:** button label per role; camera or gallery for every document row; front camera for the selfie; plain messages for denied or missing camera; resubmit page too.
- **Out of scope:** Investor in the app, automatic edge detection or cropping, liveness, the Identity verification page.

## Acceptance criteria

See the issue and the deliverables plan.

## Testing requirements

`flutter gen-l10n`, `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, the isolation scan, `flutter test`.

## QA outcomes

- `flutter gen-l10n`: ran, generated files updated. `dart format` (whole repo): 0 changed. `flutter analyze`: no issues. Isolation scan: passed (stale baseline warning for `tickets` is pre-existing). Targeted tests (`test/features/roles`, `cancel_and_roles_test.dart`): 51 passed. Full `flutter test`: 1664 passed, 0 failed, run after the last code change (2026-11-16).
- Camera, front lens and denied permission on a real device: **not done**.
- Changes to existing tests: `role_resubmit_test.dart` now taps "Choose from gallery" and overrides `photoCaptureProvider`; `cancel_and_roles_test.dart` expected "Continue on the web" for Organizer (the bug) and now expects "Apply" for Organizer and "Continue on the web" for Partner Foxer.
