---
title: Testing Stripe payments on the sandbox with Postman
status: draft
created: 2026-11-05
created_by: averie-gaspar
updated: 2026-11-05
updated_by: []
---

# Testing Stripe payments on the sandbox with Postman

How to test every Stripe payment flow of `fox-passport-republic-api` against the **Stripe
sandbox (test mode)** from Postman, with no web or mobile app. Part of
[the sandbox plan](../requirements/stripe-sandbox-payments-plan.md), Phase 3.

Files in this folder:

| File | What it is |
|---|---|
| `stripe-sandbox.postman_collection.json` | 68 requests in 11 folders, run in order |
| `stripe-sandbox.postman_environment.json` | Variables; fill in `stripeSecretKey` locally, never commit it |

Routes, request bodies and seeded accounts were read from the API's `staging` branch on
2026-11-05. Nothing in this guide has been run yet; record results in [§7](#7-record-results).

## 1. How it works without a frontend

The web and mobile apps show Stripe's card form. Postman stands in for that form by calling
**Stripe's API directly** with the sandbox secret key:

```
Postman ──► API: create booking, create PaymentIntent  ──► returns paymentIntentId
Postman ──► Stripe: confirm that PaymentIntent with a test card (pm_card_visa)
Stripe  ──► stripe listen ──► API webhook  (payment_intent.succeeded marks it paid)
Postman ──► API: confirm, complete, cancel ... and check the result
```

Event and sponsorship checkout use a **Stripe-hosted page**: Postman creates it and prints
the URL, and you pay in a browser with card `4242 4242 4242 4242`.

## 2. Prerequisites (one time)

1. **Postman** (desktop app, so it can reach `localhost`).
2. **Stripe CLI** — already installed on this machine (`stripe --version`).
3. **The API running locally on `staging`:**
   ```bash
   git -C active_workspace/fox-passport-republic-api fetch origin
   git -C active_workspace/fox-passport-republic-api switch --no-track -c test/stripe-sandbox origin/staging
   cd active_workspace/fox-passport-republic-api
   pnpm install
   pnpm db:setup                 # generate client + run migrations (needs DATABASE_URL)
   pnpm exec prisma db seed      # seeded accounts below
   ```
   Redis must be running as well (`REDIS_HOST`/`REDIS_PORT` in `.env`).
4. **API `.env` has the sandbox keys:** `STRIPE_SECRET_KEY=sk_test_…` (already correct).
   `STRIPE_WEBHOOK_SECRET` is set in step 3.2 below.

## 3. Every test session

1. **Start webhook forwarding, against the right account.** The CLI is logged in to a
   different Stripe account ("Forhu AI") than the API's keys, so pass the key explicitly:
   ```bash
   stripe listen --api-key <STRIPE_SECRET_KEY from the API .env> \
     --forward-to localhost:6002/api/v1/payments/webhook
   ```
   Leave it running; every webhook delivery and its HTTP status appears here.
2. **Copy the `whsec_…` it prints** into the API `.env` as `STRIPE_WEBHOOK_SECRET`. The
   value in `.env` today does not match, so every webhook would fail with 400 until you do.
3. **Start the API:** `pnpm dev` (port 6002; `nodemon` reloads on `.env` changes).
4. **Smoke test the webhook:**
   ```bash
   stripe trigger payment_intent.succeeded --api-key <STRIPE_SECRET_KEY>
   ```
   In the `stripe listen` window, the delivery to `/api/v1/payments/webhook` must show
   `[200]`. A `[400]` means the `whsec_` is wrong. (The API log will say the booking is not
   found — expected, the triggered intent has no booking.)

## 4. Postman setup

1. **Import** both JSON files (File → Import).
2. Select the environment **FoxPassport API - Stripe sandbox (local)** (top right).
3. Set **`stripeSecretKey`** to the API's `sk_test_…` key, in the *Current value* column only
   (Current values stay on your machine; Initial values get shared if you export).
4. Defaults you can leave: `baseUrl` `http://localhost:6002`, seeded emails, `seedPassword`
   `Password123!`, `startDate`/`endDate` (a future date; change them if a run says the slot
   is taken).
5. Open the **Postman Console** (View → Show Postman Console): the requests print ids,
   statuses and the URLs you must open in a browser.

Seeded accounts used (all password `Password123!`):

| Role in the test | Email | Token variable |
|---|---|---|
| Payer (citizen) | `user@example.com` | `citizenToken` |
| Gear foxer (asset owner) | `gearfoxer@example.com` | `gearToken` |
| Service foxer | `servicefoxer@example.com` | `serviceToken` |
| Venue owner (mayor) | `mayor@example.com` | `mayorToken` |
| Event foxer (host) | `host@example.com` | `hostToken` |
| Admin | `admin@example.com` | `adminToken` |

Signing in from Postman **signs that account out everywhere else** (the API revokes other
sessions on password login). Use these seeded accounts, not your own.

## 5. Run the folders in order

Run a folder with right-click → *Run folder*, or request by request. Each request's tests
check the status and save the ids the next request needs.

| Folder | What you do | Pass when |
|---|---|---|
| **00 Sign in** | Run all six | Every request is 200 and saves a token |
| **01 Stripe Connect onboarding** | Run *Create onboarding link*, open the printed URL in a browser, complete Stripe's test onboarding (use Stripe's test values; choose "test bank account"). Repeat for the service foxer. Re-run *Connect status*. | Status shows charges and payouts enabled. Until then every payout is marked `failed` — expected. |
| **02 Gear booking** | Run in order. The *Stripe: pay intent* request confirms the payment with a test Visa. | Intent `succeeded`; `stripe listen` shows the webhook `[200]`; booking `confirmed`; after *Owner marks completed*, `/payouts/me` shows a payout and *Stripe: list transfers* shows a transfer to the owner's account |
| **03 Service booking** | Same as 02 | Same as 02 |
| **04 Venue booking** | Run in order | Booking `confirmed` after the webhook; *Confirm payment in API* is 200, or 400 because the webhook already settled it |
| **05 Failed card** | Run in order | Stripe answers `card_declined`; booking not confirmed |
| **06 Cancellations and refunds** | Run after 02–04 so there are paid bookings | Refunds created; *Stripe: list refunds* shows them `succeeded`; `stripe listen` shows `charge.refunded` and `refund.updated` delivered `[200]` |
| **07 Event checkout** | Needs `eventId` (see §6). Run *Create event checkout*, open the printed URL, pay with `4242 4242 4242 4242`, any future expiry, any CVC. Then poll *Invoice status*. For the expired case, create a fresh checkout and run *Stripe: expire the checkout session* instead of paying. | Invoice `paid` after `checkout.session.completed` `[200]`; for expiry, `checkout.session.expired` `[200]` and the invoice stays unpaid |
| **08 Sponsorship checkout** | Needs `proposalId` (see §6); sign in as the proposing partner | Invoice `paid`; a transfer appears **immediately** (current design) |
| **09 Webhook checks** | Run any time | Recent events listed; none stuck with `pending_webhooks > 0` |
| **10 Known-bug checks** | Run last | These **fail on purpose** today; see §8 |

