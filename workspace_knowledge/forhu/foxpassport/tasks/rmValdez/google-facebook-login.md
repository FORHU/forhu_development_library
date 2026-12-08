---
title: Google and Facebook login
status: active
updated: 2026-12-08
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Google and Facebook login

## Status and resume point

- **State:** in progress (taken over from `Luwijiiiiiiii` on 2026-12-08; Google sign-in done, Facebook sign-in needs fresh implementation)
- **Done so far:**
  - Google sign-in linking & email-verification fixes merged (`api#329`, `app#294`, `mobile#417`) and Google sign-in reported working on web and Android; uncommitted Facebook work was discarded on 2026-11-14. Full history in [Luwijiiiiiiii/google-facebook-login.md](../Luwijiiiiiiii/google-facebook-login.md). (Luwijiiiiiiii, 2026-11-20)
  - Task taken over by `rmValdez`. (rmValdez, 2026-12-08)
- **Next steps:**
  1. Confirm Meta Developer app credentials (`FACEBOOK_APP_ID`, `FACEBOOK_CLIENT_TOKEN`, redirect URIs) and verify whether Facebook login is still in scope for launch.
  2. Re-implement Facebook sign-in cleanly from `origin/staging` across web (`app#297` narrow-screen social buttons), mobile Android (`build.gradle.kts` / `AndroidManifest.xml`), and API token-verification spec (`tests/auth.facebook-token.spec.ts`), using the implementation notes in `Luwijiiiiiiii`'s prior record.
  3. Test Google and Facebook sign-in end-to-end on `dev.foxpassport.com` and an Android device.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`: clean on `staging`.
- **PR mode:** `auto` (visibility: `ready`, from project README)
- **Issues:** `fox-passport-republic-app#297` (narrow-screen web Facebook button).
- **Blockers and open questions:** Meta app admin credentials / `FACEBOOK_CLIENT_TOKEN` needed for end-to-end Facebook device testing.
- **Last verified:** 2026-12-08

## Objective

Complete Facebook sign-in across web, mobile, and API and verify Google + Facebook sign-in end-to-end.

## Affected repositories

- `fox-passport-republic-api`: Better Auth Facebook token verification test coverage.
- `fox-passport-republic-app`: mobile-width Facebook button (`app#297`) and callback error handling.
- `fox-passport-republic-mobile`: Android Facebook SDK manifest/Gradle configuration and native sign-in verification.

## Deliverables & Architecture Reference

- **Prior Task Record:** [Luwijiiiiiiii/google-facebook-login.md](../Luwijiiiiiiii/google-facebook-login.md)
- **Execution Plan:** [deliverables.md](../../deliverables/Luwijiiiiiiii/2026-11-12-google-facebook-login-and-stripe-webhooks/deliverables.md)

## Requirements

- **In scope:** Facebook sign-in across web, mobile, and API; end-to-end verification of Google and Facebook login.
- **Out of scope:** Stripe webhook work from the original combined deliverable (already completed separately).

## Acceptance criteria

Users can sign in with Google and Facebook on web and Android against `dev.foxpassport.com`, with clear error handling for unverified/unlinked accounts and passing CI across all three repos.

## Testing requirements

Repo-level lint, type-check/analyze, unit/integration tests, and build in each touched repository, plus device/browser sign-in verification.
