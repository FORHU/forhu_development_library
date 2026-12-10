---
title: User menu Sync Account tells users to log out (investigation)
status: verified-fix-required
updated: 2026-12-10
created_by: As3l
updated_by:
  - rmValdez
owner: As3l
---

# User menu Sync Account tells users to log out (investigation)

## December 10 — Verification Against origin/staging

Re-verified against `origin/staging` on 2026-12-10 (`rmValdez`). The original November 4 investigation by `As3l` is preserved below as the historical discovery record; this section records what changed since November 4 and scopes the remaining fix.

| Finding | November 4 investigation (`As3l`) | December 10 verification (`rmValdez`) |
|---|---|---|
| Sync consistently fails | Not confirmed; live repro skipped | No evidence that valid sessions consistently fail (`api#414` live-checked `GET /profile` and returned `200` on every valid Foxer session) |
| Generic error message | Confirmed | Still present (`session-api.ts` swallows all errors into `null`; `UserMenuButton.tsx` shows `"Could not sync. Try logging out and back in."` for every recoverable error and `catch` is unreachable) |
| API profile omits verification/location fields | Confirmed defect | Fixed in `api#158` / PR [api#414](https://github.com/FORHU/fox-passport-republic-api/pull/414) (`ProfileRepo.findProfileById` now returns `isEmailVerified`, `identityVerifiedAt`, `state`, `country`, and `district`) |
| API returns `REAUTH_REQUIRED` | Earlier investigation described interceptor behavior | Confirmed in current API (`src/middleware/auth.middleware.ts:31,47,53` returns `code: "REAUTH_REQUIRED"` on `401`) |
| User data gets replaced instead of merged | Identified | Still unfixed in web app (`UserMenuButton.tsx` calls `setUser(freshUser as any)` instead of merging into matching `currentUser.id` like `fetchProfile`) |
| Automated tests | No tests run | New unit tests required for Sync Account success, merge, `401`/`REAUTH_REQUIRED`, `429`, `5xx`/`503`, network failure, and stale `sessionEpoch` |

**Preserved API vs. web scope distinction:**
- **API:** The missing profile fields are already fixed (`api#158` / PR `api#414`). Do not create another API issue for them.
- **Web app:** Error handling (misrepresenting recoverable errors as session problems) and safe user-data merging were implemented under [app#531](https://github.com/FORHU/fox-passport-republic-app/issues/531) (referencing closed `NOT_PLANNED` [app#356](https://github.com/FORHU/fox-passport-republic-app/issues/356)) and merged into `staging` via PR [app#532](https://github.com/FORHU/fox-passport-republic-app/pull/532) (2026-12-10; see [`rmValdez/sync-account-error-handling.md`](../rmValdez/sync-account-error-handling.md)). Deployment verification on `dev.foxpassport.com` remains after the next `staging` → `main` release.

---

## Original Investigation Record (November 4, 2026 — As3l)

### Status and resume point (historical, 2026-11-04)

- **State:** in progress (investigation only, no code changed)
- **Done so far:** investigated the code in `fox-passport-republic-app` and
  `fox-passport-republic-api` against `origin/staging`. Verdict **PARTIALLY CONFIRMED**: every
  sync failure shows the same "Could not sync. Try logging out and back in." message (confirmed
  in code); nothing in the code makes a valid session fail every time (not confirmed, needs a
  live repro). Side finding: `GET /profile` leaves out fields it reads from the database, so a
  sync removes `isEmailVerified` from the stored user. (As3l, 2026-11-04)
- **Next steps:**
  1. Start the API and app, log in as a Foxer, click **Sync Account**, and record the status
     and body of `GET /api/proxy/profile` (DevTools → Network) plus the API log line.
  2. If it returns 5xx or 503, record that as the real cause of the consistent failure. If it
     returns 200 and the success toast shows, only the message bug remains.
  3. On request, `/create-issue` (app; separate API issue for the side finding), then
     `/start-task` before any code change.
- **Working branches:** library: `docs/foxpassport-workspace` (pull request: none);
  `fox-passport-republic-app`: `fix/investment-wizard-required-fields`, clean (not used by this
  task); `fox-passport-republic-api`: `fix/investment-wizard-required-fields`, clean (not used).
- **Issues:** none
- **Blockers and open questions:** the live repro wasn't possible: neither server was running
  (connection refused on 6001/6002). Open question: what `/profile` returns in the reporter's
  environment.
- **Last verified:** 2026-11-04

## Objective

Decide whether the reported bug is real, with evidence, before any fix: "Selecting Sync Account
consistently fails and displays a message asking the user to log out and back in."

Expected: sync succeeds on a valid session and refreshes the account; a failure gives a
meaningful message; the user is told to log out only when they must sign in again.

## Affected repositories

- `fox-passport-republic-app`: the menu, the sync handler and the error messages.
- `fox-passport-republic-api`: `GET /api/v1/profile`, read only (side finding).

## Requirements

- **In scope:** investigation and evidence; recommendation for a fix.
- **Out of scope:** any code change (the investigation brief forbids it).

## Acceptance criteria

- Verdict backed by file and line evidence, with facts kept apart from inferences.
- Live repro result recorded (pending).

## Testing requirements

Live repro in the browser (Next steps 1). If fixed later: unit tests for the sync toasts
(success, 401, 5xx, network error).

## Dependencies and open questions

The live repro needs the API, database and app running locally.

## Implementation notes

**Flow:** `UserMenuNavLinks.tsx:171-184` (button) → `UserMenuButton.tsx:65-83`
(`handleSyncSession`) → `src/shared/auth/session-api.ts:18-25` (`refreshSession`, `GET
/profile`) → Next proxy `src/app/api/proxy/[...path]/route.ts` (adds `Authorization: Bearer`)
→ API `src/routes/index.ts:71` → `profile.routes.ts` (`authenticate`) →
`profile.controller.ts:14-37` → `profile.service.ts:11-23` → `profile.repository.ts:14-81`.

**Confirmed (code):**

- `refreshSession()` catches every error and returns `null`; `handleSyncSession` turns `null`
  into "Could not sync. Try logging out and back in." (line 76), so 403, 404, 429, 5xx, the
  proxy's 503 and network errors all show it. Its own `catch → "Sync failed"` (line 79) can
  never run.
- A 401 doesn't show this toast: the axios interceptor (`src/shared/lib/axios.ts:39-66`) runs
  `endSession()`, which calls `logout()` and bumps `sessionEpoch`, so the handler exits without a
  toast and the page goes to `/?auth=expired`. Inference: when the toast does show, the session
  was most likely still valid.
- With a valid session the path should succeed: the routing lines up, and the Prisma `select`
  matches `prisma/schema/identity.prisma` (all fields and the `profile` and `settings` relations
  exist). The same `refreshSession()` serves the Google and Facebook sign-in callbacks, and the
  same `/profile` call with the same token serves the server-side `requireAuth`
  (`src/shared/lib/server/auth.ts:20-32`). Nothing in the path depends on the user being a Foxer.
- Side finding: `profile.repository.ts` selects `isEmailVerified`, `identityVerifiedAt`,
  `state`, `country` and `district` (lines 24-38) but leaves them out of the object it returns
  (lines 62-81). `handleSyncSession` replaces the stored user (`setUser(freshUser)`, line 73)
  instead of merging it like `fetchProfile` (`src/shared/auth/profile.ts:76-78`). So a sync
  removes `isEmailVerified`, and `VerificationClient` treats a missing value as verified.

**Suggested fix (when authorized):** tell apart 401 (sign in again), 403, 429, 5xx/503
(temporary, try later) and network errors in `refreshSession` or the handler; show the server's
message where useful; merge into the stored user instead of replacing it. API (separate issue):
return the fields `findProfileById` already selects.

## QA outcomes

- Code trace, valid session: expected success; no defect found.
- Code trace, 401: redirect, no "log out" toast.
- Code trace, 5xx, 503, 429, network error: "log out" toast, which matches the report.
- Live repro: **skipped**, servers not running.
- Existing tests: only `src/__tests__/auth/accountSwitch.test.tsx` covers the sync (stale
  epoch); nothing covers the success or failure toasts. No tests were run.

## Known limitations

Verdict is from code reading only until the live repro is done.

## Permanent documentation updated

None.
