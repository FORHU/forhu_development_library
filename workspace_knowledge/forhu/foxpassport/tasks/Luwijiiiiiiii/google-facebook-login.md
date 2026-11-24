---
title: Google and Facebook login
status: active
updated: 2026-11-20
created_by: Luwijiiiiiiii
updated_by: [Luwijiiiiiiii]
owner: Luwijiiiiiiii
---

# Google and Facebook login

Plan and schedule (Thu 12 to Fri 13; Stripe webhooks next week): [deliverables](../../deliverables/Luwijiiiiiiii/2026-11-12-google-facebook-login-and-stripe-webhooks/deliverables.md).

Taken over from eyyannnn on 2026-11-12. Their record, with the earlier history:
[tasks/eyyannnn/google-facebook-login.md](../eyyannnn/google-facebook-login.md).

## Status and resume point

- **State:** in progress. Google sign-in works on web and Android (reported by Luwijiiiiiiii 2026-11-20; environment Pending). Facebook sign-in restarts from scratch: the uncommitted Facebook code was discarded on 2026-11-14 at Luwijiiiiiiii's request, and `feat/facebook-sign-in` in all three repos now matches `origin/staging`.
- **Done so far:**
  - Inherited from eyyannnn (to 2026-11-05): the API configures Better Auth `socialProviders` for Google and Facebook; the mobile app has native sign-in sending the provider token to `/auth/sign-in/social`; Facebook native config is a local, unpushed commit `569c47f` on eyyannnn's machine (mobile `feat/google-facebook-login`). Test phone failed with Google "[16] Account reauth failed". (Luwijiiiiiiii, 2026-11-12)
  - Gathered the Google Console values (below). (Luwijiiiiiiii, 2026-11-12)
  - Google consent screen: Audience checked, scopes `openid`/email/profile set, Branding domain and privacy link set. Project "Fox Passport Republic" has a Web client (`ol9g…`) and one Android client (created 2026-10-21); no iOS client. (Luwijiiiiiiii, 2026-11-12)
  - Android OAuth client "Fox Passport Republic Mobile (Luwijiiiiiiii debug)" created 2026-11-12 (`818004697802-m085…`, package `com.foxpassport.app`, SHA-1 `1B:31:73:…`). (Luwijiiiiiiii, 2026-11-12)
  - Android, `flutter run --release` against the staging API: native Google sign-in reaches the API; signing in with an email that already has a password account returns "account not linked". Likely cause: Better Auth 1.7.7 `requireLocalEmailVerified` (default true) refuses to link when the existing user's `isEmailVerified` is false; Confirmed 2026-11-12: the deployed web (`dev.foxpassport.com`) returns `account_not_linked` for the same account, so it is the staging account's unverified email, not a mobile bug. Staging Google config checked: client `ol9g…`, redirect URI `https://dev.foxpassport.com/api/auth/callback/google`, `GOOGLE_CLIENT_SECRET` present; `dev.foxpassport.com` deploys from API `main`. Password sign-in does not require verification (`requireEmailVerification` unset), so an unverified account can still log in. (Luwijiiiiiiii, 2026-11-12)
  - Phone test with a "new" Google account still returned `account not linked`. Better Auth only returns it when a user with that email exists (`link-account.mjs:142`), so either the phone reused the old Google account or the email is already on staging. Found: the mobile app never calls `GoogleSignIn.instance.signOut()`/`disconnect()` (nor Facebook `logOut()`), so Android can silently reuse the last Google account. Pending: retest after clearing app data and picking the new account. (Luwijiiiiiiii, 2026-11-12)
  - Decided 2026-11-12: build all three fixes; the API verification gate is flagged for the lead's approval in its PR. Fixes: API `requireEmailVerification: true` (both apps already route a 403 / `EmailNotVerifiedFailure` to the code screen, but the API never refuses); clear `account_not_linked` message on web and mobile; mobile Google/Facebook sign-out on app sign-out.
  - Google sign-in works on the web locally (`localhost:6001` against the local API), reported by Luwijiiiiiiii; which of the §3a cases were run is Pending. (Luwijiiiiiiii, 2026-11-12)
  - Code on `fix/google-sign-in-linking` (uncommitted): API `requireEmailVerification: true`, `emailVerification.sendOnSignIn`, emailOTP `overrideDefaultEmailVerification` (a refused sign-in mails a fresh code), and a before-hook keeping "User already exists" on sign-up; tests updated plus `tests/auth.email-verification.spec.ts`. Mobile: `SocialCredentialSource.signOut()` (Google `signOut`, Facebook `logOut`) on app sign-out and after an API-refused social sign-in; `SocialAccountNotLinkedFailure` with l10n `authSocialAccountNotLinked`. Web: `shared/auth/social-errors.ts` message on both callbacks, tests. (Luwijiiiiiiii, 2026-11-12)
  - Checks 2026-11-12: API validate, validate:rbac, lint, build passed; tests 1991 passed, 1 failed (`better-auth.brute.spec.ts` 30-attempt test timed out at 15s under load; passed in 2 of 3 standalone runs, wrong-password path unchanged). Mobile format (lib, test), analyze, auth isolation, 1563 tests passed. Local test database `foxpassportrepublic_test` created in Docker Postgres for the API suite. (Luwijiiiiiiii, 2026-11-12)
  - Web checks passed (validate, lint 0 errors, type-check, 123 test files, build). `/code-reviewer`: no blockers; applied its suggestions (message mentions Forgot password for accounts without one; mobile toast 10 s). (Luwijiiiiiiii, 2026-11-12)
  - Committed, merged latest `origin/staging` into each branch (no conflicts; API auth specs 75 passed, build, validate, lint; mobile gen-l10n no diff, analyze clean, auth + widget tests 65 passed; web type-check, callback tests 11 passed), pushed, PRs opened to `staging`: api#329 (https://github.com/FORHU/fox-passport-republic-api/pull/329), app#294 (https://github.com/FORHU/fox-passport-republic-app/pull/294), mobile#417 (https://github.com/FORHU/fox-passport-republic-mobile/pull/417). CI passed on all three (api: Lint, Build & Test, Vercel; app: Lint, Build & Test; mobile: build_and_test). (Luwijiiiiiiii, 2026-11-12)
  - PRs api#329, app#294, mobile#417 merged to `staging` 2026-11-12 06:40 UTC. Not in `main`: the 06:03 UTC release (api#331, app#295) went out before them, and the latest API deployment (`5b307a1`) lacks the fix. Luwijiiiiiiii chose to move on to Facebook without the device test; Google stays unverified. app#292 closed as done by app#294. (Luwijiiiiiiii, 2026-11-12)
  - Facebook started 2026-11-12: branch `feat/facebook-sign-in` from `origin/staging` in API (`a619d23`), app (`8ec2fbc3`), mobile (`d1d1d3b`); new issue app#297 for the narrow-screen web button. Access: codebase only (no Meta admin, no commit `569c47f`, no Facebook client token). (Luwijiiiiiiii, 2026-11-12)
  - Release-build finding: mobile `main.dart` loads `.env.dev` at runtime in release builds; `--dart-define-from-file=.env.prod` in the README has no effect, and `main_prod.dart` (`AppConfig.prod()`) has an empty Google client ID and a `localhost` URL. A release build needs `.env.dev` `BASE_URL` set to the deployed API. (Luwijiiiiiiii, 2026-11-12)
  - Facebook code on `feat/facebook-sign-in` (uncommitted, 2026-11-12). Web: `FacebookButton` + `SocialButtons` in `MobileAuthPage.tsx` (login and sign-up), test `src/__tests__/auth/mobileAuthSocialButtons.test.tsx`. API: no code change needed; Better Auth 1.7.7 accepts the mobile body `{provider:"facebook", idToken:{token, accessToken}}`, checks the token with Graph `debug_token` (must be this app's) and reads `/me`; new spec `tests/auth.facebook-token.spec.ts` (new user, repeat sign-in, other app's token refused, links a verified account, refuses an unverified one). Mobile Android: `build.gradle.kts` reads `facebook.appId` (default `1516141770554323`) and `facebook.clientToken` from `android/local.properties` or `FACEBOOK_APP_ID`/`FACEBOOK_CLIENT_TOKEN`, as `resValue` strings (`buildFeatures.resValues = true`); `AndroidManifest.xml` has the SDK meta-data, `FacebookActivity`, `CustomTabActivity` (`fb1516141770554323`), and the `com.facebook.katana` provider query; `.env.example` note updated (browser flow was removed in mobile `5d40398`). (Luwijiiiiiiii, 2026-11-12)
  - Checks 2026-11-12: web type-check pass, validate pass, lint 0 errors (88 pre-existing warnings, none in changed files), MobileAuthPage tests 14 passed. API new spec 5 passed, eslint clean on the spec; full suite, validate, rbac, build not run (test-only change). Mobile `flutter build apk --debug` pass (merged manifest checked), `flutter analyze` no issues; Dart unchanged so format and tests not run. (Luwijiiiiiiii, 2026-11-12)
  - Discarded 2026-11-14, at Luwijiiiiiiii's request: all the uncommitted Facebook code described in the two bullets above (API spec, web `MobileAuthPage.tsx` buttons and test, mobile Android `build.gradle.kts`/`AndroidManifest.xml`/`.env.example`). It was never committed or pushed, so none of it is on GitHub. The bullets above still describe how it was built, so it can be redone. Then `origin/staging` was fast-forwarded into `feat/facebook-sign-in`: API at `d67f021` (19 commits: daily login, leaderboard, OTP send limits, email/mailer fixes), app unchanged at `8ec2fbc3`, mobile at `00aa97a` (16 commits: daily login, milestones, challenges, onboarding). A temporary copy of the discarded changes was saved to the session scratchpad, outside the library; it will not be kept. (Luwijiiiiiiii, 2026-11-14)
  - Google sign-in now works on web and Android, reported by Luwijiiiiiiii. Environment (local or `dev.foxpassport.com`) Pending. app#297 left open as is, on Luwijiiiiiiii's instruction; no action on it. (Luwijiiiiiiii, 2026-11-20)
