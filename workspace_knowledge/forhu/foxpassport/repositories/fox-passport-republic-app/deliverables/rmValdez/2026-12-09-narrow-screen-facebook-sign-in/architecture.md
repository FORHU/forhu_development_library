---
title: Narrow-screen Facebook sign-in (app#297) — architecture
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: []
---

# Narrow-screen Facebook sign-in — architecture

## Context

Facebook sign-in already works end to end on `staging`: the API's Better Auth `facebook` provider (dev answers with an OAuth URL for the login app), the desktop `LoginForm` / `SignupForm` buttons, the `/auth/facebook/callback` page, and mobile's browser flow. Only `MobileAuthPage.tsx` (the `/auth` page at phone width) offered Google alone.

## Design

- `MobileAuthPage.tsx`: the Google button's inline style becomes `socialButtonStyle`; a new `FacebookButton` uses it and calls the existing `startSocialSignIn("facebook")`; `SocialButtons` stacks both and takes the same `disabled` flag, used by the login and sign-up views.
- `/auth/facebook/callback`: `?error=access_denied` (what Better Auth 1.7.7 forwards when the person cancels on Facebook's consent screen, `api/routes/callback.mjs:85`) returns home with no toast. Every other error still toasts with its code.

## Collision analysis

- No API, schema, permission, caching or session change. The Google callback gets the same quiet cancel (second commit) for parity.
- Open PRs touching auth: none of the 14 open app PRs (checked 2026-12-09) change `MobileAuthPage.tsx` or the Facebook callback.
