---
title: Username and password setup after Google sign-in (api#419)
status: active     # active until State is done, then archived
updated: 2026-11-20
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Username and password setup after Google sign-in (api#419)

## Status and resume point

- **State:** in progress: manual test passed; PRs api#424, app#375, mobile#478 open to `staging`; board `Dev - Done`; awaiting review and merge
- **Done so far:** scope decided (API + web + mobile, Google only) by Luwijiiiiiiii; board To-Do → `In progress`; branches `feat/google-credential-setup` created from `origin/staging` (API `c5001df`, web `b46c6fd3`, mobile `fce63a7`); deliverables package written (Luwijiiiiiiii, 2026-11-20)
- **Done so far (code, 2026-11-20):** API: `GET /profile` adds `hasPassword`, `needsCredentialSetup` (read in the same query; the hash is never selected, matched with `password: { not: null }`); `GET /profile/username-availability`; `POST /profile/credentials` (username first, then `auth.api.setPassword` on the caller's session; 409 when not needed or a password exists); RBAC allow-list entries (baseline stays 179). Web: `/account-setup` page (`AccountSetupForm`, live availability), `CredentialSetupGate` in the root layout, Google callback → setup (`?then=onboarding` for a first sign-in), `/account-setup` in `PROTECTED_ROUTES`. Mobile: `UserEntity`/`UserModel` fields, `/profile` read after social sign-in, `isUsernameAvailable`/`setUpCredentials` (datasource → repository → controller), `/account-setup` page, router redirect before onboarding, `RouterNotifier` listens for the flag, `Validators.username`, l10n (Luwijiiiiiiii, 2026-11-20)
- **Done so far (delivery, 2026-11-20):** Luwijiiiiiiii's manual test with a real Google account (web and phone) passed. At their request: API `451110a`, web `c44af1e0`, mobile `276cacf` committed and pushed; PRs [api#424](https://github.com/FORHU/fox-passport-republic-api/pull/424) (`Closes #419`), [app#375](https://github.com/FORHU/fox-passport-republic-app/pull/375), [mobile#478](https://github.com/FORHU/fox-passport-republic-mobile/pull/478) (Part of api#419); api#419 board `In progress` → `Dev - Done` (Luwijiiiiiiii, 2026-11-20)
- **Next steps:**
  1. CI passed on all three (api Lint, Build & Test 3m32s + Vercel; web Lint, Build & Test 4m33s; mobile build_and_test 5m52s). Review and merge (team lead); the API PR first or together.
  2. After merge: close api#419 → `To QA`; mark this task done.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (library [PR #167](https://github.com/FORHU/forhu_development_library/pull/167) merged into `staging` 2026-11-20 10:00 UTC); `feat/google-credential-setup` in API (`451110a`), web (`c44af1e0`), mobile (`276cacf`), all pushed
- **PR mode:** `auto` (visibility: `ready`; project README)
- **Issues:** `fox-passport-republic-api#419` (https://github.com/FORHU/fox-passport-republic-api/issues/419), board status `Dev - Done`
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-20

## Objective

A Google-authenticated account without a username or a password must set both before using the app (web and mobile). Accounts that already have them continue as before.

## Affected repositories

- `fox-passport-republic-api`: setup state on `GET /profile`, username availability, `POST /profile/credentials`.
- `fox-passport-republic-app`: `/account-setup` page and gate.
- `fox-passport-republic-mobile`: account setup screen and router redirect.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-20-google-credential-setup/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-20-google-credential-setup/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-20-google-credential-setup/diagrams.md)

## Requirements

- **In scope:** the api#419 expected results, for Google accounts.
- **Out of scope:** Facebook-only accounts (Luwijiiiiiiii, 2026-11-20); a server-side block of other API calls.

## Acceptance criteria

See [deliverables.md](../../deliverables/Luwijiiiiiiii/2026-11-20-google-credential-setup/deliverables.md#acceptance-criteria).

## Testing requirements

API: `validate`, `validate:rbac`, `lint`, `test`, `build`. Web: `validate`, `lint`, `type-check`, `test`, `build`. Mobile: format, analyze, isolation scan, `flutter test`. Manual: Google sign-in on web and phone.

## Implementation notes

- Better Auth 1.7.7 `setPassword` is server-only and needs only a valid session (`sensitiveSessionMiddleware`, no freshness check). It links a `credential` account when none exists, and refuses `PASSWORD_ALREADY_SET`.

## QA outcomes

- API: `validate`, `validate:rbac` (179, at the baseline), `lint`, `tsc` passed; new `tests/profile.credential-setup.spec.ts` (service and controller) and `tests/profile.credential-setup.db.spec.ts` (real Postgres: Google-only user + real Better Auth session → setup → bcrypt hash on the credential account → email/password sign-in works → second setup 409) pass; profile and exposure specs pass (2026-11-20).
- API full suite run 1: 7 failures from a stuck Docker port forward on Postgres (host connections hung; container healthy). `docker restart local_postgres` (data on volume `fox-passport-republic-api_pgdata`) fixed it; the affected files then passed (98 tests). Full run 2: `validate`, `build` passed; `test` 210 files passed, 2899 tests passed, 1 file timed out in `beforeAll` under load (`auth.session-replace.spec.ts`, untouched; passed alone, 4/4) (2026-11-20).
- Web: `validate`, `lint` (0 errors, 86 existing warnings), `type-check`, `build` (`ƒ /account-setup`) passed; `src/__tests__/auth/accountSetup.test.tsx` 16 and the Google callback tests 10 passed; full `test` 1101 passed, 1 pre-existing local failure (`permissions.test.ts`, sibling API clone drift) (2026-11-20).
- Mobile: `gen-l10n`, format, `flutter analyze` (no issues), isolation scan (no new cross-feature imports), `flutter test` 1854 passed (2026-11-20).

## Known limitations

- The block is in the clients (web gate, mobile router); the API doesn't refuse other calls for such accounts.
- Web: a browser that rehydrates an old stored user without the flag is gated once the header's profile sync runs.
- Mobile: an email/password sign-in into a Google-linked account without a username is gated from the next profile refresh (app start), not at that sign-in.

## Permanent documentation updated

- None yet.
