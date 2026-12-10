---
title: Fix Sync Account error handling and safe user merge (app#531) — Architecture
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: []
---

# Fix Sync Account error handling and safe user merge (app#531) — Architecture

Follow-up to closed `NOT_PLANNED` [app#356](https://github.com/FORHU/fox-passport-republic-app/issues/356) and historical investigation [As3l/sync-account-error.md](../../../tasks/As3l/sync-account-error.md). The API side (`api#158` / PR `api#414`) is already live on `staging`: `GET /api/v1/profile` returns verification & location fields and `authenticate` includes `code: "REAUTH_REQUIRED"` on `401`.

## 1. Problem & Root Cause

- `refreshSession()` in `src/shared/auth/session-api.ts` wraps `api.get("/profile")` in `try { ... } catch { return null; }`. That contract is convenient for silent callers (mount sync in `UserMenuButton`, OAuth callbacks), but hides the error reason from explicit user-triggered Sync Account clicks.
- `UserMenuButton.tsx` (`handleSyncSession`) treats `null` as `"Could not sync. Try logging out and back in."` — telling signed-in users to log out on transient `5xx`, proxy `503`, `429`, `403`, or offline/network errors, while its `catch` block is dead code.
- Both mount sync and `handleSyncSession` in `UserMenuButton.tsx` overwrite the store with `setUser(freshUser as any)` instead of merging into `currentUser` when `currentUser?.id === freshUser.id` (unlike `fetchProfile` in `src/shared/auth/profile.ts`).

## 2. Design

1. **Non-breaking session fetch API (`src/shared/auth/session-api.ts`):**
   - Add `fetchFreshSession(): Promise<User | null>` (or `syncSession()`): executes `api.get("/profile")` and returns the `User` payload (or `null` if no `id`), **letting Axios/network errors propagate** instead of swallowing them.
   - Keep `refreshSession(): Promise<User | null>` delegating to `fetchFreshSession()` inside `try/catch { return null }` so all existing silent callers (`google/callback`, `facebook/callback`, mount sync, and existing tests) keep their exact contract.
   - Add a small pure helper `getSyncSessionErrorMessage(error: unknown): string | null` (or classify into `"reauth" | "rate_limit" | "network" | "server"`):
     - `status === 401` (with or without `code === "REAUTH_REQUIRED"`): `"Your session ended. Sign in again."` (only shown if `sessionEpoch` did not already advance via the axios `401` interceptor).
     - `status === 429`: `"Too many requests. Wait a moment and try again."`
     - Network error (no `response`): `"Can't reach the server. Check your connection and try again."`
     - Any other HTTP failure (`403`, `404`, `5xx`, `503` proxy error, or unexpected empty payload): `"Couldn't sync right now. Try again in a moment."`
2. **Safe user merge helper (`src/shared/auth/mergeUser.ts` or inline helper in `UserMenuButton.tsx` / `session-api.ts`):**
   - `mergeSyncedUser(currentUser: User | null, freshUser: User): User`: if `currentUser?.id === freshUser.id`, return `{ ...currentUser, ...freshUser }`; otherwise return `freshUser` (matching `fetchProfile` in `src/shared/auth/profile.ts:76-78`, preventing cross-account leakage per `BUG-07`).
   - Apply in both mount sync (`useEffect`) and manual `handleSyncSession`, reading fresh `useAuthStore.getState()` after `await` and guarding with `sessionEpoch === startedIn`.

## 3. Collision & Isolation Analysis

- **IDE split:** Touches ONLY `fox-passport-republic-app` in isolated worktree `active_workspace/_wt-agy-app-sync-account` (branch `fix/sync-account-error-toast`). Zero overlap with Claude Code's `app#527`/`app#528` (event page package lines) or `app#520` (My Places delete).
- **Caching / Rendering:** `GET /api/proxy/profile` is a client-side dynamic call; no Next.js server cache tags or static rendering boundaries are affected.
- **Auth / Security:** Keeps Better Auth cookie flow and `sessionEpoch` guard (`BUG-07`) intact; never forces logout on transient `5xx`/`503`/network errors.
