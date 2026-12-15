---
title: Google and Facebook login
status: active
updated: 2026-12-15
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Google and Facebook login

## Status and resume point

- **Owner, 2026-12-15:** eyyannnn is working on sign-in (mobile Google/Facebook, [social-sign-in-native](../../repositories/fox-passport-republic-mobile/tasks/eyyannnn/social-sign-in-native.md), mobile#657, api#766); the real-account check is with them, not on Claude Code's list.
- **State:** in progress (code complete: app#505 merged and released to dev 2026-12-09; real-account check left)
- **Done so far:**
  - Google sign-in linking & email-verification fixes merged (`api#329`, `app#294`, `mobile#417`) and Google sign-in reported working on web and Android; uncommitted Facebook work was discarded on 2026-11-14. Full history in [Luwijiiiiiiii/google-facebook-login.md](../Luwijiiiiiiii/google-facebook-login.md). (Luwijiiiiiiii, 2026-11-20)
  - Task taken over by `rmValdez`. (rmValdez, 2026-12-08)
  - Checked 2026-12-09: Facebook sign-in is already implemented on `staging` (API Better Auth provider; dev answers with an OAuth URL for the login app; desktop web buttons; `/auth/facebook/callback`; mobile browser flow, native SDK off via `FACEBOOK_NATIVE=false`). No fresh implementation needed. Only gap: phone-width web page, done in [narrow-screen-facebook-sign-in](../../repositories/fox-passport-republic-app/tasks/rmValdez/narrow-screen-facebook-sign-in.md), PR app#505 (rmValdez, 2026-12-09).
- **Next steps:**
  1. Done 2026-12-09: app#505 merged to `staging` and released to `main` (app#507); app#297 closed.
  2. With a real Facebook account: sign in (and cancel) on dev.foxpassport.com, desktop and phone width, and in the mobile app (browser flow).
  3. Optional, only if wanted: native Facebook SDK on mobile (`FACEBOOK_NATIVE=true` needs `FACEBOOK_CLIENT_TOKEN` from the login app in `AndroidManifest.xml` / `Info.plist`); browser flow works without it.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; no open code branches.
- **PR mode:** `auto` (visibility: `ready`, from project README)
- **Issues:** `fox-passport-republic-app#297` (narrow-screen web Facebook button), closed (merged to staging).
- **Blockers and open questions:** none for the browser flow (dev is configured). Native SDK needs the login app's client token.
- **Last verified:** 2026-12-09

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
