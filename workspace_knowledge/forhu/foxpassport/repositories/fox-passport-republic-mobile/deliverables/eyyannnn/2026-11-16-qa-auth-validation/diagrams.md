---
title: QA auth validation timing and password length Diagrams & Plain-Language Guide
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# Plain-language guide

**Summary.** While someone was still typing their email on the login screen, the app already told them "Enter a valid email", before they had finished. Now the forms stay quiet while you type. If you tap the button and something is wrong, the app shows what to fix, and each message disappears as soon as you fix that field. This applies to log in, sign up, forgot password, reset password and the email code screen.

```mermaid
flowchart LR
  A[Type in the form] --> B[No messages yet]
  B --> C[Tap the button]
  C --> D{Anything wrong?}
  D -- yes --> E[Messages appear, and go away as each field is fixed]
  D -- no --> F[Continue]
```

**Password length (not done yet).** The app, the server and the website do not currently agree on how long a password must be (16 on sign-up, 8 on reset, 12 on the server). One rule has to be chosen for all three before this can be fixed.

**Glossary.** *Validation*: checking that what you typed is acceptable. *Submit*: tapping the button to send the form.
