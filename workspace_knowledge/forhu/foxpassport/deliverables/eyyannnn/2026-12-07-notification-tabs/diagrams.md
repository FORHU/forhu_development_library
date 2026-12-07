---
title: Notifications in tabs by type, diagrams and plain-language guide (mobile#587, app#492)
status: active
updated: 2026-12-07
created_by: eyyannnn
updated_by: []
---

# Diagrams (mobile#587, app#492)

```mermaid
flowchart LR
  A[A notification arrives with a type] --> B{Which kind?}
  B --> C[Invitations]
  B --> D[Bookings]
  B --> E[Payments]
  B --> F[Messages]
  B --> G[Social]
  B --> H[Account]
  B -->|a type nobody knows| H
  C & D & E & F & G & H --> I[Always also under All]
```

## In plain words

- The page used to be one long list. Now the top has seven tabs, so someone looking for an invitation or a payment finds it in one tap.
- Each tab shows how many new notifications it holds.
- Nothing changes about opening a notification or marking it read.
- If FoxPassport ever sends a kind the app doesn't know yet, it appears under Account and under All, so it is never lost.
