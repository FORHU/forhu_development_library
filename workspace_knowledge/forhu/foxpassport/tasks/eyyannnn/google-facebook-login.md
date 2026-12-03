---
title: Google and Facebook login
status: archived
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Google and Facebook login

## Status and resume point

- **Closed 2026-12-03 (eyyannnn):** closed while still blocked: the mobile side and the console setup are done, but sign-in still fails on the test phone with Google "[16] Account reauth failed". The API side was never touched. Pick it up as a new task if it is needed again.
- **State:** blocked on the phone. The mobile side is built and the Google and Facebook consoles are set; sign-in still fails on the test phone with Google "[16] Account reauth failed". The API side is untouched.
- **Done so far:**
  - Read what exists: the API already configures Better Auth `socialProviders` for Google and Facebook (`src/infrastructure/auth/better-auth.ts`, on only when the ids and secrets are set; `.env.example` lists the Google pair only). The mobile app has native sign-in (`social_credential_source.dart`, `social_auth_buttons.dart`) that sends the provider token to `/auth/sign-in/social`; Facebook native config and `FACEBOOK_NATIVE` are not set up. Flutter web cannot run either flow. (eyyannnn, 2026-11-05)
  - Issues created and put on board 29 as In progress. (eyyannnn, 2026-11-05)
  - Facebook native config written (Android manifest, strings, iOS plist), Google web client id and `FACEBOOK_NATIVE=true` set in the mobile `.env.dev`, this machine's debug SHA-1 added in Google Cloud, Android debug build compiles. (eyyannnn, 2026-11-05)
- **Next steps:**
  1. Fix the Google account on the test phone (re-add or re-sign it in under Settings, check the clock, or try another account), run the app again and send the `Google sign-in:` log line.
  2. Then try Facebook (needs the Meta Android platform with the key hash `kGw2nhSwfl+sPtcT+6h3PEOsmy0=` for this machine's debug key, and the account under Roles).
  3. API: add the Facebook variables to `.env.example`, check what `/auth/sign-in/social` does with a Facebook access token, and write tests for sign-up and account linking.
  4. Push the mobile branch and open the pull requests once sign-in works on a device.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; API: `feat/google-facebook-login` (from `staging`, clean, behind `staging`); mobile: `feat/google-facebook-login` (local commit `569c47f` with the Facebook native config and a log line for Google errors; not pushed).
- **Issues:** `fox-passport-republic-api#235` (https://github.com/FORHU/fox-passport-republic-api/issues/235), `fox-passport-republic-mobile#323` (https://github.com/FORHU/fox-passport-republic-mobile/issues/323), board status `In progress`.
- **Blockers and open questions:** the phone's Google account fails with "[16] Account reauth failed" (see Next steps 1). The API `.env` already holds the Google web client and the Facebook app id and secret; the mobile `.env.dev` holds the Google server client id and `FACEBOOK_NATIVE=true`. This machine's debug SHA-1 is `90:6C:36:9E:14:B0:7E:5F:AC:3E:D7:13:FB:A8:77:3C:43:AC:9B:2D` (registered in Google Cloud). The earlier `A2:B5:...` fingerprint was not this machine's.
- **Last verified:** 2026-11-05 (Android debug build compiles with the Facebook config; sign-in not working on the phone yet; web cannot run either flow).

## Objective

Let a citizen sign in or sign up with Google or Facebook, in the app, against the Better Auth API.

## Affected repositories

- `fox-passport-republic-api`: provider configuration, documentation of the variables, tests.
- `fox-passport-republic-mobile`: native Facebook setup, Google recheck, web message.

## Requirements

- **In scope:** the two providers on Android and iOS; account linking by email as it works today.
- **Out of scope:** the web app (`fox-passport-republic-app`), Apple sign-in, changing the account-linking rule (an open decision in the app's NEXT.md).

## Acceptance criteria

- Both providers sign in or sign up end to end against the dev API.
- `.env.example` lists every variable the providers need.
- Tests pass for sign-up and account linking; cancelling the provider sheet shows no error; web shows a clear message.

## Testing requirements

API: type check, lint, auth specs. Mobile: `flutter analyze`, format, tests, feature isolation scan; a manual run on a device.

## Dependencies and open questions

Provider credentials and consoles (Google Cloud, Meta for Developers).

## Known limitations

Pending.
