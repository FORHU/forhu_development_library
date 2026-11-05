---
title: Google and Facebook login
status: active
updated: 2026-11-05
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Google and Facebook login

## Status and resume point

- **State:** in progress. Branches created from `staging`; no code written yet.
- **Done so far:**
  - Read what exists: the API already configures Better Auth `socialProviders` for Google and Facebook (`src/infrastructure/auth/better-auth.ts`, on only when the ids and secrets are set; `.env.example` lists the Google pair only). The mobile app has native sign-in (`social_credential_source.dart`, `social_auth_buttons.dart`) that sends the provider token to `/auth/sign-in/social`; Facebook native config and `FACEBOOK_NATIVE` are not set up. Flutter web cannot run either flow. (eyyannnn, 2026-11-05)
  - Issues created and put on board 29 as In progress. (eyyannnn, 2026-11-05)
- **Next steps:**
  1. Read the API `AGENTS.md` rules (the mobile ones are read) and get the Google and Facebook credentials from the developer (kept in `.env` files, never committed).
  2. API: add the Facebook variables to `.env.example`; check ID-token sign-in for Google and access-token sign-in for Facebook; tests for sign-up and account linking.
  3. Mobile: Facebook native config (`AndroidManifest.xml`, `Info.plist`, `FACEBOOK_NATIVE`); recheck Google against the dev API; a clear message on web.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; API: `feat/google-facebook-login` (from `staging`, clean); mobile: `feat/google-facebook-login` (from `staging`, clean).
- **Issues:** `fox-passport-republic-api#235` (https://github.com/FORHU/fox-passport-republic-api/issues/235), `fox-passport-republic-mobile#323` (https://github.com/FORHU/fox-passport-republic-mobile/issues/323), board status `In progress`.
- **Blockers and open questions:** needs real Google and Facebook app credentials and a device to verify; the Facebook app must have the callback URL and the Android key hash registered.
- **Last verified:** 2026-11-05 (nothing built or run yet).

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
