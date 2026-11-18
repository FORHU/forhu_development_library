---
title: QA auth validation timing and password length Architecture
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# Validation errors after submit, and password length: architecture

Issues: mobile#304, #375, #376 (error timing) and #377 (password length). Branch `fix/qa-auth-validation`, from `staging`.

## How it works

- **Error timing.** Each auth form (`login_form`, `register_form`, `forgot_password_page`, `reset_password_page`, `verify_email_page`) had `autovalidateMode: onUserInteraction`, which validates every field as soon as it is touched, so "Enter a valid email" appeared while typing. Now a private `_submitted` flag starts false. `_submit` sets it to true before validating, and the form's `autovalidateMode` is `disabled` until then and `onUserInteraction` after. So nothing shows while typing; the first submit shows every problem; after that an error clears as soon as the input is corrected.
- **Password length (#377).** Three rules disagree today: API `PASSWORD_MIN = 12` plus a special character (`src/utils/password-policy.ts`, shared with the web policy), mobile sign-up `>= 16` (`Validators.signupPassword`), mobile reset `>= 8` (`Validators.resetNewPassword`). The issue wants 8 everywhere.

## How it integrates

- No API change for the timing fix.
- #377 is a policy change across API, web and mobile (the API comment says the policy is kept in step with the web's `passwordPolicy.ts`). Changing mobile alone would make it accept passwords the API refuses, so it needs one decision for all three.

```mermaid
flowchart LR
  A[User types] --> B{Submitted yet?}
  B -- no --> C[No errors shown]
  B -- yes --> D[Errors follow the input, clear when corrected]
  E[Taps submit] --> F[Show every error]
  F --> D
```