- **Next steps:**
  0. Decide whether to rebuild the Facebook code (as described above) now or wait for the Meta admin items in step 1. Note: API `c85952d` changed OTP send limits in auth code; re-check `tests/auth.*` when the Facebook spec is rewritten.
  1. Get from a Meta app admin (app `1516141770554323`): the **client token** (App settings > Advanced > Security), put in `android/local.properties` as `facebook.clientToken=...`; add Android platform: package `com.foxpassport.app`, class `com.foxpassport.app.MainActivity`, key hashes `GzFzu9p9SLu9PYMxz8ERiNB9Jpc=` (Luwijiiiiiiii debug) and `kGw2nhSwfl+sPtcT+6h3PEOsmy0=` (eyyannnn debug); Valid OAuth Redirect URIs `https://dev.foxpassport.com/api/auth/callback/facebook` (and `http://localhost:6002/api/auth/callback/facebook` for local); privacy and data-deletion URLs; switch to Live (fixes `email_not_found`). CI/release builds need `FACEBOOK_CLIENT_TOKEN` too.
  2. Then: phone test (`--release`, `.env.dev` `BASE_URL` at the deployed API once released, or local API), web narrow-screen test, `/code-reviewer`, commit, PRs to `staging`. iOS Facebook (Info.plist `FacebookAppID`, `FacebookClientToken`, `fb1516141770554323` URL scheme, `LSApplicationQueriesSchemes`; ATT for `LoginTracking.enabled`) not started.
  3. Google: works as of 2026-11-20 (see above). Remaining unless already covered: lead releases `staging` → `main`; device test (new account, unverified account links after the code, sign-out shows the picker); consent screen publish status; iOS deferred.
  4. End to end per provider (app `docs/NEXT.md` §3a): new account, existing-email link, password account then social sign-in. Web and Android.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace`; `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`: `feat/facebook-sign-in` (local, not pushed, clean working tree, no commits of its own; fast-forwarded to `origin/staging` on 2026-11-18: api `95d9578`, app `29c0b153`, mobile `798a2fc`; mobile has an untracked `android/.kotlin/` build cache). Library PR: none (mid-task checkpoint). `fix/google-sign-in-linking` merged (kept). `dev.foxpassport.com` deploys from `main`.
- **PR mode:** `auto` (default; none recorded in the project or repository READMEs).
- **Issues:** `fox-passport-republic-api#235` (https://github.com/FORHU/fox-passport-republic-api/issues/235) closed (merged to staging via api#329), board `Dev - Done`; `fox-passport-republic-mobile#323` (https://github.com/FORHU/fox-passport-republic-mobile/issues/323) closed (merged to staging via mobile#417), board `Dev - Done`; `fox-passport-republic-app#297` (https://github.com/FORHU/fox-passport-republic-app/issues/297) open, board `In progress`; `fox-passport-republic-app#292` closed (done by app#294). The API test and mobile Android Facebook work have no open issue (api#235 and mobile#323 closed on the Google merge): open one each, or link to app#297, before their PRs.
- **Blockers and open questions:** Blocked on a Meta app admin for the Facebook client token, Android platform and key hashes, redirect URIs, and Live mode (Luwijiiiiiiii has codebase access only). Google: `staging` → `main` release pending (lead); consent screen Testing vs In production unknown; Play App Signing SHA-1 and production domain Pending.
- **Last verified:** 2026-11-18 (clone branches synced to `origin/staging`; 2026-11-14: clone branches and working trees checked after the discard and sync; issue and board states not re-read; Meta console not seen).

