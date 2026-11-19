---
title: Profile sync fields, diagrams
created_by: eyyannnn
updated_by: []
updated: 2026-11-19
---

# Profile sync fields: diagrams

```mermaid
sequenceDiagram
  participant U as Person
  participant W as Web app
  participant A as API
  U->>W: Sync Account
  W->>A: GET /profile (Bearer session)
  alt signed in
    A-->>W: 200, the whole account, now including verified + location
    W-->>U: "Account synced"
  else session over
    A-->>W: 401 REAUTH_REQUIRED
    W-->>U: "Sign in again" (web-app issue)
  else anything else
    A-->>W: 5xx / unreachable
    W-->>U: "Couldn't sync, try again" (web-app issue)
  end
```

**In plain words:** pressing Sync Account used to quietly forget that your email was verified, and your Verified badge with it. Now it keeps them. The app is also told clearly when you really need to sign in again, so it can stop asking you to log out for problems that signing in doesn't fix.
