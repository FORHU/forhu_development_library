---
title: Stripe payout setup Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-11-16
created_by: Luwijiiiiiiii
updated_by: []
---

# Stripe payout setup Feature Architecture

Issue: [fox-passport-republic-api#363](https://github.com/FORHU/fox-passport-republic-api/issues/363). Branch: `feat/stripe-payout-setup` from `origin/staging` `d67f021`. Builds on the Event payment flow of #264 (averie-gaspar): see the API's `docs/PAYMENTS.md`, ADR 0002 and ADR 0009.

---

## 1. Feature Overview & Objectives

The #264 flow (server pricing → one Stripe checkout → payouts at `completed` → refunds at the Foxer's policy %) is built. What stands between it and real money reaching Foxers is the Stripe plumbing underneath. Findings on `staging` `d67f021`:

| # | Gap | Where | Effect |
|---|---|---|---|
| G1 | One webhook secret. Express accounts' `account.updated` only goes to a **Connect** endpoint, which has its own secret. | `PaymentController.handleWebhook`, `StripeAdapter.constructWebhookEvent` | Onboarding flags may never update → every payout `failed` ("not onboarded"). Pending: whether a Connect endpoint exists in the Stripe dashboard. |
| G2 | `transfers.create` without `source_transaction`. | `PayoutSvc.fireTransfer` | Pays from *available* balance; fails if the client's charge hasn't settled. |
| G3 | `failed` payouts are never retried; no admin list/retry. | `fireTransfer` (`status !== pending → return`) | A Foxer who onboards after the Event is never paid. |
| G4 | No idempotency key; a DB error after a successful transfer lands in the same `catch` and marks the payout `failed`. | `fireTransfer` | With retries (G3) this would pay twice. |
| G5 | `charge.dispute.*` not handled. | `PaymentSvc.handleStripeEvent` (`default` branch) | Chargebacks aren't recorded; no admin sees them. |
| G6 | `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` default to `""`. | `src/config.ts` | A misconfigured deploy starts and fails at the first payment. |

Objectives: every payout either reaches the Foxer or sits in a visible, retryable `failed` state with a reason; no payout can be paid twice; chargebacks are recorded; config errors stop the server at startup.

Out of scope (separate issues or owner decisions): web commission screen (`PUT /v1/profile/commission` has no UI), mobile Stripe onboarding (mobile only reads `/stripe-connect/status`), gating a Foxer onto an Event before onboarding, platform country / cross-border `recipient` service agreement for Philippine Foxers, `#264` T8.3 / T11.

---

## 2. How The New Feature Works

**G1 — two webhook secrets.** `STRIPE_CONNECT_WEBHOOK_SECRET` (optional) is added. The webhook verifies the raw body against the platform secret, then against the Connect secret; it rejects (400) only if neither matches. Both dashboard endpoints can point at the same URL `POST /v1/payments/webhook`. Connect events carry `event.account`; `account.updated` goes through `processEventWithIdempotency` like the other events.

**G2 — transfer from the charge.** `Payout` gets a nullable `sourceChargeId`. Each payout creator already knows the payment it pays from:
- Asset / Service bookings: the booking's `stripePaymentId` (a PaymentIntent);
- Event lines and the EventFoxer commission: the paid `Invoice`'s `Payment.providerReference` (a PaymentIntent from the Checkout Session);
- Sponsorships (`allocatePayouts`): `invoice.payments[0]`;
- Investor revenue-share payouts: the owner payout's charge.

A helper resolves PaymentIntent → `latest_charge` (one `paymentIntents.retrieve`; skipped when the reference isn't `pi_…`) and stores it on the payout. `fireTransfer` passes `source_transaction` when it's set; when it can't be resolved, it falls back to the current balance-based transfer, so nothing regresses.

**G3 — failure reasons and retries.** `Payout` gets `failureReason` (`not_onboarded` | `stripe_error`) and `failureMessage`. Retry paths:
- `account.updated` with `payouts_enabled = true` → that user's `failed` + `not_onboarded` payouts go back to `pending` and are fired;
- admin: `GET /v1/admin/payouts?status=failed` (`payments:read:all`) and `POST /v1/admin/payouts/:id/retry` (`payments:manage`).

**G4 — paying once.** Every transfer carries `metadata.payoutId` and the idempotency key `payout:<payoutId>:<attemptNo>` (`Payout.transferAttempts`, incremented before each call). Before a retry, `fireTransfer` looks for an existing transfer in the payout's `transfer_group` whose `metadata.payoutId` matches; if one exists, the payout is marked `paid` with that id instead of transferring again. The Stripe call and the "mark paid" update get separate error handling, so a DB error after a successful transfer can't mark the payout `failed`.

**G5 — chargebacks.** New `PaymentDispute` table (Stripe dispute id unique, charge id, PaymentIntent id, linked `Payment` when found, amount, currency, reason, status, evidence due date). `charge.dispute.created` / `.updated` / `.closed` upsert it through `processEventWithIdempotency`. Admins read them via `GET /v1/admin/payment-disputes` (`disputes:resolve`). No automatic reversal of payouts: the admin decides, using the existing `reversePayoutForSource` / refund tools.

**G6 — startup check.** `config.ts` throws at import when `STRIPE_SECRET_KEY` or `STRIPE_WEBHOOK_SECRET` is empty and `NODE_ENV` is `production`; dev and tests only warn (tests run without real keys).

---

## 3. How It Collides & Integrates With The Project

- **Layers touched:** `payment` (controller, service, adapter), `payout` (service, new admin routes), `stripe-connect` (`handleAccountUpdated` triggers retry), `admin` (routes/controller), `config.ts`, `prisma/schema/money.prisma` + one migration, `.env.example`, `docs/PAYMENTS.md`, ADR 0002.
- **#264 (averie-gaspar, `#264` open for T8.3/T11):** no overlap. This work changes how a transfer is sent and retried, not how much is paid. `createPayoutsForEventBooking`, `eventFoxerCommission`, `reversePayoutForSource` amounts are untouched; the creators only pass one more field.
- **Both payout services** (`PayoutSvc`, `PaymentPayoutSvc`) still meet in `fireTransfer` (ADR 0002 addendum). `allocatePayouts` creates its rows inside a DB transaction, then fires after it; the charge id is resolved before the transaction, so no Stripe call runs inside it.
- **Idempotency of creation** (`@@unique([sourceType, sourceId, providerId])`) is unchanged; retries reuse the same row.
- **Reversals:** `reversePayoutForSource` treats `failed` as "nothing moved". A retried payout that is now `paid` is reversible as before. A payout reset to `pending` for retry and then reversed by a cancellation is marked `failed` by the existing code; the retry path must skip payouts whose source line was cancelled/refunded — checked by re-reading status inside `fireTransfer` (the existing `status !== pending` guard covers it).
- **Migration:** additive only (nullable columns, `transferAttempts Int @default(0)`, new table). Safe on a populated `payouts` table (no rewrite on Postgres 11+). Existing rows keep `failureReason = null`; the admin list shows them as "unknown".
- **Deploy:** new optional env `STRIPE_CONNECT_WEBHOOK_SECRET` in every environment; production refuses to start without the two existing keys — confirm they are set on `dev.foxpassport.com` and production before merging.
- **Stripe dashboard (manual):** platform endpoint events: `checkout.session.completed`, `checkout.session.expired`, `payment_intent.succeeded`, `payment_intent.payment_failed`, `charge.refunded`, `refund.updated`, `charge.dispute.created`, `charge.dispute.updated`, `charge.dispute.closed`. Connect endpoint events: `account.updated`.

---

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  Stripe[(Stripe)] -- platform events --> WH[POST /v1/payments/webhook]
  Stripe -- Connect events --> WH
  WH -->|verify: platform secret, else Connect secret| Disp{event type}
  Disp -->|checkout.session.*| WS[WebhookSvc]
  Disp -->|charge.dispute.*| DS[PaymentSvc dispute handler]
  Disp -->|account.updated| SC[StripeConnectSvc.handleAccountUpdated]
  SC -->|payouts enabled| RT[PayoutSvc.retryNotOnboarded]
  BK[Booking completed] --> PS[PayoutSvc.createPayoutsFor*]
  WS --> PP[PaymentPayoutSvc.allocatePayouts]
  PS --> FT[PayoutSvc.fireTransfer]
  PP --> FT
  RT --> FT
  AD[Admin: list / retry payouts] --> FT
  FT -->|transfers.create + source_transaction + idempotency key| Stripe
  DS --> PD[(payment_disputes)]
  FT --> PO[(payouts)]
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  participant B as Booking (completed)
  participant P as PayoutSvc
  participant DB as payouts
  participant S as Stripe
  B->>P: createPayoutsForEventBooking
  P->>S: paymentIntents.retrieve(pi) → latest_charge
  P->>DB: upsert payout (pending, sourceChargeId)
  P->>DB: transferAttempts += 1
  P->>S: transfers.create(source_transaction, metadata.payoutId, key payout:id:n)
  alt Foxer not onboarded
    P->>DB: failed, not_onboarded
    S-->>P: later: account.updated (payouts_enabled)
    P->>DB: reset to pending
    P->>S: transfers.list(transfer_group) — already sent?
    P->>S: transfers.create(... key payout:id:n+1)
  else Stripe error
    P->>DB: failed, stripe_error + message (admin can retry)
  else success
    P->>DB: paid, providerReference = tr_...
  end
```

---

## 5. Data Contracts & Interfaces

**Schema (`money.prisma`):**

```prisma
model Payout {
  // existing fields …
  sourceChargeId   String?   // Stripe charge the transfer is funded from (source_transaction)
  failureReason    String?   // "not_onboarded" | "stripe_error"
  failureMessage   String?
  transferAttempts Int       @default(0)
}

model PaymentDispute {
  id                String    @id @default(uuid())
  stripeDisputeId   String    @unique
  stripeChargeId    String
  paymentIntentId   String?
  paymentId         String?   // Payment row, when found by providerReference
  amount            Decimal   @db.Decimal(12, 2)
  currency          String
  reason            String
  status            String    // Stripe's dispute status
  evidenceDueBy     DateTime?
  createdAt         DateTime  @default(now())
  updatedAt         DateTime  @updatedAt
  @@index([paymentId])
  @@map("payment_disputes")
}
```

**Endpoints (new, admin):**

| Method | Path | Guard | Returns |
|---|---|---|---|
| GET | `/v1/admin/payouts?status=failed&page&limit` | `payments:read:all` | payouts with recipient, amount, reason, attempts |
| POST | `/v1/admin/payouts/:id/retry` | `payments:manage` | the payout after the attempt |
| GET | `/v1/admin/payment-disputes?status&page&limit` | `disputes:resolve` | disputes, newest first |

**Env:** `STRIPE_CONNECT_WEBHOOK_SECRET` (optional; without it Connect events get a 400, as today).

---

## 6. Security, Permissions & Access Control

- Webhook: an event is processed only if its signature matches one of the configured secrets; the raw body is still required. No unsigned path is added.
- Admin endpoints use existing capabilities (`payments:read:all`, `payments:manage`, `disputes:resolve`); `pnpm validate:rbac` must pass.
- Retry can only move a payout from `failed` to `pending` and fire it; it can't change the amount or recipient. A retry of a `paid` payout is refused.
- No secrets in logs: transfer errors log the Stripe message only, never the key.
- Money safety: one payout row per (source, recipient); the pre-retry Stripe lookup and per-attempt idempotency key stop double payment.
