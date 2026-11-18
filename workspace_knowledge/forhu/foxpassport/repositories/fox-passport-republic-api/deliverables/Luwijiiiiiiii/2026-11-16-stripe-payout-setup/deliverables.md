---
title: Stripe payout setup Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-11-16
created_by: Luwijiiiiiiii
updated_by: []
---

# Stripe payout setup Deliverables & Implementation Plan

Issue [api#363](https://github.com/FORHU/fox-passport-republic-api/issues/363) · branch `feat/stripe-payout-setup` · design in [architecture.md](architecture.md).

---

## 1. Deliverables Breakdown

| ID | Deliverable | Gap |
|---|---|---|
| D1 | Webhook verifies against the platform or Connect secret; `account.updated` idempotent | G1 |
| D2 | Transfers funded from the client's charge (`source_transaction`) | G2 |
| D3 | Failure reasons, auto-retry on onboarding, admin list + retry | G3 |
| D4 | Pay-once guarantees: idempotency key, metadata, pre-retry lookup, split error handling | G4 |
| D5 | `PaymentDispute` table, `charge.dispute.*` handling, admin list | G5 |
| D6 | Production startup check for Stripe keys | G6 |
| D7 | `.env.example`, `docs/PAYMENTS.md`, ADR 0002 addendum, Stripe dashboard setup | docs |

---

## 2. Step-by-Step Implementation Process

### Phase 1: Contracts & Data Schema
- [ ] 1.1 `money.prisma`: `Payout.sourceChargeId`, `failureReason`, `failureMessage`, `transferAttempts`; new `PaymentDispute`.
- [ ] 1.2 Hand-check the generated migration SQL (additive only), apply to the local dev and test databases, `pnpm exec prisma generate`.
- [ ] 1.3 `config.ts`: `STRIPE_CONNECT_WEBHOOK_SECRET`; production startup check for the two existing keys (D6). `.env.example`.

### Phase 2: Core Server Logic & API Endpoints
- [ ] 2.1 Webhook (D1): verify with platform secret, then Connect secret; route `account.updated` through `processEventWithIdempotency`. Keep `StripeAdapter.constructWebhookEvent` consistent.
- [ ] 2.2 Charge resolution (D2): helper PaymentIntent → `latest_charge`; pass it from `createPayoutsForAssetBooking`, `…ForServiceBooking`, `…ForEventBooking` (incl. investor splits and host commission) and `allocatePayouts` (resolved before its DB transaction).
- [ ] 2.3 `fireTransfer` rewrite (D2, D4): attempt counter, `source_transaction`, `metadata.payoutId`, idempotency key, pre-retry `transfers.list({ transfer_group })` lookup, separate handling of the Stripe call and the DB update, failure reason + message.
- [ ] 2.4 Retry (D3): `PayoutSvc.retryPayout(id)` (failed → pending → fire; refuses `paid`), `retryNotOnboardedForUser(userId)` called from `handleAccountUpdated` when payouts are enabled.
- [ ] 2.5 Admin endpoints (D3, D5): failed payouts list, retry, payment disputes list; repository / service / controller / routes split per `pnpm validate`.
- [ ] 2.6 Disputes (D5): `charge.dispute.created|updated|closed` → upsert `PaymentDispute`, linking the `Payment` by PaymentIntent id.

### Phase 3: Frontend Client & UI Components
- N/A in this task. Follow-ups to draft as issues: web admin screens for failed payouts and disputes; web EventFoxer commission screen; mobile Stripe onboarding.

### Phase 4: Automated Verification & Quality Gates
- [ ] 4.1 Unit tests (Stripe mocked): webhook dual-secret (platform ok, Connect ok, neither → 400); `fireTransfer` params (`source_transaction`, key, metadata); not-onboarded → failed + reason; Stripe error → failed + message; DB error after transfer ≠ failed; retry finds existing transfer → paid without a second `transfers.create`; retry refuses `paid`; onboarding retry only touches that user's `not_onboarded` rows; dispute upsert idempotent; startup check in production.
- [ ] 4.2 Integration test on the test database for the migration and the admin endpoints.
- [ ] 4.3 The five checks: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build` (API tests from PowerShell with an uppercase `C:` path).
- [ ] 4.4 Optional, if test keys are available: Stripe CLI `stripe listen` + `stripe trigger` against the local API for `account.updated` and `charge.dispute.created`.
- [ ] 4.5 `/code-reviewer` before the checkpoint.

### Phase 5: Staging Review & Delivery Gate
- [ ] 5.1 Docs (D7): `PAYMENTS.md` §2/§3/§6 + gaps list, ADR 0002 addendum, Stripe dashboard endpoint/event list.
- [ ] 5.2 Commit, push, PR to `staging` with `Closes #363` (PR mode `auto`); CI must pass. Flag for the lead: new env var and the production startup check.
- [ ] 5.3 Before merge: confirm `STRIPE_*` env on dev/prod; create the Connect endpoint in the Stripe dashboard (needs a Stripe admin).

---

## 3. Acceptance Criteria

- [ ] Connect-signed `account.updated` updates `PaymentAccount` / `User`; platform events still work; unknown signature → 400.
- [ ] Every transfer has `source_transaction` (when resolvable), `metadata.payoutId`, and an idempotency key.
- [ ] Failed payouts carry a reason; onboarding completion retries that user's `not_onboarded` payouts; admin list + retry work behind capability guards.
- [ ] A retry never pays twice (tested).
- [ ] Chargebacks are stored once per Stripe dispute and listed for admins.
- [ ] Production refuses to start without the Stripe keys; dev and tests start.
- [ ] Docs updated; the five checks pass.
