---
title: Narrow-screen Facebook sign-in (app#297) — deliverables
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: []
---

# Narrow-screen Facebook sign-in — deliverables

1. [x] Facebook button on the narrow-screen login and sign-up views, disabled with Google while a request runs.
2. [x] Cancelling at Facebook shows no error toast.
3. [x] Tests: `src/__tests__/auth/mobileAuthSocialButtons.test.tsx` (4), callback cancel test, `invalid_code` keeps the coded message.
4. [x] Checks: type-check, lint (0 errors), validate, targeted and full Vitest; seen on a phone (Realme RMX3231, Chrome) in both views.
5. [x] PR app#505 to `staging` (`Closes #297`). [ ] Owner review and merge.
6. [ ] After release: sign in, and cancel, with a real Facebook account on dev.foxpassport.com at phone width.