## Google Cloud Console values

Better Auth builds the callback as `${BETTER_AUTH_URL}/api/auth/callback/google` (mounted at `/api/auth/*` in the API's `src/app.ts`).

| Item | Value | Source |
|---|---|---|
| Web client ID in use (staging) | `818004697802-ol9gbqln2skakncn1t0ji5mjo9bs8a6s.apps.googleusercontent.com` | API GitHub env `staging`, `GOOGLE_CLIENT_ID` |
| Redirect URI, local | `http://localhost:6002/api/auth/callback/google` | API `.env.example` `BETTER_AUTH_URL` |
| Redirect URI, staging | `https://dev.foxpassport.com/api/auth/callback/google` | API env `BETTER_AUTH_URL=https://dev.foxpassport.com` |
| Redirect URI, production | Pending (domain not launched) | |
| JavaScript origins | `http://localhost:6001`, `https://dev.foxpassport.com` | web dev port; staging `FRONTEND_URL` |
| Android package | `com.foxpassport.app` | mobile `android/app/build.gradle.kts` |
| iOS bundle ID | `com.foxpassport.app` | mobile `ios/Runner.xcodeproj` |
| Debug SHA-1, Luwijiiiiiiii's machine | `1B:31:73:BB:DA:7D:48:BB:BD:3D:83:31:CF:C1:11:88:D0:7D:26:97` | `~/.android/debug.keystore` |
| Debug SHA-1, eyyannnn's machine | `90:6C:36:9E:14:B0:7E:5F:AC:3E:D7:13:FB:A8:77:3C:43:AC:9B:2D` (already registered) | eyyannnn's task |

Notes:
- The release build signs with the debug key (`signingConfig = debug` in `build.gradle.kts`), so a release APK carries the SHA-1 of whoever built it. A real release keystore, and the Play App Signing SHA-1, are Pending.
- The API env still has `GOOGLE_CALLBACK_URL` / `FACEBOOK_CALLBACK_URL` (`/api/v1/auth/<provider>/callback`) from the pre-Better Auth flow. The API code no longer reads them; do not register them as redirect URIs.
- Google does not accept private-IP redirect URIs, so a phone testing against a LAN IP cannot use the web redirect flow; native mobile sign-in does not use a redirect URI.

## Objective

Let a citizen sign in or sign up with Google or Facebook on web, Android and iOS, against the Better Auth API.

## Affected repositories

- `fox-passport-republic-api`: provider configuration, `.env.example`, tests.
- `fox-passport-republic-app`: Facebook button on the narrow-screen auth page; end-to-end check.
- `fox-passport-republic-mobile`: native Facebook setup, iOS Google config, device check.

## Requirements

- **In scope:** both providers on web, Android and iOS; account linking by email as decided 20 Oct (app `docs/NEXT.md`).
- **Out of scope:** Apple sign-in; changing the account-linking rule.

## Acceptance criteria

- Both providers sign in or sign up end to end against the dev API, on web and on a device.
- `.env.example` files list every variable the providers need.
- Tests pass for sign-up and account linking; cancelling the provider sheet shows no error.

## Testing requirements

API: type check, lint, auth specs. Web: type check, lint, tests. Mobile: `flutter analyze`, format, tests; a manual run on a device.

## Dependencies and open questions

Admin access to the Google Cloud project and the Meta app.

## Known limitations

Pending.
