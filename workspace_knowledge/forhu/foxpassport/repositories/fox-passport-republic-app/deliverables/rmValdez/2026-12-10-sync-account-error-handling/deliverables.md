---
title: Fix Sync Account error handling and safe user merge (app#531) — Deliverables
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: []
---

# Fix Sync Account error handling and safe user merge (app#531) — Deliverables

## Steps

1. Update `src/shared/auth/session-api.ts` to expose a throwing `fetchFreshSession()` alongside silent `refreshSession()`, plus pure `mergeSyncedUser()` and error-message classification helper.
2. Update `src/shared/components/layout/UserMenuButton.tsx` to:
   - Use `fetchFreshSession()` in `handleSyncSession` and show the right error toast by error class (`401`/`REAUTH_REQUIRED` vs `429` vs network vs `5xx`/`503`/other) while respecting `sessionEpoch` (so an already-triggered `401` interceptor logout does not show a duplicate toast).
   - Use `mergeSyncedUser` in both mount sync and manual `handleSyncSession` (removing `as any`).
3. Add comprehensive Vitest unit tests covering:
   - Sync Account success + safe merge (preserving existing user fields & `isEmailVerified`/`identityVerifiedAt`, replacing on account switch).
   - `401` with `code: "REAUTH_REQUIRED"` (shows `"Your session ended. Sign in again."` when `sessionEpoch` unchanged; suppresses toast when interceptor already bumped `sessionEpoch`).
   - `429` rate limit, `500`/`503` server/proxy failure, `403` failure, and network/offline error (keeps user signed in and never tells them to log out).
   - Stale `sessionEpoch` response ignored.
   - `refreshSession()` silent fallback preserved for OAuth callbacks / mount sync.
4. Run all 5 repo checks (`validate`, `lint`, `type-check`, `test`, `build`), run `/code-reviewer`, push branch `fix/sync-account-error-toast`, and open PR to `staging` (`Closes #531`, manual merge).

## Acceptance Criteria

As in [app#531](https://github.com/FORHU/fox-passport-republic-app/issues/531).
