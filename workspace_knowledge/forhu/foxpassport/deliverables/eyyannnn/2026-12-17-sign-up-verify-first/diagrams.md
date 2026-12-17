---
title: Sign-up verify-first — diagrams
created_by: eyyannnn
updated_by: []
updated: 2026-12-17
---

# Sign-up verify-first — diagrams

## In plain words

Creating an account now goes: your name and email → a code we email you → your password. Nothing is saved until you choose the password, and by then we know the email is yours. Right after, you choose your username.

```mermaid
sequenceDiagram
  participant U as Person
  participant A as App (web or mobile)
  participant S as API
  U->>A: First, middle, last name + email
  A->>S: POST /sign-up/start
  S-->>U: Email with a 6-digit code
  U->>A: Code
  A->>S: POST /sign-up/verify-email
  S-->>A: One-time token
  U->>A: Password
  A->>S: POST /sign-up/complete
  S-->>A: Signed in (no username yet)
  A->>U: Choose a username
```
