---
title: Admin-created accounts can sign in (api#368)
status: archived
updated: 2026-12-10
created_by: Luwijiiiiiiii
updated_by: [rmValdez]
owner: Luwijiiiiiiii
---

# Admin-created accounts can sign in (api#368)

## Status and resume point

- **State:** done (PR `fox-passport-republic-api#456` merged into `staging` 2026-11-24; issue `api#368` closed; archived by rmValdez, 2026-12-10)
- **Done so far:** issue api#368 confirmed and moved to board `In progress`; branch `fix/admin-create-user-sign-in` from `origin/staging` `180cd0d`; deliverables package written; root cause traced (no credential account, `isEmailVerified` false, hash only on the `users` row) (Luwijiiiiiiii, 2026-11-24)
- **Done so far (cont.):** implemented create and `PUT /users/:id` password fix; specs `users.create-sign-in.spec.ts` (5) and `users.create-sign-in.db.spec.ts` (8) pass; DB spec fails 6 of 8 against `staging`'s source; `/code-reviewer` run, all suggestions applied (Luwijiiiiiiii, 2026-11-24)
- **Next steps:** finish the full `pnpm test` run, report the five checks, then PR to `staging` (`Closes #368`)
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: none); `fox-passport-republic-api`: `fix/admin-create-user-sign-in`, clean
- **PR mode:** `auto` (visibility: `ready`; project README default)
- **Issues:** `fox-passport-republic-api#368` (https://github.com/FORHU/fox-passport-republic-api/issues/368), board status `In progress`
- **Blockers and open questions:** none. Decision taken: verified on creation, no verification email.
- **Last verified:** 2026-12-10

## Objective

An account an admin creates with `POST /users` must be able to sign in with `/api/auth/sign-in/email`, with its verification state explicit and the password stored only where Better Auth reads it.

## Affected repositories

- `fox-passport-republic-api`: `users.service.ts`, `users.repository.ts`, a new spec.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-24-admin-create-user-sign-in/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-24-admin-create-user-sign-in/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-24-admin-create-user-sign-in/diagrams.md)

## Requirements

- **In scope:** credential account on create; `isEmailVerified: true`; no hash on the `users` row; tests.
- **Also in scope (decided 2026-11-24):** `PUT /users/:id` password change: same root cause, fixed here rather than in a separate issue.
- **Out of scope:** retiring the endpoint.

## Acceptance criteria

See the issue: sign-in works with the given password; verification state documented; no second hash.

## Testing requirements

`pnpm validate`, `validate:rbac`, `lint`, `test`, `build`, plus the new spec.

## Dependencies and open questions

None.

## Implementation notes

Better Auth hashes with bcrypt cost 12, matching `hashPassword`.

## QA outcomes

Pending.

## Known limitations

None known.

## Permanent documentation updated

Pending.
