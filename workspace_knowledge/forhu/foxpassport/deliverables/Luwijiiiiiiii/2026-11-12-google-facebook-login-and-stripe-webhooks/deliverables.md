---
title: Google and Facebook Login, then Stripe Webhooks Deliverables & Execution Plan
status: active
updated: 2026-11-12
created_by: Luwijiiiiiiii
updated_by: []
---

# Google and Facebook Login, then Stripe Webhooks: Deliverables & Implementation Plan

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/Luwijiiiiiiii/2026-11-12-google-facebook-login-and-stripe-webhooks/deliverables.md`.
Luwijiiiiiiii's (Luigi's) deliverables for **Thu 12 to Fri 20 November 2026**:

- **Today and Friday (Thu 12 to Fri 13):** Google and Facebook Login on the website and the Android app.
- **Next week (Mon 16 to Fri 20):** Stripe webhooks.

Design: [architecture.md](architecture.md). Plain-language guide: [diagrams.md](diagrams.md). Task record: [google-facebook-login.md](../../../tasks/Luwijiiiiiiii/google-facebook-login.md).

## Team context (same dates)

| Who | Work | Plan |
|---|---|---|
| Luwijiiiiiiii (Luigi) | Google and Facebook Login (Thu 12 to Fri 13), then Stripe webhooks (next week) | This file |
| rmValdez | Provider rollout close-out, then the Outdoor Games plan | [2026-11-12-provider-rollout-and-outdoor-games](../../rmValdez/2026-11-12-provider-rollout-and-outdoor-games/deliverables.md) |
| eyyannnn (Ian) | Rewards revision completion | [2026-11-12-rewards-revision-completion](../../2026-11-12-rewards-revision-completion/deliverables.md) |

---

## 1. Deliverables Breakdown

### Today and Friday: Google and Facebook Login

1. **Google console set up** (done 12 Nov): consent screen scopes, Web client redirect URIs and origins, an Android client for Luigi's debug key. iOS deferred.
2. **Unverified accounts can link Google/Facebook** (api#235, PR api#329): sign-in with an unverified email asks for the emailed code; once verified, Google links to the existing account.
3. **Clear message instead of `account_not_linked`** (app#292, PR app#294; mobile#323, PR mobile#417).
4. **The phone asks which Google account to use again** after a sign-out or a refused sign-in (PR mobile#417).
5. **Facebook Login working** on the website and Android: Meta app Live, Android native config, `FACEBOOK_*` in the API `.env.example`, a Facebook button on the narrow-screen web sign-in page.
6. **Released and checked:** PRs merged to `staging`, released to `main` (the lead's call), then checked on `dev.foxpassport.com` and on a phone.

### Next week: Stripe webhooks

7. **Webhook health check on the test server:** confirm `STRIPE_WEBHOOK_SECRET` reaches the deployed API and that the Stripe dashboard endpoint is subscribed to every event the code handles.
8. **One idempotent path for every event:** route all handled events through the stored `PaymentProviderEvent` check, not only the Checkout Session ones.
9. **Gaps closed:** a failed payment updates the booking or invoice instead of only logging; the events the code handles match the events Stripe sends.
10. **Webhook tests and a written test procedure** (Stripe CLI `stripe listen` / `stripe trigger` against a local API).

The exact scope of 8 and 9 is Pending until it is confirmed with the lead on Mon 16 and has issues on board #29.

---

## 2. Step-by-Step Implementation Process

- [x] **Phase 1: Google console and contracts (Thu 12)**
  - [x] Consent screen: `openid`, email, profile; branding domain and privacy link.
  - [x] Web client: `http://localhost:6002` and `https://dev.foxpassport.com` callbacks (`/api/auth/callback/google`) and origins.
  - [x] Android client for `com.foxpassport.app` with Luigi's debug SHA-1.
  - [ ] Publish the consent screen if Audience still says Testing.

- [x] **Phase 2: Server logic (Thu 12)**
  - [x] API: `requireEmailVerification`, code mailed on a refused sign-in, "User already exists" kept on sign-up (PR api#329).
  - [x] Tests: `tests/auth.email-verification.spec.ts`; existing auth specs verify their accounts.

- [x] **Phase 3: Clients (Thu 12)**
  - [x] Web: `account_not_linked` message on both callbacks (PR app#294).
  - [x] Mobile: Google/Facebook sign-out, `SocialAccountNotLinkedFailure`, l10n message (PR mobile#417).

- [x] **Phase 4: Verification (Thu 12)**
  - [x] API validate, rbac, lint, build; tests (1 flaky brute-force timeout noted in the PR).
  - [x] Web validate, lint, type-check, test, build.
  - [x] Mobile format, analyze, isolation, tests.
  - [x] `/code-reviewer`: no blockers; suggestions applied.
  - [x] CI passed on PRs api#329, app#294, mobile#417.

- [ ] **Phase 5: Facebook Login (Fri 13)**: branch `feat/facebook-sign-in` (API, app, mobile) from `staging` after PRs api#329, app#294, mobile#417 merged; issues api#235, mobile#323, app#297.
  - [ ] Meta app: Facebook Login redirect URIs, privacy and data-deletion URLs, switch to Live (fixes `email_not_found`).
  - [ ] Mobile native config (Facebook app ID and client token); ask eyyannnn for local commit `569c47f` or redo it.
  - [x] API `.env.example`: `FACEBOOK_APP_ID`, `FACEBOOK_APP_SECRET` (already on `staging`).
  - [ ] Web: Facebook button on `MobileAuthPage.tsx` (app#297).
  - [ ] Check `/auth/sign-in/social` with a Facebook access token from the phone.

- [ ] **Phase 6: Release and check (Fri 13)**
  - [ ] Lead decides on api#329, merges the three PRs, releases `staging` → `main`.
  - [ ] `dev.foxpassport.com` and phone: new account, existing verified account, unverified account (code, then link), sign out then account picker.

- [ ] **Phase 7: Stripe webhooks (Mon 16 to Fri 20)**
  - [ ] Mon: confirm scope with the lead; create issues on board #29; check `STRIPE_WEBHOOK_SECRET` and the dashboard endpoint's event list.
  - [ ] Tue to Wed: one idempotent dispatch for all handled events; handle `payment_intent.payment_failed`.
  - [ ] Thu: tests for each event (signature, duplicate delivery, unknown event); Stripe CLI procedure.
  - [ ] Fri: checks, `/code-reviewer`, PR to `staging`; weekly report.

---

## 3. Acceptance Criteria

- [ ] AC-1: A new user, an existing verified user, and an unverified user (after verifying) can all sign in with Google on `dev.foxpassport.com` and on the Android app.
- [ ] AC-2: The same for Facebook, with the Meta app Live.
- [ ] AC-3: `account not linked` shows the clear message on web and mobile; sign-out makes the phone ask which Google account to use.
- [x] AC-4: All quality gates pass on the three login PRs, and CI is green.
- [ ] AC-5: Stripe webhooks: every handled event is processed once even when Stripe delivers it twice, and a failed payment is visible on the booking.
- [ ] AC-6: Released to `main` and checked on the test server.

## 4. Known limits

- Android: only builds signed with a registered key can use Google. Other developers' APKs and Google Play need the release keystore and Play App Signing SHA-1s.
- iOS Google and Facebook: not set up (deferred).
