---
title: Role application validation, no raw Prisma errors (api#366)
status: active     # active until State is done, then archived
updated: 2026-11-19
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Role application validation, no raw Prisma errors (api#366)

## Status and resume point

- **State:** done: PR #407 open to `staging`, CI passed; waiting on review and merge (Luwijiiiiiiii, 2026-11-19)
- **Done so far:** picked api#366 from issues assigned to Luwijiiiiiiii (co-assigned As3l; no branch or PR existed); board moved To-Do → `In progress`; branch `fix/role-request-apply-validation` from `origin/staging` `81cd434`; per-role required-field check, `[]` defaults, Prisma-safe catch block, `isPrismaError` util; new spec and completed Venue fixture in the provider spec; five repo checks run (see QA outcomes); `/code-reviewer` passed, no blockers (Luwijiiiiiiii, 2026-11-19). Re-checked before commit (diff and `staging` unchanged; role specs, lint, validate passed); committed `cc476af`, pushed, opened [PR #407](https://github.com/FORHU/fox-passport-republic-api/pull/407) to `staging` (`Closes #366`); CI `Lint, Build & Test` passed (3m50s), Vercel preview passed (Luwijiiiiiiii, 2026-11-19)
- **Next steps:**
  1. Review and merge of PR #407 (team lead); #366 closes on merge, then board → `QA Verified`.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (library [PR #165](https://github.com/FORHU/forhu_development_library/pull/165) merged into `staging` 2026-11-19 04:46 UTC); `fox-passport-republic-api`: `fix/role-request-apply-validation` (PR #407, open, CI passed), working tree clean
- **PR mode:** `auto` (visibility: `ready`; project README)
- **Issues:** `fox-passport-republic-api#366` (https://github.com/FORHU/fox-passport-republic-api/issues/366), board status `Dev - Done` (moved at checkpoint; `QA Verified` once merged)
- **Blockers and open questions:** none. As3l (co-assigned) handed this task to Luwijiiiiiiii.
- **Last verified:** 2026-11-19

## Objective

`POST /role-requests/apply` answered a missing `specializations` (and any other DB-required field) with Prisma's raw "Null constraint violation…" text. Validate per role up front with field-level messages, store a left-out list as `[]`, and never return Prisma or internal text.

## Affected repositories

- `fox-passport-republic-api`: role application endpoint and error util.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-19-role-request-apply-validation/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-19-role-request-apply-validation/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-19-role-request-apply-validation/diagrams.md)

## Requirements

- **In scope:** `RoleRequestController.apply` validation and error responses; `isPrismaError` in `src/utils/errors.ts`.
- **Out of scope:** other role-request endpoints; non-Prisma errors (e.g. S3 upload) still echo their message with 400, as before; moving the "max 3 specializations" check before uploads; `event-template.controller.ts`'s local `isPrismaError` copy.

## Acceptance criteria

- [x] Applying without `specializations` succeeds, stored as `[]` (venueFoxer, eventFoxer, organizer). Never a Prisma message.
- [x] Required `data` fields per role validated up front with field-level messages (Venue: business name, contact number, address, TIN; Investor: investment range; Organizer/Provider keep their existing checks).
- [x] Unexpected database errors return a generic 500 and are logged (production; dev echoes the message, existing `sendServerError` convention).

## Testing requirements

`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`; regression spec for each criterion.

## Implementation notes

See the deliverables architecture. Only columns the database requires are checked, so nothing that saved before is refused. The Venue fixture in `tests/provider-application-specialties.spec.ts` lacked DB-required fields (it passed only because the service is stubbed) and was completed.

## QA outcomes

- `pnpm validate`: passed. `pnpm validate:rbac`: passed (0 banned guards). `pnpm lint`: passed. `pnpm build`: passed. Prettier on changed files: clean.
- `pnpm test`: 2691 passed, 62 skipped; 6 files failed at suite level, pre-existing/environment: 5 feed/Facebook-share files fail because the local test DB lacks staging migration `20261118100000_add_post_views_and_action_counts` (`feed_posts.sendsCount` missing); `auth.session-replace.spec.ts` hook timed out, passed on rerun (flaky).
- `tests/role-request-apply-validation.spec.ts` (12), `provider-application-specialties.spec.ts`, `error-handling.spec.ts`, `retired-supply-roles.spec.ts`, `role-approval-once.spec.ts`: passed.
- PR #407 CI: `Lint, Build & Test` passed (3m50s); Vercel passed.

## Known limitations

- Plain non-Prisma errors in `apply` (e.g. file storage) keep echoing their message with 400 (unchanged).

## Permanent documentation updated

- Project [`architecture.md`](../../../../architecture.md) deliverables index.
