---
title: Admin-created accounts can sign in (api#368), execution plan
status: active
updated: 2026-11-24
created_by: Luwijiiiiiiii
updated_by: []
---

# Execution plan (api#368)

## Deliverables

- `UsersRepo.createUser` creates the credential account and marks the email verified; no hash on the `users` row.
- `UsersRepo.updateUser` / `UsersSvc.updateUser`: password change goes to the credential account and revokes sessions.
- Tests: `tests/users.create-sign-in.spec.ts` (payload, mocked) and `tests/users.create-sign-in.db.spec.ts` (real Postgres/Redis: create, sign in, change password, Google-only user).

## Steps

1. **Contracts and schema:** none (`accounts` and `users.isEmailVerified` exist).
2. **Server logic:** repository nested create with a pre-generated id; the service keeps hashing (branch `fix/admin-create-user-sign-in`).
3. **Client/UI:** none.
4. **Verification:** the spec asserts the create payload (credential account with the hash and `accountId` = user id, `isEmailVerified: true`, no `password` / `passwordHash` on the user); a real Better Auth sign-in if a test database is available; the five repo checks.
5. **Staging review:** PR to `staging` (`Closes #368`).

## Acceptance criteria

- [ ] An account created with `POST /users` can sign in with `/api/auth/sign-in/email` using the given password.
- [ ] Email verification state is explicit and documented (verified on creation).
- [ ] The password is stored only on the credential account.
- [ ] After `PUT /users/:id` with a new password, the user signs in with it and not the old one; their sessions are revoked.
- [ ] `pnpm validate`, `validate:rbac`, `lint`, `test`, `build` reported honestly.
