---
title: Return to the app after Stripe payout setup (mobile#476), diagrams
status: active
updated: 2026-11-20
created_by: Luwijiiiiiiii
updated_by: []
---

# Diagrams and plain-language guide (mobile#476)

## Plain-English summary

To get paid, a Foxer fills in their bank and identity details on Stripe's form, which opens inside the FoxPassport app. Until now, finishing the form landed them on a web page, and they had to close the browser themselves to get back. Now, when they finish, the form closes by itself and the app shows their Earnings with the updated status. If the form link has expired, the app opens a fresh one automatically.

Think of it as a shop assistant walking you back to your table instead of leaving you at the till.

## What the Foxer sees

```mermaid
flowchart TD
  A[Earnings: Set up payouts] --> B[Stripe's form opens in the app]
  B --> C{How does it end?}
  C -- Finished or saved --> D[Form closes by itself]
  D --> E[Earnings with the new status]
  C -- Link expired --> F[App opens a fresh form]
  F --> B
  C -- Closed by hand --> G[Back where they were; status re-checked]
```

## System view

```mermaid
flowchart LR
  App[FoxPassport app] -->|asks for a form link| API[Our server]
  API -->|creates the link| Stripe
  Stripe -->|when done| Page[Small FoxPassport web page]
  Page -->|opens| App
```

## Privacy and security

```mermaid
flowchart TD
  R[App asks for a form link] --> Q{Says it is the mobile app?}
  Q -- Yes --> M[Server uses its own saved mobile return pages]
  Q -- No --> W[Server uses its own saved web pages]
  M --> X[No address from the app is ever used]
  W --> X
```

The server only ever sends people to return pages it has stored itself, so nobody can trick it into sending a Foxer somewhere else. The return page carries no account details.

## Glossary

| Term | Plain meaning |
| :--- | :--- |
| Payout setup | Telling Stripe where to send a Foxer's earnings |
| Return page | The small web page Stripe opens when the form is done |
| App link (`foxpassport://`) | An address only the FoxPassport app answers |
| Expired link | Stripe's form links work once and for a short time |