**Webhook replay** (idempotency): copy an event id from *Stripe: list recent events* and run
`stripe events resend <evt_id> --api-key <key>`. The API must answer `[200]` and change
nothing (no second payment, no second payout).

**3-D Secure:** `pm_card_threeDSecure2Required` needs a browser to approve, so test it on a
hosted checkout page (07) with card `4000 0027 6000 3184` instead.

## 6. Data you need for folders 07 and 08

Bookings in 02–04 use the first asset, service and venue the listing returns. Event and
sponsorship checkout need records in a specific state, which the seed does not guarantee.
Find them in Prisma Studio (`pnpm exec prisma studio`):

- **`eventId` (folder 07):** an `Event` whose `clientId` is the payer's user id
  (`user@example.com`), that has a booking and at least one accepted, payable transaction.
  The API's errors tell you what is missing: *"only this event's client may pay for it"*,
  *"No payable transactions found for this event."*, *"This event has no booking to check
  out"*. If none exists, create one through the web app's event-request flow, or ask the
  team which seeded scenario (`organizer-scenario`, `test-scenario`) produces one.
- **`proposalId` (folder 08):** a `PartnershipProposal` of the sponsorship type, status
  accepted, with an amount, proposed by the account you sign in as. Errors: *"Proposal must
  be accepted before payment"*, *"only the proposing partner may pay this proposal"*.

