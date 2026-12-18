---
title: Sign-up asks names and email, then the code, then the password
status: active
updated: 2026-12-17
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Sign-up asks names and email, then the code, then the password

## Status and resume point

- **State:** in progress (all three PRs open, CI pass on each; waiting on review and a phone check once the API is on dev)
- **Done so far:**
  - Issues created: api#817, mobile#698, web#582 (eyyannnn, 2026-12-17)
  - API PR [#819](https://github.com/FORHU/fox-passport-republic-api/pull/819) (`Closes #817`): name columns + migration `20261217090000_user_name_parts`; Better Auth plugin `sign-up-first.plugin.ts` (`/sign-up/start`, `/sign-up/verify-email`, `/sign-up/complete`); rate limits; account setup asks every account without a username, a password only for Google accounts without one (`needsPasswordSetup`); PUT /profile edits the parts. Checks: validate, validate:rbac, lint (0 errors), test (4656 passed; 2 flaky tests passed on rerun), build. CI pass after moving the refusal tests past the HTTP limit (CI has no Redis) (eyyannnn, 2026-12-17)
  - Mobile PR [#701](https://github.com/FORHU/fox-passport-republic-mobile/pull/701) (`Closes #698`, stacked on `feat/auth-flow-polish`, #690): 3-step Create account, name parts, account setup by `needsPasswordSetup`. Format, analyze, isolation, `flutter test` (2558) pass on Flutter 3.47.7; CI pass (eyyannnn, 2026-12-17)
  - Web PR [#583](https://github.com/FORHU/fox-passport-republic-app/pull/583) (`Closes #582`): SignupForm and the /auth phone page in 3 steps (`useSignUpSteps`); account setup by `needsPasswordSetup`; profile settings edit first/middle/last (older accounts keep their full name until a part is typed). validate, lint (0 errors), type-check, test (2032), build pass; CI pass (eyyannnn, 2026-12-17)
  - Design canvas Create account row redrawn as 3 steps: names + email, code (Change email), password + terms (eyyannnn, 2026-12-17)
  - #701: test helpers wait one real tick before settling, so the auth and account setup tests also pass on Homebrew Flutter 3.50.1 (commits 8e6a9cad, 62c1780b); previewed on the iPhone against the local API (eyyannnn, 2026-12-17)
- **Next steps:**
  1. Ask the API and web owners whether the PRs are good; merge order: api#819, then web#583 and mobile#701 (after #690).
  2. Once the API is on dev: try sign-up on the iPhone 13 and on the web.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (no PR); `fox-passport-republic-api`, `fox-passport-republic-mobile`, `fox-passport-republic-app`: `feat/signup-verify-first`, pushed, clean.
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:**
  - api#817 (https://github.com/FORHU/fox-passport-republic-api/issues/817), board status not set (token lacks project scope)
  - mobile#698 (https://github.com/FORHU/fox-passport-republic-mobile/issues/698), same
  - web#582 (https://github.com/FORHU/fox-passport-republic-app/issues/582), same
- **Blockers and open questions:** the phone differs slightly from the canvas (names stacked, no email hint, old step 3 subtitle): match the phone to the canvas or the canvas to the phone, still to decide. Existing email and Facebook accounts without a username will see the username screen once (noted in the PRs).
- **Last verified:** 2026-12-17

## Objective

The user (eyyannnn) wants Create account to ask first, middle (optional) and last name and the email, then the 6-digit email code, then the password last. The username is chosen at the first sign-in, or whenever the account still has none. The decisions were a server change for the order, and separate name fields.

## Affected repositories

- `fox-passport-republic-api`: endpoints, name fields, account setup rule
- `fox-passport-republic-mobile`: the 3-step Create account
- `fox-passport-republic-app`: the same on the web

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-12-17-sign-up-verify-first/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-12-17-sign-up-verify-first/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-12-17-sign-up-verify-first/diagrams.md)

## Requirements

- **In scope:** the issue checklists of api#817, mobile#698 and web#582.
- **Out of scope:** removing Better Auth's `/sign-up/email` (kept until both clients move); name parts for Google and Facebook accounts (they keep `name` only).

## Acceptance criteria

See the issues. In short: no account exists until the password step; the code is checked before the password is asked; the new account is verified, signed in, has no username, and lands on account setup.

## Testing requirements

API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`. Mobile: format, analyze, feature isolation, `flutter test` on CI Flutter 3.47.7. Web: its lint, type-check and tests.

## Dependencies and open questions

Mobile and web depend on api#817 being merged and deployed to dev.

## Implementation notes

- Account setup (`needsCredentialSetup`) changed from "Google without a username or password" to "no username, or Google without a password". So email and Facebook accounts without a username are now asked for one too. Existing email accounts made on the web have no username (the web form never sent it), so they will see the username screen once.
- Codes and tokens are kept in Better Auth's verification table, hashed with SHA-256, and taken atomically when spent.

## QA outcomes

- API new and changed specs (`auth.sign-up-first`, `profile.name-parts`, `profile.credential-setup`): 60 passed.
- `pnpm validate`: passed. `pnpm validate:rbac`: passed. `pnpm lint`: 0 errors (6 warnings in `venue.controller.ts`, already there).
- Migration matches the schema (empty diff against the migrated test database).

## Known limitations

Pending.

## Permanent documentation updated

Pending.
