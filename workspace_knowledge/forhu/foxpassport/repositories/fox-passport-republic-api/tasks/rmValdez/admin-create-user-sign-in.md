---
title: Admin-created accounts can sign in (api#368)
status: archived
updated: 2026-12-08
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Admin-created accounts can sign in (api#368)

## Status and resume point

- **State:** done (already merged into `fox-passport-republic-api` `staging` at commit `6170f5a3`; unit suite `tests/users.create-sign-in.spec.ts` verified passing `5/5` on 2026-12-08)
- **Done so far:**
  - Root cause traced and implemented by `Luwijiiiiiiii` (`POST /users` creates verified user + credential account; `PUT /users/:id` updates credential account and revokes sessions); merged into `staging` at `6170f5a3` (`fix(users): accounts an admin creates or re-passwords can sign in`). Full history in [Luwijiiiiiiii/admin-create-user-sign-in.md](../Luwijiiiiiiii/admin-create-user-sign-in.md). (Luwijiiiiiiii, 2026-11-24)
  - Verified `6170f5a3` is present on local `staging` and `pnpm exec vitest run tests/users.create-sign-in.spec.ts` passes (`5/5` tests). (rmValdez, 2026-12-08)
- **Next steps:**
  1. Once GitHub HTTPS access (`SEC_E_UNTRUSTED_ROOT`) is restored, verify `api#368` is closed on GitHub and board status is `Dev - Done`.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: clean on `staging`.
- **PR mode:** `auto` (visibility: `ready`, from project README)
- **Issues:** `fox-passport-republic-api#368` (https://github.com/FORHU/fox-passport-republic-api/issues/368), board status `In progress`.
- **Blockers and open questions:** GitHub HTTPS currently blocked on this machine by `schannel: SEC_E_UNTRUSTED_ROOT`; need to verify whether `fix/admin-create-user-sign-in` exists on `origin`.
- **Last verified:** 2026-12-08

## Objective

Ensure accounts created by an admin via `POST /users` can sign in via `/api/auth/sign-in/email`, with explicit email verification (`isEmailVerified: true`) and password stored only in Better Auth's credential account.

## Affected repositories

- `fox-passport-republic-api`: `users.service.ts`, `users.repository.ts`, unit/DB specs.

## Deliverables & Architecture Reference

- **Prior Task Record:** [Luwijiiiiiiii/admin-create-user-sign-in.md](../Luwijiiiiiiii/admin-create-user-sign-in.md)
- **Architecture:** [architecture.md](../../deliverables/Luwijiiiiiiii/2026-11-24-admin-create-user-sign-in/architecture.md)
- **Execution Plan:** [deliverables.md](../../deliverables/Luwijiiiiiiii/2026-11-24-admin-create-user-sign-in/deliverables.md)
- **Visual Diagrams & Guide:** [diagrams.md](../../deliverables/Luwijiiiiiiii/2026-11-24-admin-create-user-sign-in/diagrams.md)

## Requirements

- **In scope:** Credential account on admin user creation; `isEmailVerified: true`; no password hash stored on `users` row; `PUT /users/:id` password update consistency; tests.
- **Out of scope:** Verification emails for admin-created users (decision: verified on creation).

## Acceptance criteria

Admin-created users sign in cleanly via Better Auth email/password, password updates via `PUT /users/:id` work, and all five API checks pass in CI.

## Testing requirements

`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build` in `fox-passport-republic-api`.
