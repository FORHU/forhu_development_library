---
title: QA auth validation timing and password length Deliverables & Execution Plan
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# Deliverables and plan

- [x] **Error timing on the five auth forms** (mobile#304, #375, #376): `_submitted` flag, `autovalidateMode` disabled until the first submit.
- [x] **Tests:** four old tests rewritten to the new rule; two new login tests.
- [ ] **Verification:** `flutter analyze` clean and `test/features/auth` 64 passed; full suite, format check and isolation scan running.
- [ ] **#377 password length:** blocked on a decision (API 12, mobile sign-up 16, mobile reset 8; issue asks for 8). Needs API and web changes too if lowered.
- [ ] **#375 and #376:** confirm which screens the screenshots show; only the auth forms were changed.
- [ ] **Delivery:** PR to `staging` (`Closes #304`, `#375`, `#376`; not #377), CI green, ask the owner before merge. Phone check pending.

## Acceptance criteria

- [x] No validation error appears while the user is typing on login, register, forgot password, reset password or verify email.
- [x] The first submit shows every error, and an error clears when the input is corrected.
- [ ] #377: one password rule across registration, login, reset and change, on the API and on mobile.
