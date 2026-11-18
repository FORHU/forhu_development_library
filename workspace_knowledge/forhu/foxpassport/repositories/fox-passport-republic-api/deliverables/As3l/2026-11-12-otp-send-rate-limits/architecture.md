---
title: OTP send rate limits — architecture
status: active
updated: 2026-11-12
created_by: As3l
updated_by: []
---

# OTP send rate limits — architecture

Task: [otp-send-rate-limits](../../../tasks/As3l/otp-send-rate-limits.md) · Issue: [api#344](https://github.com/FORHU/fox-passport-republic-api/issues/344)

## Problem

Two limiters guard the endpoints that email a code:

| Limiter | Where | Before | After |
|---|---|---|---|
| Ours (express-rate-limit, Redis `rl:otp-send:*`) | `src/middleware/rate-limit.middleware.ts`, mounted in `src/app.ts` | One shared bucket for verification resends and password resets: 5/hour per email, 10/hour per IP, successes counted | Two buckets (`otp-send:verify`, `otp-send:reset`), each 10/hour per email and 50/hour per IP |
| Better Auth built-in (on when `NODE_ENV=production`) | emailOTP plugin defaults | 3 per 60s per IP per path | Unchanged: a short burst guard |

The 429 message said "wait a few minutes" for an hour-long window. It now says "try again in N minutes" from `req.rateLimit.resetTime`.

## Collisions

- Redis keys stay under `rl:otp-send:*`, so the test cleanup in `tests/auth.email-verification.spec.ts` and `tests/password-reset-account-check.spec.ts` still matches.
- Login, register and OTP-verify limiters only change their 429 wording. Clients read `message`; no client matches on the old text.
