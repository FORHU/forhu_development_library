---
title: Stripe payout follow-ups Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-11-18
created_by: Luwijiiiiiiii
updated_by: []
---

# Stripe payout follow-ups Feature Architecture

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/Luwijiiiiiiii/2026-11-18-stripe-payout-followups/architecture.md`.
The code items left open after api#375 (Stripe payout setup, merged to `staging` 2026-11-16), from the 17 Nov punch list.

---

## 1. Feature Overview & Objectives

- **Purpose:** api#375 made payouts safe, but left four code gaps: ₱0 payouts that Stripe refuses, a cancel-during-transfer race that can pay a cancelled line, Connect accounts created through Accounts v1 (which a fresh live Stripe account refuses), and no client for the new admin endpoints or for onboarding on mobile.
- **Scope:**
  - `fox-passport-republic-api`: api#395 (₱0, race, per-line charge test), api#396 (Accounts v2).
  - `fox-passport-republic-app`: app#346 (admin Failed payouts and Chargebacks sections).
  - `fox-passport-republic-mobile`: mobile#465 (start Stripe onboarding from the phone).
- **Not in scope:** the Stripe dashboard and GitHub secrets setup, owner decisions (Gaps 2, 7, 9, 10, sponsorship timing), the manual sandbox run, and app#316 (assigned to As3l).

---

## 2. How It Works

### 2.1 ₱0 payouts (api#395)

- `PayoutSvc.createAndFire` (direct Asset/Service bookings, Event lines, the EventFoxer commission, investor cuts) and `PaymentPayoutSvc.allocatePayouts` (sponsorships) create no `Payout` row when the amount rounds to 0 centavos (`toStripeCents(amount) <= 0`). The Direct venue booking's ₱0 `event_host_markup` row is no longer created.
- Rows created before the fix: `attemptTransfer` never calls Stripe for an amount ≤ 0 (leaves the row as it is and logs), `retryNotOnboardedForUser` skips them (`payoutAmount > 0`), and `retryPayout` refuses them with 409 `PAYOUT_ZERO_AMOUNT` (audited). No schema change: there is no "skipped" status, and marking a row `paid` with no transfer would mislead reconciliation.

### 2.2 Cancel during transfer (api#395)

The race: `attemptTransfer` claims an attempt (row `pending`) and calls Stripe; meanwhile `reversePayoutForSource` sees `pending` and flips the row to `failed / source_refunded`; then the transfer returns and `markPaid` wrote `paid` unconditionally, so the cancelled line was paid and never reversed.

- `markPaid` only changes a row that is still `pending` (`update` with `where: { id, status: pending }`; Prisma throws P2025 when it no longer matches).
- On P2025 the transfer was sent for a line cancelled meanwhile: the transfer is reversed in full (`transfers.createReversal`), its id is kept on the row (`providerReference`) with a message saying it was reversed, and the row stays `failed / source_refunded` so no retry pays it. A failed reversal is logged with both ids for manual reconciliation, the same as `reversePayoutForSource`.
- The other half: an earlier attempt sent a transfer but couldn't record it (row still `pending`, `transferAttempts > 0`). `reversePayoutForSource` now asks Stripe for that transfer (`findSentTransfer`, by `metadata.payoutId`) after voiding the row and reverses it if found.

### 2.3 Per-line charge mapping test (api#395)

`createPayoutsForEventBooking` maps each Event line to the charge of the paid invoice that charged it (`eventPaymentReferences`), and the EventFoxer commission to the latest one. New test: a booking with two lines charged by two invoices (two payments), plus a line no invoice charged; each transfer's `source_transaction` must be its own invoice's charge, and the uncharged line and the commission use the latest.

### 2.4 Accounts v2 (api#396)

- Both creation call sites in `stripe-connect.service.ts` go through one helper that calls `POST /v2/core/accounts` with `stripe.rawRequest` (stripe-node 18.5 has no typed `v2.core.accounts`; no SDK major upgrade) and `apiVersion: 2025-12-15.clover` for that request only (Accounts v2 for Connect is GA from that version; the client stays on `2025-08-27.basil`).
- Body: `dashboard: "express"`, `contact_email`, `display_name`, `identity.country` (`STRIPE_CONNECT_ACCOUNT_COUNTRY`, else the platform account's own country as v1 did; Stripe doesn't support accounts in the Philippines), `configuration.recipient.capabilities.stripe_balance.stripe_transfers.requested` (Stripe refuses `stripe_balance.payouts` in the request as an unknown field and adds it itself; found on the sandbox 2026-11-18), `defaults.responsibilities.{fees_collector,losses_collector}: "application"` (required by Stripe for `express`), `metadata.userId`, and an idempotency key per user so a double click creates one account.
- Unchanged, because Stripe accepts v2 account ids on v1 endpoints: account links, account sessions, `accounts.retrieve`, transfers and reversals. v2 accounts still send v1 `account.updated` on the Connected-accounts endpoint, so `handleAccountUpdated` keeps working; the `stripe_balance.payouts` capability Stripe adds keeps v1 `payouts_enabled` meaningful. Existing v1 accounts are untouched.

### 2.5 Web admin (app#346)

Two sections in the existing admin console (`ADMIN_SECTIONS`, `AdminContent`), each a self-contained panel like `AdminReportsPanel` (React Query, `pollWhileVisible`, pager, error with retry):

- **Payouts** (`payouts`, permission `payments:read:all`): `GET /admin/payouts?status=failed&failureReason=` with reason tabs (All, Not onboarded, Stripe error, Cancelled/refunded), recipient, amount, source, attempts, message; Retry (`POST /admin/payouts/:id/retry`) shown when the viewer has `payments:manage` and the row isn't `source_refunded`; 409 messages shown as toasts.
- **Chargebacks** (`chargebacks`, permission `disputes:resolve`): `GET /admin/payment-disputes?status=` with status tabs, amount, reason, evidence deadline (red when within 3 days and still `needs_response`/`warning_needs_response`), and a link to the dispute in the Stripe dashboard.

### 2.6 Mobile onboarding (mobile#465)

- `SpacesRepository.startPayoutSetup()` calls `POST /stripe-connect/onboard` (bearer session) and returns Stripe's hosted onboarding URL; the Earnings page and the Event overview open it with `launchUrl(..., LaunchMode.inAppBrowserView)` (Custom Tabs / SFSafariViewController) instead of the web app's `/creator-dashboard/stripe-onboard`, which needed a web sign-in in the phone's browser.
- When the app comes back to the foreground, `stripeStatusProvider` and `payoutsProvider` are invalidated, so the card moves from "Set up" to "Finish" to "Ready" as the webhook updates the flags.
- 403 (no `payouts:onboard`) and other failures show a toast; strings through l10n.

---

## 3. How It Collides & Integrates With The Project

- **Payout ledger:** `payout.service.ts` is shared by every payout path and by the onboarding webhook; the changes keep `fireTransfer` never throwing and keep the existing idempotency (attempt claim, idempotency key, pre-retry lookup).
- **Test that mocks `prisma.payout.update`:** "never pays twice when a sent transfer couldn't be recorded" keeps working because `markPaid` still uses `update`.
- **Stripe API version:** only the account-creation request uses `2025-12-15.clover`; webhook payloads and every other call stay on `basil`.
- **Gap 10 (owner decision):** Stripe's recipient service agreement (cross-border recipients) still needs Accounts v1. Today's v1 code doesn't sign it either, so nothing is lost; if the owner chooses cross-border recipients, account creation must change again.
- **Web admin:** new sections render only for viewers with the permission (the API enforces it anyway); no caching (admin dashboards stay dynamic).
- **Mobile:** stays inside the `spaces` feature (no cross-feature imports); `url_launcher` is already a dependency.

---

## 4. Data Flow

```mermaid
sequenceDiagram
  autonumber
  participant Fire as PayoutSvc.attemptTransfer
  participant DB as payouts table
  participant Stripe
  participant Cancel as reversePayoutForSource

  Fire->>DB: claim attempt (pending, attempts+1)
  Fire->>Stripe: transfers.create
  Cancel->>DB: pending → failed / source_refunded
  Stripe-->>Fire: tr_123
  Fire->>DB: update where status = pending → paid
  DB-->>Fire: P2025 (no longer pending)
  Fire->>Stripe: transfers.createReversal(tr_123)
  Fire->>DB: providerReference = tr_123, message "reversed"
