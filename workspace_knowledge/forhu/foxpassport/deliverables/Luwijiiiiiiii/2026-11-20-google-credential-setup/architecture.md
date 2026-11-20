---
title: Username and password setup after Google sign-in (api#419), architecture
status: active
updated: 2026-11-20
created_by: Luwijiiiiiiii
updated_by: []
---

# Username and password setup after Google sign-in (api#419)

Scope decided 2026-11-20 by Luwijiiiiiiii: API, web and mobile; **Google only** (a Facebook-only account is not asked).

## How it works

- **Who must set up:** an account linked to Google (a `google` row in `accounts`, or the legacy `users.googleId`) that has no username **or** no password (no `credential` account with a password hash).
- **API, `GET /profile`:** adds `hasPassword` and `needsCredentialSetup`. Both apps already load the user from this endpoint, so no new call is needed to decide.
- **API, `GET /profile/username-availability?username=`:** `{ available, message? }`. It applies the same rule as `PUT /profile` (`usernameJoi`) and ignores the caller's own username.
- **API, `POST /profile/credentials`** with `{ username?, password?, confirmPassword? }`:
  - Each field is required when it's missing, and a password that's already set can't be replaced here (409).
  - The username goes first (unique; `USERNAME_TAKEN` → 400 `field: username`), then the password through Better Auth's `auth.api.setPassword` with the caller's session headers. Better Auth creates the `credential` account with its bcrypt hash and applies the password policy in the controller.
  - Answers with the fresh profile.
  - Refused (409) when the account doesn't need setup.
- **Web:** a `CredentialSetupGate` in the root providers sends a signed-in user with `needsCredentialSetup` to `/account-setup` from any page. That page has username (with live availability), password and confirm fields; on success it stores the returned user and continues (onboarding for a new user, otherwise the landing page). The Google callback goes there directly.
- **Mobile:** `UserModel` reads `needsCredentialSetup` and `hasPassword`. The router redirect sends such a user to a new `/account-setup` screen (same fields) before any other route. On success the auth state takes the returned user.

## How it collides / integrates with the project

- **Better Auth (API AGENTS.md §4):** the password is set only through `auth.api.setPassword`. There's no custom hashing and no new JWT flow. Sessions stay valid.
- **Password policy:** `passwordJoi()` on the new endpoint (12–128 characters, upper, lower, digit and symbol), matching the web's `passwordPolicy.ts` and mobile's rule.
- **Username rule:** `usernameJoi()`/`normalizeUsername`, the same as sign-up and `PUT /profile`.
- **RBAC:** the new routes sit under `router.use(authenticate)` in `profile.routes.ts` and only touch the caller's own account (an ownership-guarded self-service route).
- **No schema change:** reads `accounts` and `users` only.
- **Enforcement:** blocking is done in the clients (route gates). The API doesn't refuse other calls for such users. A server-wide block would break sign-out, profile reads and the setup itself.

## Data flow

```
Google sign-in ─▶ Better Auth session ─▶ GET /profile { needsCredentialSetup: true, hasPassword, username }
                                                │
                              app gate ─▶ /account-setup
                                                │ GET /profile/username-availability (as typed)
                                                ▼
                                   POST /profile/credentials
                                     ├─ username → users.username (unique)
                                     └─ password → auth.api.setPassword → accounts(credential, bcrypt)
                                                ▼
                                   200 { profile, needsCredentialSetup: false } ─▶ app continues
```
