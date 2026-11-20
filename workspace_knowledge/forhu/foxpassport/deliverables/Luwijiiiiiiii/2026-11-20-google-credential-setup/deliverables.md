---
title: Username and password setup after Google sign-in (api#419), execution plan
status: active
updated: 2026-11-20
created_by: Luwijiiiiiiii
updated_by: []
---

# Execution plan (api#419)

## Deliverables

- API: `needsCredentialSetup` and `hasPassword` on `GET /profile`; `GET /profile/username-availability`; `POST /profile/credentials`; tests.
- Web: `/account-setup` page, `CredentialSetupGate`, Google callback routing; tests.
- Mobile: `UserModel` fields, `/account-setup` screen, router redirect, repository calls; tests.

## Steps

1. API repository: `findCredentialState(userId)`, which returns the Google link, the password set and the username.
2. API service: `getProfile` adds the two fields. `checkUsernameAvailability`. `setUpCredentials` (username first, then `auth.api.setPassword`).
3. API controller and routes, with Joi validation (`usernameJoi`, `passwordJoi`, confirm matches).
4. API tests, then `validate`, `validate:rbac`, `lint`, `test` and `build`.
5. Web: types, API calls, the setup page, the gate in the providers, and the Google callback. Then validate, lint, type-check, test and build.
6. Mobile: model, data source and repository, controller, screen, route and redirect, l10n. Then format, analyze, the isolation scan and `flutter test`.
7. Local end-to-end test: a Google account on web and on the phone.

## Acceptance criteria

- A Google account without a username or a password lands on account setup after sign-in, and can't reach any other page until it's done (web and mobile).
- The username is checked for format and availability, and the password against the project policy, with the confirmation matching.
- The password is stored only as a Better Auth credential hash, and email + password sign-in works afterwards. The username is saved on the account.
- A Google account that already has both continues as before. An email/password account or a Facebook-only account isn't asked.
- A password can't be replaced through the setup endpoint.
