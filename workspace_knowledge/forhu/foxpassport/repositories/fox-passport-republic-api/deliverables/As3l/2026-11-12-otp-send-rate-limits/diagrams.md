---
title: OTP send rate limits — diagrams
status: active
updated: 2026-11-12
created_by: As3l
updated_by: []
---

# OTP send rate limits — diagrams

```mermaid
flowchart LR
  A[Resend verification code] --> V[Verify budget<br/>10 per email / 50 per IP per hour]
  B[Forgot password] --> R[Reset budget<br/>10 per email / 50 per IP per hour]
  V --> BA[Better Auth burst guard<br/>3 per minute per IP]
  R --> BA
  BA --> M[Email sent]
```

**In plain words:** asking for a new verification code no longer uses up the password-reset allowance, each allowance is bigger, and when someone does hit the limit the message tells them how many minutes to wait.
