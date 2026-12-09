---
title: Facebook sign-in on the narrow-screen web auth page (app#297)
status: archived     # active until State is done, then archived
updated: 2026-12-09
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Facebook sign-in on the narrow-screen web auth page (app#297)

## Status and resume point

- **State:** done (app#505 merged into `staging` 2026-12-09, including the matching Google cancel fix; app#297 closed)
- **Done so far:**
  - Found Facebook sign-in already live on `staging` and dev (API provider, desktop buttons, callback, mobile browser flow); only the phone-width `/auth` page lacked it (rmValdez, 2026-12-09).
  - `MobileAuthPage.tsx`: shared `socialButtonStyle`, new `FacebookButton`, `SocialButtons` in login and sign-up, same `disabled` as Google. Facebook callback: `access_denied` (cancel, Better Auth 1.7.7 `callback.mjs:85`) goes home without a toast (rmValdez, 2026-12-09).
  - Google callback given the same quiet cancel (`9b8f5536`, same PR); callback suites 15/15, type-check and lint clean (rmValdez, 2026-12-09).
  - Verified: new `mobileAuthSocialButtons.test.tsx` 4/4; callback tests incl. cancel; auth/facebook/landing suites 269 passed; type-check passed; lint 0 errors (86 warnings, as `staging`); validate passed; full `pnpm test` 1,673 passed; build skipped (localized, CI runs it); both views seen on a phone (Realme RMX3231, Chrome, local dev server) (rmValdez, 2026-12-09).
- **Next steps:**
  1. After the next release: sign in, and cancel, with a real Facebook account on dev.foxpassport.com at phone width.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `fix/narrow-screen-facebook-sign-in`.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#297` (https://github.com/FORHU/fox-passport-republic-app/issues/297), closed (merged to staging).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-09

## Objective

Phone-width web users can sign in or sign up with Facebook, as desktop users already can. Part of [google-facebook-login](../../../../tasks/rmValdez/google-facebook-login.md).

## Affected repositories

- `fox-passport-republic-app`: narrow-screen auth page and Facebook callback.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-09-narrow-screen-facebook-sign-in/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-09-narrow-screen-facebook-sign-in/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-09-narrow-screen-facebook-sign-in/diagrams.md)

## Requirements

- **In scope:** app#297 acceptance: button in login and sign-up at narrow width, disabled during a request, no error toast on cancel, tests.
- **Out of scope:** native Facebook SDK on mobile (`FACEBOOK_NATIVE=false`), Google cancel behaviour, Page sharing.
