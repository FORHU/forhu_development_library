---
title: Stripe payout setup — Connect webhook, settled transfers, payout retries, chargebacks
status: done
updated: 2026-11-18
created_by: Luwijiiiiiiii
updated_by: [Luwijiiiiiiii]
owner: Luwijiiiiiiii
---

# Stripe payout setup — Connect webhook, settled transfers, payout retries, chargebacks

## Status and resume point

- **State:** done. PR #375 merged into `staging` on 2026-11-16 (merged by rmValdez); api#363 closed 2026-11-17 (Luwijiiiiiiii, 2026-11-18)
- **Done so far:** gap analysis of `staging` `d67f021` against the Event payment flow PDF (#264): 6 API gaps (G1–G6), plus web commission screen and mobile onboarding left for separate issues; issue api#363 created, board `In progress`, Size L; branch `feat/stripe-payout-setup` from `origin/staging` `d67f021`; deliverables package written (Luwijiiiiiiii, 2026-11-16)
- **Done so far (cont.):** Phases 1–4 implemented, uncommitted (Luwijiiiiiiii, 2026-11-16):
  - migration `20261116100000_add_payout_retry_and_payment_disputes` (additive: `PayoutFailureReason` enum `not_onboarded|stripe_error|source_refunded`, `payouts.sourceChargeId/failureReason/failureMessage/transferAttempts`, `payment_disputes`), applied to the local **test** database only;
  - `STRIPE_CONNECT_WEBHOOK_SECRET` + production startup check (`src/utils/stripe-env.ts`), `deploy-dev.yml` passes the new secret;
  - webhook verifies with either secret (`src/utils/stripe-webhook.ts`); `account.updated` and `charge.dispute.*` idempotent;
  - `fireTransfer` rewrite: `source_transaction` (balance fallback), attempt claim, `metadata.payoutId`, key `payout:<id>:<n>`, pre-retry lookup, failure reasons; onboarding retry; `reversePayoutForSource` marks `source_refunded`;
  - admin `GET /v1/admin/payouts`, `POST /v1/admin/payouts/:id/retry` (audited), `GET /v1/admin/payment-disputes`; `PaymentDisputeSvc`;
  - docs: `PAYMENTS.md` §2/§3/§6 + gaps 8–10, ADR 0002 addendum, `.env.example`;
  - tests: `stripe-env.spec.ts`, `stripe-webhook.verify.spec.ts`, `payout.stripe-setup.spec.ts` (20 tests).
  - Checks: validate pass, validate:rbac pass, lint pass, build pass, test pass (167 files, 2,112 passed, 5 skipped). `/code-reviewer`: no blockers; charge resolution now once per PaymentIntent per Event booking.
- **Done so far (cont.):** local Stripe test, Luwijiiiiiiii's own sandbox `acct_1UcEHFF0Tmg3xeWz` (Luwijiiiiiiii, 2026-11-16): Direct venue booking `cf08a523` paid (₱84,000), checked in as its organizer (venue owner, seeded `partner@example.com`): payout `146362b2` ₱80,000 `failed`/`not_onboarded`, `sourceChargeId` `ch_3UcKFiF0Tmg3xeWz0Zd5bepQ`, 0 attempts — as designed. Committed `3ddebf9`, merged `origin/staging` (no conflicts); validate, validate:rbac, lint, build pass after the merge.
- **Not tested for real:** onboarding → automatic retry → transfer. The new sandbox refuses Accounts v1 (`stripe.accounts.create`, staging code): "Stripe no longer recommends Accounts v1 for new Connect integrations… POST /v2/core/accounts". The team's FoxPassport sandbox (`acct_1TQkfCANSxp9smLe`) still creates v1 Express accounts (latest 2026-11-13).
- **Follow-ups (outside this task; none block it):**
  1. At home: test onboarding on the FoxPassport sandbox — its keys in the API and web `.env`, `stripe listen --api-key <its sk_test> --events payment_intent.succeeded,payment_intent.payment_failed,charge.refunded,refund.updated,account.updated,charge.dispute.created,charge.dispute.updated,charge.dispute.closed --forward-to localhost:6002/api/v1/payments/webhook --forward-connect-to localhost:6002/api/v1/payments/webhook`, its `whsec_` in the API `.env`; book, check in as the organizer, onboard the venue owner (US test values), expect the payout `paid` and a transfer with `metadata.payoutId`. `.env` changes on the office machine don't travel.
  2. Before `staging` is delivered to `main` (`dev.foxpassport.com` deploys from `main`): GitHub secrets `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` set for `deploy-dev` (else dev crash-loops), Connect endpoint + `STRIPE_CONNECT_WEBHOOK_SECRET` (Stripe admin).
  3. Decide: skip ₱0 payouts. Check-in creates an `event_host_markup` payout of ₱0 for a Direct venue booking (staging does too); the onboarding retry would send it and Stripe refuses ₱0 transfers (`stripe_error`). Small guard in `createAndFire`, here or separately.
  4. Draft follow-up issues: Accounts v2 for Connect onboarding (new platforms refuse v1; stripe-node 18.5 has no v2 accounts; a new platform also has to finish Connect setup — losses collector); web check-in says "payout released" when the payout waits for onboarding; Direct venue booking's invoice stays `pending` after the confirm-payment path; web commission screen; mobile Stripe onboarding; web admin screens for failed payouts / disputes.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (library PR https://github.com/FORHU/forhu_development_library/pull/164 merged into `staging` 2026-11-18, CI pass); `fox-passport-republic-api`: `feat/stripe-payout-setup`, clean, fast-forwarded to `origin/staging` `95d9578` on 2026-11-18 (kept, never deleted); PR https://github.com/FORHU/fox-passport-republic-api/pull/375 merged into `staging`
- **PR mode:** `auto` (visibility: `ready`; default, none recorded in the project or repository README). PR opened at Luwijiiiiiiii's request before the onboarding test, so work can continue at home.
- **Issues:** `fox-passport-republic-api#363` (https://github.com/FORHU/fox-passport-republic-api/issues/363), closed (merged to staging), board status `QA Verified`
- **Blockers and open questions:** Pending: whether a Connect webhook endpoint exists in the Stripe dashboard (needs a Stripe admin); platform account country / cross-border setup for PH recipients (owner); whether a Foxer can join an Event before onboarding (owner).
- **Last verified:** 2026-11-18

## Objective

Make the Stripe side of the #264 Event payment flow safe for real money: every payout reaches the Foxer or sits in a visible, retryable failed state; nothing is paid twice; chargebacks are recorded; a misconfigured deploy fails at startup.

## Affected repositories

- `fox-passport-republic-api`: webhook, payouts, admin endpoints, schema, config, docs.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-16-stripe-payout-setup/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-16-stripe-payout-setup/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-16-stripe-payout-setup/diagrams.md)

## Requirements

- **In scope:** G1–G6 in the architecture (§1).
- **Out of scope:** web commission screen, mobile Stripe onboarding, admin UI, onboarding gate, cross-border setup, #264 T8.3 / T11 (averie-gaspar).

## Acceptance criteria

See issue api#363 and [deliverables.md §3](../../deliverables/Luwijiiiiiiii/2026-11-16-stripe-payout-setup/deliverables.md).

## Testing requirements

API `AGENTS.md` §9: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`. Run API tests from PowerShell with an uppercase `C:` path (`vi.mock` doesn't apply from Git Bash `c:/`).

## Dependencies and open questions

See the resume point's blockers.

## Implementation notes

## QA outcomes

2026-11-16, local, test database `foxpassportrepublic_test`: `pnpm validate` passed; `pnpm validate:rbac` passed; `pnpm lint` passed; `pnpm build` passed; `pnpm test` passed (167 files, 2,112 tests, 5 skipped). Not run: real Stripe test-mode calls (Stripe CLI) — pending the developer's own test.

2026-11-16, after merging `origin/staging` (test database migrated with staging's 3 migrations first): validate, validate:rbac, lint, build passed; `pnpm test` 173 files, 2,205 passed, 4 files failed by timeout / rate-limit under full-suite load (`auth.session-replace`, `better-auth.brute`, `password-policy`, `profile.update`), all 4 passed on their own (61/61).

2026-11-16, manual, Stripe sandbox `acct_1UcEHFF0Tmg3xeWz`: Direct venue booking `cf08a523` paid ₱84,000 → check-in as organizer → payout `146362b2` ₱80,000 `failed`/`not_onboarded`, `sourceChargeId` set, 0 attempts: pass. Onboarding → retry → transfer: not run (sandbox refuses Accounts v1).

## Known limitations

- The per-line charge mapping for Event bookings (`eventPaymentReferences`) has no test of its own; the existing Event integration tests don't complete a booking.
- A cancellation that lands while a transfer is in flight can still end with the payout `paid` (the transfer went through); pre-existing race, now visible as a paid payout on a refunded line.
- `account.updated` retries a user's waiting payouts inside the webhook request; a user with very many could exceed Stripe's webhook timeout (a redelivery is safe: attempts are claimed).

## Permanent documentation updated
