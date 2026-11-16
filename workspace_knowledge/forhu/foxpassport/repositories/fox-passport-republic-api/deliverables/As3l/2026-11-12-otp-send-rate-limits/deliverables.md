---
title: OTP send rate limits — deliverables
status: active
updated: 2026-11-12
created_by: As3l
updated_by: []
---

# OTP send rate limits — deliverables

1. [x] Split `otpSendRateLimit` into `verificationOtpSendRateLimit` and `resetOtpSendRateLimit` (10/hour per email, 50/hour per IP each).
2. [x] Mount them in `src/app.ts` on send-verification-otp, and on request-password-reset + forget-password/email-otp.
3. [x] 429 message names the wait in minutes.
4. [x] Tests: budget from the exported constants, message wording, verify and reset kept apart.
5. [x] `pnpm validate`, `validate:rbac`, `test` (2054 passed), `build`. Changed files lint clean (repo-wide `prettier/prettier` errors already there).
6. [x] PR #346 to `staging` (Closes #344).
7. [ ] After staging → main and the dev deploy: 11 resends for one email → 429 "try again in N minutes"; a reset for that email still sends.
