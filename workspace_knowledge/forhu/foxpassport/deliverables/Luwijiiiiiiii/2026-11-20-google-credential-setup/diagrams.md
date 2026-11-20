---
title: Username and password setup after Google sign-in (api#419), diagrams
status: active
updated: 2026-11-20
created_by: Luwijiiiiiiii
updated_by: []
---

# Diagrams and plain-language guide (api#419)

## Plain-English summary

Someone who joins with Google today has no username and no password, so they can only ever sign in with Google. After this change, the first time they sign in with Google (and every time until they finish), the app asks them to pick a username and a password before they can use anything else. Someone who already has both is never asked.

## What the user sees

```mermaid
flowchart TD
  A[Continue with Google] --> B{Has a username<br/>and a password?}
  B -- yes --> C[Home / dashboard as usual]
  B -- no --> D[Finish setting up your account]
  D --> E[Pick a username<br/>shows taken / available]
  E --> F[Choose a password<br/>and type it again]
  F --> G[Save]
  G -- problem --> D
  G -- saved --> C
```

## System view

```mermaid
sequenceDiagram
  participant App as Web / mobile app
  participant API
  participant BA as Better Auth
  participant DB as Database
  App->>API: GET /profile
  API->>DB: user + accounts (google? credential?)
  API-->>App: needsCredentialSetup: true
  App->>API: GET /profile/username-availability
  API-->>App: available
  App->>API: POST /profile/credentials
  API->>DB: save username
  API->>BA: setPassword (caller's session)
  BA->>DB: credential account, hashed password
  API-->>App: profile, needsCredentialSetup: false
```

## Privacy and security

- The password is hashed by Better Auth (bcrypt) and never stored or logged in plain text.
- Only the signed-in person can set up their own account, and an existing password can't be overwritten this way.
- The username has to be unique and follow the same rules as sign-up.

## Glossary

- **Credential account:** Better Auth's record holding an email-and-password sign-in.
- **Username availability:** whether nobody else already uses that username.
