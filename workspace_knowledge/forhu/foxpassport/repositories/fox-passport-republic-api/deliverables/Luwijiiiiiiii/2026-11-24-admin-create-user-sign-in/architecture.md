---
title: Admin-created accounts can sign in (api#368), architecture
status: active
updated: 2026-11-24
created_by: Luwijiiiiiiii
updated_by: []
---

# Admin-created accounts can sign in (api#368)

## How it works

`POST /users` (`users:manage`) calls `UsersSvc.createUser`, which bcrypt-hashes the password, and `UsersRepo.createUser` spreads it onto the `users` row (`password` and `passwordHash`). Better Auth never reads those columns: email sign-in reads the `credential` row in `accounts`, and `requireEmailVerification` refuses a user whose `isEmailVerified` is false (403 `EMAIL_NOT_VERIFIED`). So an admin-created user has no credential account and is unverified, and cannot sign in.

The fix, in the repository's single `prisma.user.create`:

- a nested `accounts.create` of a `providerId: "credential"` row holding the hash (`accountId` = the user id, as the seeder and Better Auth do; the id is generated up front);
- `isEmailVerified: true`: the admin vouches for the address, so no verification email is sent;
- stop writing `password` / `passwordHash` on the `users` row: the hash is stored only where Better Auth reads it.

`PUT /users/:id` had the same defect for a password change (it wrote only the `users` row), so it is fixed in the same change: the new hash goes onto the credential account (created when the user has none, e.g. a Google-only user), nothing on the `users` row, and the user's sessions are revoked, as a password reset does (`revokeSessionsOnPasswordReset`).

The hash is still `hashPassword` (bcrypt, cost 12), the scheme Better Auth is configured to verify (`better-auth.ts`, `password.hash` / `verify`).

## How it collides / integrates with the project

- **Layers:** `users.service.ts` and `users.repository.ts`. No route, permission or migration change; the 201 response shape is unchanged.
- **Shared state:** `users` and `accounts` are written in one nested create, so a failure leaves neither. Cache retirement (`retiring`) is unchanged.
- **Edge cases:** email is still lowercased; a duplicate email still answers 400 "Email already exists".
- **Behaviour change:** an admin password change via `PUT /users/:id` now signs that user out everywhere. Previously it changed nothing that sign-in read.
- **Legacy columns:** `users.password` / `passwordHash` are no longer written by either endpoint; existing rows keep whatever they hold. Nothing reads them for sign-in.
- **Security / RBAC:** guard unchanged. Verified-on-creation applies only to accounts an admin creates; self sign-up still verifies by email code. The plaintext password is never stored or logged.

## Data flow

```mermaid
sequenceDiagram
  participant A as Admin
  participant C as UsersCtrl
  participant S as UsersSvc
  participant R as UsersRepo
  participant DB as users + accounts
  A->>C: POST /users (email, username, password)
  C->>S: createUser
  S->>S: bcrypt hash
  S->>R: createUser(hash)
  R->>DB: one create: verified user + credential account
  C-->>A: 201
  Note over DB: the user signs in via /api/auth/sign-in/email
```
