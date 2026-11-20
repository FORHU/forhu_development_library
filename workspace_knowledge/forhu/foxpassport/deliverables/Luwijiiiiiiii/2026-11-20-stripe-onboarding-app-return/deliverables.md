---
title: Return to the app after Stripe payout setup (mobile#476), execution plan
status: active
updated: 2026-11-20
created_by: Luwijiiiiiiii
updated_by: []
---

# Execution plan (mobile#476)

## Deliverables

- API: `client: mobile` on `POST /stripe-connect/onboard`, mapped to allowlisted URLs.
- Web: `/stripe-connect/app-return` and `/stripe-connect/app-refresh` handoff pages.
- Mobile: auth-session onboarding that closes on return, refreshes status, opens a new link when expired, and shows Earnings.

## Steps

1. **Contracts:** request body `{ client?: "web" | "mobile" }`; app links `foxpassport://app/stripe/return` and `/stripe/refresh`.
2. **API** (`feat/stripe-onboarding-app-return`): config `STRIPE_CONNECT_MOBILE_RETURN_URL` / `_REFRESH_URL`; controller validates `client`; service chooses URLs; tests; `docs/PAYMENTS.md` note.
3. **Web** (`feat/stripe-onboarding-app-return`): handoff component and two pages; component test.
4. **Mobile** (`feat/stripe-payout-followups`, with #465): `runStripeForm` via `flutter_web_auth_2`; controller loop and result; Earnings and Event overview; tests; untrack stray `android/.kotlin` files.
5. **Verification:** API five checks; web five checks; mobile format, analyze, isolation, tests.
6. **Phone test (Luwijiiiiiiii):** Android and iOS against an API and web that have this change. Finish Stripe's form → app returns to Earnings with the new status; open an expired link → a new one opens.
7. **PRs to `staging`:** API and web first; mobile after the phone test (`Closes #465`, `Closes #476`).

## Acceptance criteria

- [ ] On Android and iOS, finishing Stripe's form returns to Earnings with the updated status, without closing the browser by hand.
- [ ] An expired link opens a new one.
- [ ] Web onboarding unchanged (no `client` → web URLs).
