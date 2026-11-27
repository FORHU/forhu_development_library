---
title: Make email login case-insensitive (BUG-22)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Make email login case-insensitive (BUG-22)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in review, not merged. [api#369](https://github.com/FORHU/fox-passport-republic-api/pull/369) open to `staging` (`Closes #167`), commit `247d232`; GitHub CI passed. Verified locally: validate, rbac, lint, build, full `pnpm test` 2094 passed.
- **Done so far:** issue linked, In progress on board 29; branch cut from `staging`; deliverables scaffolded; root cause confirmed; fix written (migration `20261116100000_lowercase_user_emails`, lowercase writes in `users.repository.ts`, spec `tests/auth.email-case.spec.ts`, 9 tests pass). (eyyannnn, 2026-11-16)
- **Next steps:** 1) ask the owner before merge; 2) after merge run the migration on staging and check `SELECT id, email FROM users WHERE email <> lower(email);` for rows it skipped on purpose; 3) move #167 to To QA.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request: none); `fox-passport-republic-api`: `fix/case-insensitive-email-login` (pushed, PR #369, clean).
- **PR mode:** `auto` (ready; default, not overridden).
- **Issues:** `fox-passport-republic-api#167` (https://github.com/FORHU/fox-passport-republic-api/issues/167), board `In progress`.
- **Blockers and open questions:** none. Queued after this: RR-8 (api#303) stacked on the RR-6 branch, then clean once api#350 merges.
- **Last verified:** 2026-11-16

## Objective

Valid credentials work regardless of email letter casing; password stays case-sensitive; normalization cannot authenticate as another user.

## Affected repositories

- `fox-passport-republic-api`: Better Auth sign-in and sign-up email handling, possibly a data migration.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-11-16-case-insensitive-email-login/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-11-16-case-insensitive-email-login/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-11-16-case-insensitive-email-login/diagrams.md)

## Requirements

- **In scope:** consistent email normalization on registration and login; safe handling of existing mixed-case rows.
- **Out of scope:** password rules, OAuth linking.

## Acceptance criteria

See the deliverables plan.

## Testing requirements

`pnpm validate`, `validate:rbac`, `lint`, `test`, `build`.

## QA outcomes


- `pnpm validate`: passed (292 files). `pnpm validate:rbac`: ran, no banned guards (the 178 unguarded-route notice is pre-existing). `pnpm lint`: no output. `tsc --noEmit`: clean. `tests/auth.email-case.spec.ts`: 9 passed, on the isolated `foxpassportrepublic_test` database. Full `pnpm test`: 165 files, 2094 tests passed (the first run had one failure, `listing.invalidation.spec.ts` calling `createUser({})` with no email; the test now passes an email). `pnpm build`: passed (2026-11-16).

## Findings

- Better Auth finds a user by the **lowercased** email (`findUserByEmail`). New sign-ups store lowercase, so INVESTOR@EXAMPLE.COM signs in fine for them (tested). The bug only hits a row **stored with capitals**: it returns 401 in any casing (reproduced).
- Fix: a data migration lowercases stored emails, skipping any row whose lowercase form another account already holds (never merged); plus the legacy `UsersRepo` create, update and lookup now lowercase. `UsersService.createUser` has no callers today, so this is a guard, not a live path.
- Not confirmed: whether staging or production actually holds such rows. Check with `SELECT id, email FROM users WHERE email <> lower(email);` before and after migrating.
- Stray spaces around an email give a 400 from Better Auth; out of scope.
