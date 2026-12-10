---
title: Fix Sync Account error handling and safe user merge (app#531) — Diagrams & Guide
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: []
---

# Fix Sync Account error handling and safe user merge (app#531) — Diagrams & Guide

## In Plain Words

When someone clicks **Sync Account** in the user menu to refresh their latest roles, the app previously told them *"Could not sync. Try logging out and back in."* even when the problem was just a brief server hiccup or a dropped internet connection. It also overwrote the stored user profile instead of merging updates safely.

Now the app only says *"Your session ended. Sign in again."* when the server actually confirms the session expired (`401`). For temporary server or connection issues, it keeps the person signed in and asks them to try again in a moment. When sync succeeds, updated profile details are merged cleanly into the active account.

```mermaid
flowchart TD
  A[User clicks Sync Account] --> B[Fetch /api/proxy/profile]
  B -->|200 OK with user| C{Same user ID?}
  C -->|Yes| D[Merge fresh fields into current user]
  C -->|No| E[Replace with switched account]
  D --> F[Show success toast]
  E --> F
  B -->|Error| G{Session already ended?}
  G -->|Yes - epoch changed| H[Exit silently - redirect handles it]
  G -->|No| I{Error type}
  I -->|401 / REAUTH_REQUIRED| J["Show: Your session ended. Sign in again."]
  I -->|429 Rate Limit| K["Show: Too many requests. Wait a moment and try again."]
  I -->|Network / Offline| L["Show: Can't reach the server. Check your connection and try again."]
  I -->|5xx / 503 / Other| M["Show: Couldn't sync right now. Try again in a moment."]
```
