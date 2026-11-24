---
title: Return to the app after Stripe payout setup (mobile#476), architecture
status: active
updated: 2026-11-20
created_by: Luwijiiiiiiii
updated_by: []
---

# Return to the app after Stripe payout setup (mobile#476)

Follow-up to mobile#465 (payout setup opened in the app). Decided 2026-11-20 by Luwijiiiiiiii: a web handoff page, not https App Links / Universal Links.

## How it works

1. **Mobile** asks `POST /stripe-connect/onboard` with body `{ "client": "mobile" }` (native builds only; the Flutter web build sends no body).
2. **API** picks the account link's `return_url` and `refresh_url` from an allowlist by `client`. It never takes a URL from the request.
   - `web` (default, no body): `STRIPE_CONNECT_RETURN_URL` / `STRIPE_CONNECT_REFRESH_URL`, unchanged.
   - `mobile`: `STRIPE_CONNECT_MOBILE_RETURN_URL` / `STRIPE_CONNECT_MOBILE_REFRESH_URL`, defaulting to `<FRONTEND_URL>/stripe-connect/app-return` and `/stripe-connect/app-refresh`.
3. **Web** pages `/stripe-connect/app-return` and `/app-refresh` (public, `noindex`) call `window.location.replace("foxpassport://app/stripe/return" | ".../refresh")` and show an "Open FoxPassport" button for a browser that won't follow the automatic redirect.
4. **Mobile** opens Stripe with `flutter_web_auth_2` (`callbackUrlScheme: foxpassport`): Custom Tabs on Android, `ASWebAuthenticationSession` on iOS. The session closes itself when the `foxpassport://` link fires.
   - `/stripe/return` → read the Stripe status and payouts again; from the Event overview, go to Earnings.
   - `/stripe/refresh` → ask the API for a new link and open it (at most 3 links in a row).
   - Closed by hand → read status and payouts again.
   - Auth session unavailable → falls back to the #465 in-app browser plus a refresh when the app resumes.

## How it collides / integrates with the project

- **API:** `stripe-connect` controller (body parsing) and service (URL choice), plus `config.ts`. No schema change. Web onboarding is unchanged when no `client` is sent.
- **Web:** two new public routes outside `PROTECTED_ROUTES`; no data fetching, no caching concerns.
- **Mobile:** `PayoutSetupController.open()` now returns `PayoutSetupResult` (`failed` / `returned` / `left`) instead of `bool`; callers are Earnings and the Event overview. `flutter_web_auth_2` was already a dependency; Android already declares its `CallbackActivity` for the `foxpassport` scheme. iOS needs no URL-scheme entry for `ASWebAuthenticationSession`.
- **Branches:** the mobile part goes on `feat/stripe-payout-followups` with #465 (its code is not on `staging` yet), so one phone test and one PR cover both. API and web use `feat/stripe-onboarding-app-return` from `staging`.
- **Security:** the only input is an enum. Return URLs come from server config, so this is not an open redirect. The handoff page carries no tokens or account data.
- **Edge cases:** iOS shows its system "wants to use stripe.com to sign in" prompt before the session; that is standard for `ASWebAuthenticationSession`. A browser that blocks the automatic redirect still has the button.

## Data flow

```mermaid
sequenceDiagram
  participant M as Mobile app
  participant A as API
  participant S as Stripe
  participant W as Web handoff page
  M->>A: POST /stripe-connect/onboard {client: mobile}
  A->>S: accountLinks.create(return/refresh = web handoff URLs)
  A-->>M: { url }
  M->>S: open url in auth session
  S->>W: redirect to /stripe-connect/app-return (or app-refresh)
  W->>M: foxpassport://app/stripe/return (or /refresh)
  Note over M: session closes; refresh status / open a new link
```