Put both ids in the environment.

## 7. Record results

Copy this into your task record and fill it in:

| # | Scenario | Result (pass / fail / blocked) | Stripe ids | Notes |
|---|---|---|---|---|
| 1 | Connect onboarding | | | |
| 2 | Gear booking paid + webhook | | | |
| 3 | Gear booking completed → payout + transfer | | | |
| 4 | Service booking paid → payout | | | |
| 5 | Venue booking paid + confirmed | | | |
| 6 | Declined card | | | |
| 7 | Cancel with refund (venue, gear, provider-cancel) | | | |
| 8 | Event checkout paid | | | |
| 9 | Event checkout expired | | | |
| 10 | Sponsorship paid → immediate transfer | | | |
| 11 | Webhook replay changes nothing | | | |
| 12 | Known-bug checks (folder 10) | | | |

## 8. Expected failures and why

Known from reading the code on 2026-11-05; confirm them, don't be surprised by them:

- **Folder 10, BUG 1:** gear and service `…/confirm` accept a made-up `transactionId` and
  mark the booking paid without asking Stripe. Expected today: **200** (should be 4xx).
- **Folder 10, BUG 2:** `create-intent` charges the `amount` the client sends, and the
  booking is confirmed after a 1-peso payment. Expected today: **200 and confirmed**.
- **Folder 10, BUG 3:** a second checkout on the same event leaves the first Stripe page
  payable; paying both charges twice. Expected today: **both payments recorded**.
- **Payouts may fail on currency.** The sandbox account is a **US account settling in
  USD**, while the API transfers in `php`. If *Owner marks completed* leaves the payout
  `failed` even with onboarding done, check the API log for the Stripe error; a currency or
  balance error confirms it. Note it as **blocked** and raise it (plan, open decision 1).
- **Connected accounts are US accounts** (the platform's country), so test onboarding asks
  for US-style test details.
- **Webhooks for gear/service PaymentIntents** may log a "booking not found" error, because
  the webhook looks only in the event-booking table; the `…/confirm` call is what records
  those payments today. Note what you see.

## 9. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Webhook `[400]` in `stripe listen` | `STRIPE_WEBHOOK_SECRET` doesn't match this `stripe listen` session | Copy the `whsec_` it printed into `.env`; let nodemon restart |
| No webhooks arrive at all | `stripe listen` is on the CLI's logged-in account | Restart it with `--api-key <sk_test…>` |
| Sign-in 401 | Seed not run, or wrong password | `pnpm exec prisma db seed`; password `Password123!` |
| `401` on other requests | Token missing or signed out by a later sign-in | Re-run that account's sign-in request |
| *"Please verify your email address before booking"* | The account isn't verified | Use the seeded accounts, which are |
| Stripe request `401` | `stripeSecretKey` not set in the Postman environment | Set the Current value |
| Intent stays `requires_action` | The test card needs 3-D Secure | Use `pm_card_visa`, or test 3DS on the hosted page |
| Payout `failed` | Provider not onboarded, or currency/balance (see §8) | Finish onboarding; check the API log |
| Booking slot conflict | `startDate`/`endDate` already booked | Change both in the environment |
