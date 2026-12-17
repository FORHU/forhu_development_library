---
title: Forgot password: check the code before the new password Architecture
status: active
updated: 2026-12-17
created_by: eyyannnn
updated_by: []
---

# Forgot password: check the code before the new password: architecture

`fox-passport-republic-mobile` (mobile#704, PR #705).

| Change | Where |
|---|---|
| `checkResetCode` endpoint, datasource, repository, controller | `lib/features/auth/` |
| Code step then password step | `reset_password_page.dart`, `forgot_password_page.dart` |
| Strings | `app_en.arb` |
