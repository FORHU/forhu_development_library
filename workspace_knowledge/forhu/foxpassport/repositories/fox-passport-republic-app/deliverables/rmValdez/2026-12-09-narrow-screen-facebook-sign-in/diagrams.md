---
title: Narrow-screen Facebook sign-in (app#297) — diagrams
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: []
---

# Narrow-screen Facebook sign-in — diagrams

In plain words: on a phone, the sign-in page now offers "Continue with Facebook" under "Continue with Google". If someone changes their mind on Facebook's screen, they come back without an error message.

```mermaid
flowchart LR
  A[Phone /auth page] -->|Continue with Facebook| B[API: Better Auth]
  B --> C[Facebook consent]
  C -->|Allow| D[/auth/facebook/callback/]
  C -->|Cancel: access_denied| D
  D -->|signed in| E[Landing or onboarding]
  D -->|cancelled| F[Home, no toast]
  D -->|other error| G[Home + error toast with code]
```