```

```mermaid
sequenceDiagram
  autonumber
  actor Foxer
  participant App as Mobile app
  participant API
  participant Stripe

  Foxer->>App: Set up payouts
  App->>API: POST /v1/stripe-connect/onboard (bearer)
  API->>Stripe: POST /v2/core/accounts (first time only)
  API->>Stripe: POST /v1/account_links
  API-->>App: { url }
  App->>Stripe: open url in in-app browser
  Stripe-->>API: account.updated (Connect webhook)
  App->>API: GET /v1/stripe-connect/status (on resume)
```

---

## 5. Data Contracts

- No schema or migration changes.
- New API error: `409 PAYOUT_ZERO_AMOUNT` from `POST /v1/admin/payouts/:id/retry`.
- New env: `STRIPE_CONNECT_ACCOUNT_COUNTRY` (optional; unset, the platform account's country).
- Admin list responses are the existing `{ success, data, pagination }`.

---

## 6. Security, Permissions & Access Control

- Admin routes unchanged: list `payments:read:all`, retry `payments:manage` (audited), chargebacks `disputes:resolve`. The web hides what the viewer can't use.
- Onboarding stays `payouts:onboard` and always the caller's own account.
- The Stripe secret key never leaves the API; the mobile app only receives Stripe's one-time onboarding URL.
