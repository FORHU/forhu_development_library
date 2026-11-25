---
title: Admin-created accounts can sign in (api#368), plain-language guide
status: active
updated: 2026-11-24
created_by: Luwijiiiiiiii
updated_by: []
---

# Admin-created accounts can sign in (api#368)

## Plain-English summary

When an admin created an account for someone, the person was put on the guest list but never got a key: the sign-in desk reads a different book from the one the admin wrote the password in, and it also turns away anyone whose email isn't confirmed. The same went for an admin changing someone's password: it changed the wrong book. After the fix the admin's new account is written in the right book and marked as confirmed, so the person can sign in straight away with the password they were given.

## What the admin and the new user experience

```mermaid
flowchart LR
  A[Admin creates account] --> B[Account saved, email marked confirmed]
  B --> C[Admin shares the password]
  C --> D[Person signs in with email and password]
  D --> E[They are in]
```

## Where the password lives

```mermaid
flowchart LR
  P[Admin types password] --> H[Scrambled once]
  H --> K[Sign-in record Better Auth reads]
  H -. no longer copied .-> X[Old user row]
```

## Privacy and security

Only admins with the user-management permission can do this. The password is scrambled before saving and kept in one place only. The email counts as confirmed because an admin vouched for it; people who sign up themselves still confirm by email code.

## Glossary

| Term | Plain English |
| :--- | :--- |
| Credential account | The sign-in record that holds a person's scrambled password |
| Email verified | The address has been confirmed as theirs |
| Better Auth | The sign-in system the app uses |
