---
title: QA bugs: validation errors only after submit (#304, #375, #376) and password length (#377)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# QA bugs: validation errors only after submit, and password length

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in review, not merged. [mobile#440](https://github.com/FORHU/fox-passport-republic-mobile/pull/440) open to `staging` (commit `9f0d9b2`): closes #304, #375, #376; part of #377. Verified locally: format, analyze, isolation scan, full `flutter test` 1657 passed. Not run on a phone.
- **Done so far:** (2026-11-16) the five auth forms (login, register, forgot password, reset password, verify email) show no errors while typing: a `_submitted` flag, `autovalidateMode` disabled until the first submit and `onUserInteraction` after. **#377 decided by the developer ("use the standard") and read as the existing policy, 12:** mobile now has one password policy matching the API and the web (`staging` `PASSWORD_MIN = 12`): 12 to 128 characters, upper, lower, digit and a special character (any non-letter, non-digit, non-whitespace); sign-up, change and reset share it; empty reads "Password is required" / "New password is required". Mobile had been 16 on sign-up and 8 on reset. The web-parity fixture was regenerated against the web's current `staging` schema for the two password rules only. (eyyannnn, 2026-11-16)
- **Next steps:** 1) ask the owner before merging #440; after merge move #304, #375, #376 to To QA and close them; 2) confirm with the developer whether "the standard" meant 12 (what was done) or 8 (what the issue asks, which also needs the API and web lowered); 3) a separate task to re-sync the other web-parity vectors that drifted (names, emails, usernames, confirm fields).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request: none); `fox-passport-republic-mobile`: `fix/qa-auth-validation` (pushed, PR #440, clean).
- **PR mode:** `auto` (ready; default, not overridden).
- **Issues:** `fox-passport-republic-mobile#304`, `#375`, `#376`, `#377`, board `In progress`.
- **Blockers and open questions:** #377 is "part of", not "closes": the issue asks for 8, the work set 12. #375 and #376's screenshot is the register screen (covered). The web's other validation messages have drifted from the mobile validators (pre-existing, out of scope).
- **Last verified:** 2026-11-16

## Objective

Stop showing validation errors while the user is still typing, and make the password rule one policy that matches the API and the web.

## Affected repositories

- `fox-passport-republic-mobile`: auth forms, validators, tests and the parity fixture.
- `fox-passport-republic-api`: no change (already 12).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-11-16-qa-auth-validation/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-11-16-qa-auth-validation/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-11-16-qa-auth-validation/diagrams.md)

## Requirements

- **In scope:** error timing on the five auth forms; one password policy.
- **Out of scope:** the other mobile To-Do bugs; re-syncing the non-password web-parity vectors.

## Acceptance criteria

See the issues.

## Testing requirements

`flutter gen-l10n` (if strings change), `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, the isolation scan, `flutter test`.

## QA outcomes

- `dart format` (whole repo): 0 changed. `flutter analyze`: no issues. Isolation scan: passed. Full `flutter test`: 1657 passed, 0 failed (2026-11-16).
- Not run on a phone.
