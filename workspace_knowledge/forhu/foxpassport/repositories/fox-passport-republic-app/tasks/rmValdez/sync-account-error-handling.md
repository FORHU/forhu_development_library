---
title: Fix Sync Account error handling and safe user merge (app#531)
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Fix Sync Account error handling and safe user merge (app#531)

## Status and resume point

- **Verification refresh (2026-12-18):** the current Web worktree's focused `syncAccount.test.tsx` suite passed **13/13**. The required browser check still needs an authorized refreshed synthetic Citizen session on Dev to exercise both the failure toast and successful safe user refresh. No live account/session was available and no live login was attempted. Keep active pending owner-provided session and current deployment confirmation.

- **2026-12-14, local only.** The 13 Sync Account tests passed. Live verification remains pending. Wait for the owner to confirm a refreshed Citizen test session before checking the failure toast and successful user refresh on dev. Keep this task active until both checks pass.

- **Handover (2026-12-14, owner):** Antigravity isn't used any more; the remaining live check on dev moves to **Codex (ChatGPT)**, item 11 in [codex-issue-fixes](../../../../tasks/rmValdez/codex-issue-fixes.md).
- **State:** merged to `staging` (PR [app#532](https://github.com/FORHU/fox-passport-republic-app/pull/532) merged `2026-12-10T07:41:18Z`, CI `Lint, Build & Test` passed; issue `app#531` closed / `Dev - Done`; kept `active` pending `/checkpoint` and live verification after next `staging` → `main` deploy to `dev.foxpassport.com`)
- **Done so far:**
  - Re-verified historical investigation [As3l/sync-account-error.md](../As3l/sync-account-error.md) against `origin/staging` (2026-12-10): confirmed API side is already fixed (`api#158` / PR `api#414`), while web error handling and safe user merge remain outstanding. Preserved `As3l`'s Nov 4 record (`status: verified-fix-required`) and added the December 10 verification section.
  - Created issue [app#531](https://github.com/FORHU/fox-passport-republic-app/issues/531) (referencing closed `NOT_PLANNED` `app#356`), added to FoxPassport board (`In progress`, Size `S`).
  - Scaffolded deliverables package under [`2026-12-10-sync-account-error-handling/`](../../deliverables/rmValdez/2026-12-10-sync-account-error-handling/architecture.md).
  - Created isolated worktree `active_workspace/_wt-agy-app-sync-account` from `origin/staging` (`122e57dc`) on branch `fix/sync-account-error-toast`.
  - Implemented `syncSession()` in `src/shared/auth/session-api.ts` (preserving silent `refreshSession()`), `mergeSyncedUser()` & `getSyncSessionErrorMessage()` in `src/shared/auth/sync-session-utils.ts`, updated `src/shared/components/layout/UserMenuButton.tsx` (distinct error toasts, `sessionEpoch` guard, safe user merge without `as any`), and added 13 unit tests in `src/__tests__/auth/syncAccount.test.tsx`.
  - Verification (all 5 checks passed): `validate` passed, `type-check` passed, `lint` passed (0 errors; 0 warnings on changed files), `test` passed (`251 files / 1,857 tests`), `build` (`next build --webpack`) passed (55/55 static pages). `/code-reviewer` passed with 0 blockers.
  - Committed `9e9efb94`, pushed `fix/sync-account-error-toast`, opened PR [app#532](https://github.com/FORHU/fox-passport-republic-app/pull/532) (`Closes #531`, targeting `staging`), CI `Lint, Build & Test` passed (`4m35s`), merged into `staging` by owner (`2026-12-10`), `app#531` closed and moved to `Dev - Done`.
- **Next steps:**
  1. Run `/checkpoint` to sync the Development Library (`As3l/sync-account-error.md`, this task record, deliverables, and today's report).
  2. Verify Sync Account behavior manually in a browser on `dev.foxpassport.com` after the next `staging` → `main` release before marking this task archived/fully closed.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `fix/sync-account-error-toast` in `active_workspace/_wt-agy-app-sync-account` (commit `9e9efb94`, merged via [app#532](https://github.com/FORHU/fox-passport-republic-app/pull/532); branch preserved).
- **PR mode:** `auto` (visibility: `ready`, from project README; code PRs are never auto-merged)
- **Issues:** `fox-passport-republic-app#531` (https://github.com/FORHU/fox-passport-republic-app/issues/531), closed (merged to staging), board `Dev - Done`. PR: `fox-passport-republic-app#532` (https://github.com/FORHU/fox-passport-republic-app/pull/532, merged). References `app#356` (closed `NOT_PLANNED`) and `api#158` / PR `api#414` (merged).
- **Blocker:** Waiting for owner confirmation before the live check.
- **Last verified:** Local regression tests only, 2026-12-14.

## Objective

Fix Sync Account error reporting in `fox-passport-republic-app` so recoverable failures (`429`, `5xx`, proxy `503`, `403`, network errors) never tell signed-in users to log out, show `"Your session ended. Sign in again."` only for `401` / `REAUTH_REQUIRED`, and safely merge refreshed user data into the current stored user.

## Affected repositories

- `fox-passport-republic-app`: `src/shared/auth/session-api.ts`, `src/shared/components/layout/UserMenuButton.tsx`, unit tests.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-10-sync-account-error-handling/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-10-sync-account-error-handling/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-10-sync-account-error-handling/diagrams.md)
- **Historical Investigation:** [`As3l/sync-account-error.md`](../As3l/sync-account-error.md)
