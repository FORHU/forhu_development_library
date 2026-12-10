---
title: BE — Standardize validation error responses and log technical details (BUG-23)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# BE — Standardize validation error responses and log technical details (BUG-23)

## Status and resume point

- **State:** done (merged into `staging` at commit `5f42b6e`; archived by rmValdez, 2026-12-10)
- **Done so far:** core scope implemented, uncommitted (As3l, 2026-11-03): `utils/validation.ts` (friendly Joi messages, `fields[]`, `endAfter` date rule); post limit `POST_MAX`/`postJoi`; feed create/edit/repost, event-request, match and fee-rule controllers use it; fee-rule service throws `AppError`; multer errors answered 413/400 with plain text; global handler and `sendServerError` log method, path, user, stack (never sent to client); `tests/validation-errors.spec.ts`; fee-rule spec updated.
- **Next steps:** run API and check the manual cases; ask eyyannnn (assignee of #169) before PR; `/code-reviewer`; commit, PR to `staging` (`Closes #169`); move board item to In progress / Dev - Done as appropriate.
- **Working branches:** library: `docs/foxpassport-workspace`; `fox-passport-republic-api`: `fix/standardize-validation-errors` (from `origin/staging`), uncommitted.
- **Issues:** `fox-passport-republic-api#169` (assignee eyyannnn; board status not changed yet); FE counterpart `fox-passport-republic-app#137`.
- **Blockers and open questions:** coordinate with eyyannnn; local DB schema is out of sync (many integration tests fail with Prisma `ColumnNotFound`, unrelated to this task).
- **Last verified:** 2026-12-10

## Objective
User-safe, consistent validation and operation errors; no stack/DB/implementation detail in responses; technical detail in server logs.

## Requirements
- **In scope:** post content (5,000), event-request/match date range, fee-rule validation, upload size/type errors, global handler logging.
- **Out of scope:** converting every controller that echoes `error.message`, replacing `console.*` with a logger, booking-draft date ordering (same-day bookings are valid).

## QA outcomes
- `tsc --noEmit`: passed. `pnpm validate`: passed. eslint on touched files: clean (repo-wide CRLF noise elsewhere is pre-existing).
- `vitest` new/affected specs (validation-errors, error-handling, field.limits, platform-fee-config): 41 passed.
- Full suite: 24 files fail on Prisma `ColumnNotFound` / auth DB setup; not compared against a clean `staging` baseline, so treat as unverified.
- Manual API check: pending.
