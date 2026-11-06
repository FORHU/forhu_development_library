---
title: Stripe payments on a sandbox — API plan
status: draft
created: 2026-11-05
created_by: averie-gaspar
updated: 2026-11-05
updated_by: []
---

# Stripe payments on a sandbox — API plan

How to get Stripe payments working end to end in `fox-passport-republic-api` against a
**Stripe sandbox (test mode)**, then close the remaining payment gaps. Web and mobile are out
of scope here; they only need the matching publishable key (see [§2](#2-configuration)).

Stripe is **not** a greenfield integration: both checkout flows, Connect onboarding, payouts,
refunds, vouchers and webhooks already exist on `staging`. This plan is about making them
run correctly on a sandbox, proving it, and fixing what the proof turns up. Every code fact
below was read from `origin/staging` on 2026-11-05; items marked **Pending** were not verified.

## 1. What exists today

| Piece | Where | Notes |
|---|---|---|
| Stripe SDK | `stripe` ^18, `apiVersion: "2025-08-27.basil"` | 14 separate `new Stripe(STRIPE_SECRET_KEY \|\| "")` clients across services |
| Config | `src/config.ts:110-129` | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_CONNECT_RETURN_URL`, `STRIPE_CONNECT_REFRESH_URL` (the last two default off `FRONTEND_URL`) |
| Flow A — direct booking | `payment.service.ts`, `POST /v1/payments/create-intent` | PaymentIntent; confirmed by `payment_intent.succeeded` |
| Flow B — Central Payment | `event-checkout.service.ts`, `partnership-checkout.service.ts`, `providers/stripe-adapter.ts`, `webhook.service.ts` | Checkout Session; confirmed by `checkout.session.completed` / `.expired` |
| Connect | `stripe-connect.service.ts` | Express accounts (no `country` set, so they take the platform account's country); `account.updated` keeps `User.stripe*` flags current |
| Payouts | `payout/payout.service.ts` `fireTransfer` | `stripe.transfers.create` in `php`, `transfer_group` = source id, **no `source_transaction`** |
| Webhook | `POST /api/v1/payments/webhook`, raw body (`src/app.ts:59`), `payment.controller.ts` | One endpoint, one secret, idempotent via `WebhookSvc.processEventWithIdempotency` |
| Events handled | `payment_intent.succeeded`, `payment_intent.payment_failed`, `charge.refunded`, `refund.updated`, `account.updated`, `checkout.session.completed`, `checkout.session.expired` | |
| Currency | `php` | |
| Tests | 16 Vitest files under `tests/` (checkout, webhook, refunds, payouts, Connect) | Mocked Stripe; nothing calls a real sandbox |

Background: the API's own `docs/PAYMENTS.md` (money model, both flows, refunds, disputes,
vouchers). Its "Summary of gaps" is stale — see [§6](#6-phase-4--close-the-known-gaps).

## 2. Configuration

One Stripe **sandbox** shared by everyone on dev, so Connect accounts, customers and webhook
history line up across API, web and mobile.

| Variable | Repo | Value |
|---|---|---|
| `STRIPE_SECRET_KEY` | API | `sk_test_…` from the sandbox |
| `STRIPE_WEBHOOK_SECRET` | API | `whsec_…` — from `stripe listen` locally, from the Dashboard endpoint on dev |
| `STRIPE_CONNECT_RETURN_URL` / `_REFRESH_URL` | API | Leave unset locally (defaults to `FRONTEND_URL`); set for dev |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | app | `pk_test_…`, same sandbox |
| `STRIPE_PUBLISHABLE_KEY` | mobile | `pk_test_…`, same sandbox |

Keys never go in Git. Dev deploys read them from GitHub Actions secrets (`deploy-dev.yml`).
Whether the current dev secrets are sandbox keys: **Pending** (check with whoever owns the
Stripe account).

## 3. Phase 0 — Sandbox account setup (no code)

1. **Confirm the platform account's country and currency. Do this first — it can block
   everything else.** The API charges and transfers in `php` and creates Express accounts in
   the platform's country. Stripe's Connect support differs by country: confirm in the
   sandbox that (a) PHP charges work, (b) Express accounts can be created and onboarded in
   the intended country, and (c) PHP transfers to them succeed. If the platform account's
   country can't host Connect Express accounts, the payout design needs a decision before
   any other phase (cross-border payouts, a different platform entity, or a different
   payout method). **Pending.**
2. Enable **Connect** in the sandbox, with Express accounts and platform branding.
3. Create the sandbox's API keys and share them through the team's secret store, not chat.
4. Decide who owns the sandbox (Dashboard access, key rotation).

## 4. Phase 1 — Make the API sandbox-safe (small code changes)

Target branch: `fix/stripe-sandbox-config` from `staging`.

1. **Fail fast on a missing key.** Today every client does `STRIPE_SECRET_KEY || ""`, so a
   missing key surfaces as a confusing Stripe auth error on the first payment, not at boot.
   Validate both secrets at startup.
2. **Guard against live keys outside production.** Refuse to boot with `sk_live_…` unless
   `NODE_ENV=production` (and the reverse warning in production with `sk_test_…`).
3. **One shared Stripe client.** Replace the 14 `new Stripe(...)` calls with one module
   (for example `src/infrastructure/stripe.ts`) so the key, API version and guard live in
   one place. Check `pnpm validate` accepts its layer, and update every `vi.mock()` path
   that targets the old clients (API `AGENTS.md` §6).
4. **Connect webhook secret.** `account.updated` for connected accounts is a *Connect*
   event. Locally `stripe listen` forwards both kinds with one secret, but in the Dashboard
   an endpoint listens to either your account or connected accounts, each with its own
   signing secret. Either add `STRIPE_CONNECT_WEBHOOK_SECRET` and try both secrets in
   `constructEvent`, or confirm how dev is configured today. **Pending.**

## 5. Phase 2 — Webhooks on the sandbox

**Local:** install the Stripe CLI, then

```bash
stripe login
stripe listen --forward-to localhost:6002/api/v1/payments/webhook
```

Copy the printed `whsec_…` into the local `.env` as `STRIPE_WEBHOOK_SECRET`.

**Dev:** in the sandbox Dashboard add an endpoint at `<dev API URL>/api/v1/payments/webhook`
for these events (and a Connect endpoint for `account.updated`, per Phase 1 step 4):

- `payment_intent.succeeded`, `payment_intent.payment_failed`
- `checkout.session.completed`, `checkout.session.expired`
- `charge.refunded`, `refund.updated`
- `account.updated` (connected accounts)

Check: `stripe trigger payment_intent.succeeded` reaches the API, verifies, and is
recorded once in `PaymentProviderEvent`; resending it from the Dashboard is a no-op.

## 6. Phase 3 — End-to-end runs on the sandbox

Run each scenario against a local or dev API on the sandbox. For each one, record the
result (pass, fail, blocked) and the Stripe object IDs in the task record.

**Test data:**
- Cards: `4242 4242 4242 4242` (succeeds), `4000 0000 0000 9995` (declined),
  `4000 0027 6000 3184` (3D Secure).
- **Payouts need an available balance.** Transfers are made without `source_transaction`,
  so they draw from the platform's *available* balance, and test-mode funds start as
  pending. Use `4000 0000 0000 0077` (funds available immediately) for payments whose
  payouts you test, or the transfer fails with insufficient funds and the `Payout` is
  marked `failed`.
- Providers: onboard at least two Express accounts through the real onboarding link with
  Stripe's test onboarding data, so `stripePayoutsEnabled` is true.

| # | Scenario | Expected |
|---|---|---|
| 1 | Provider Connect onboarding | Express account created; `account.updated` sets `stripeChargesEnabled`/`stripePayoutsEnabled`/`stripeOnboardingComplete` |
| 2 | Flow A: book a venue/asset/service, pay with 4242 | `Payment` paid, booking `confirmed`, **no payout yet** |
| 3 | Flow A: booking reaches `completed` | One `Payout` per provider, `paid`, a transfer in the sandbox |
| 4 | Flow A: declined card | `payment_intent.payment_failed` recorded; booking not confirmed |
| 5 | Flow B: event checkout, pay on the hosted page | `Invoice` paid; venue/asset/service payouts wait for `completed` |
| 6 | Flow B: abandon the session until it expires (or expire it via API) | `checkout.session.expired` handled; voucher **not** redeemed |
| 7 | Flow B: event checkout with a voucher | Discount applied; `VoucherRedemption` created only after payment |
| 8 | Sponsorship checkout | Invoice paid, sponsorship payout transferred **immediately** (current behavior) |
| 9 | Cancel with refund (full and partial per policy) | `Refund` created; `charge.refunded`/`refund.updated` update it; payouts reversed where applicable |
| 10 | Provider without Connect | `Payout` marked `failed`, no transfer, no crash |
| 11 | Webhook replay | Resending any event changes nothing |
| 12 | Concurrent event checkout | Advisory lock: only one live Checkout Session per event |

Scenarios 5–8 are the web app's long-open `docs/NEXT.md` item ("Central Payment in Stripe
test mode, on dev"), which has never been run.

## 7. Phase 4 — Close the known gaps

Ordered by risk. Each is its own branch and issue. Re-check against `staging` before starting.

| Gap | Status on `staging` | Work |
|---|---|---|
| Gateway fee is a placeholder (`itemAmount * 0.029 + 15 * itemRatio`, `payment/payout.service.ts:61`) | Open | Read the real fee from the charge's `balance_transaction` and store it; providers' payout amounts depend on it |
| Sponsorship payouts settle on invoice paid, no hold | Open, deliberate | **Product decision** — accept, or hold until the sponsored event ends / a dispute window passes |
| `totalAmount` required on `createBooking` but ignored (`booking.controller.ts:95`) | Leftover of a fixed gap | Make it optional; clients that still send it keep working |
| `lockedAt`/`releasedAt`/`stripeTransferId` on three `Event*Transaction` models unused | Open | Drop with a hand-reviewed migration (destructive; API `AGENTS.md` §5) — after the sponsorship decision, in case a hold design wants them |
| `docs/PAYMENTS.md` lists fixed gaps as open | Stale | Update the summary and §1b, §1c, §2 |
| Booking-level disputes may not appear in the admin Disputes tab | **Pending** (reported 12 Sep in the app's `NEXT.md`) | Verify, then fix in the API's admin disputes query if still true |

## 8. Phase 5 — Automated tests

- Keep CI off the real Stripe network: extend the existing mocked tests rather than calling
  the sandbox from CI.
- Add webhook fixture tests for any event type without one (compare the handled-events list
  in [§1](#1-what-exists-today) to the `tests/` files).
- Add tests for each Phase 1 and Phase 4 change (startup guard, shared client, real fee).
- Every change runs the API's five checks: `pnpm validate`, `pnpm validate:rbac`,
  `pnpm lint`, `pnpm test`, `pnpm build`.

## 9. Out of scope (for later)

Going live: live keys and a live webhook endpoint, live Connect onboarding review, payout
schedule, tax and receipts, Radar rules, and the web/mobile changes (mobile still has no
event or sponsorship checkout).

## 10. Open decisions

1. Platform account country and whether PHP Connect payouts work there (Phase 0, step 1).
2. Who owns the sandbox and its keys.
3. Connect webhooks: a second secret, or a different setup (Phase 1, step 4).
4. Sponsorship payout timing (Phase 4).
