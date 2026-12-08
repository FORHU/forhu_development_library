---
title: Payout Holds Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Payout Holds Feature Architecture

**Status: approved by rmValdez (2026-12-08): separate table, records unchanged, payee sees "On hold", no notifications, any authorized admin releases, audited. Implemented in PR api#625 (+ web parity PR app#504).** Issue api#609 (part of api#517; decision S3 in [provider-role-hierarchy](../../../../../deliverables/rmValdez/2026-12-04-provider-role-hierarchy/)).

## 1. Feature Overview & Objectives

An admin can pause a payout, or every payout to one account, for a fraud or compliance concern. A hold only stops money moving: it never deletes, reduces or rewrites a payout, a revenue-share balance or a ledger row, and it never reverses a transfer already started.

## 2. How The New Feature Works

**Today (verified on `staging` `7b540a87`):** `Payout.status` is `pending | paid | failed`. Every transfer goes through `PayoutSvc.attemptTransfer` (from `fireTransfer` after a booking or settlement, the admin `retryPayout`, and `retryNotOnboardedForUser` after Stripe onboarding). It claims each attempt with a conditional update on `transferAttempts`, then calls `stripe.transfers.create` with an idempotency key.

**Proposed:**

1. **A separate `PayoutHold` table**, not a new payout status. A hold is a record of its own: `{ id, payoutId?, userId?, reason, placedById, placedAt, releasedById?, releasedAt?, releaseNote? }`, exactly one of `payoutId` / `userId` (CHECK), and at most one active hold per payout and per account (partial unique indexes `WHERE releasedAt IS NULL`). The payout row is never touched by a hold, so amounts and statuses stay as they were.
2. **One gate in `attemptTransfer`**, right after the attempt is claimed and before Stripe: if the payout or its recipient has an active hold, return without sending; the payout stays `pending`. Every path is covered because every path goes through it.
3. **"Initiated" = claimed.** An attempt that claimed before the hold was placed continues (the hold can't reverse it); any later attempt is stopped.
4. **Account holds** stop every pending payout of that user, including ones created after the hold, until released.
5. **Release** marks the hold released (`updateMany … WHERE releasedAt IS NULL`, so releasing twice does nothing), then fires each affected `pending` payout that has no other active hold. `fireTransfer`'s claim and idempotency key mean no payout can be sent twice, even if release runs twice or races a retry.
6. **Audit:** placing and releasing each write an audit entry (admin, reason, payout or account, time), as `retryPayout` already does.
7. **Permission:** new `payouts:hold`, granted to `admin` only (not `admin_secretary`); routes use `requirePermission("payouts:hold")`.
8. **Payee visibility:** the payee's payout list gets `onHold: true`; the reason is never sent to them. Admin lists show the hold, its reason and who placed it.

## 3. How It Collides & Integrates With The Project

- Additive migration only (new table, indexes, CHECK); no change to `payouts`, `PayoutStatus`, revenue-share or ledger tables.
- `attemptTransfer` gains one read (indexed by `payoutId` / `userId`, active only).
- Admin "failed payouts" and retry flows: a retry of a held payout is refused with a clear message.
- Separate from api#608 (role assignment).

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  A[fireTransfer / retryPayout / retryNotOnboarded] --> B[attemptTransfer]
  B --> C{claim attempt}
  C -- lost --> X[stop]
  C -- won --> D{active hold on payout or account?}
  D -- yes --> H[stay pending, no Stripe call]
  D -- no --> S[stripe.transfers.create]
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  participant Admin
  participant API
  participant DB
  participant Stripe
  Admin->>API: place hold (reason)
  API->>DB: insert PayoutHold + audit entry
  Note over API: transfers skip held payouts
  Admin->>API: release hold
  API->>DB: set releasedAt (only if active) + audit entry
  API->>API: fireTransfer each pending payout no longer held
  API->>Stripe: transfers.create (claimed, idempotent)
```

## 5. Data Contracts & Interfaces

Proposed routes (admin, `payouts:hold`):

- `POST /v1/admin/payouts/:id/hold` `{ reason }` · `POST /v1/admin/payouts/:id/hold/release` `{ note? }`
- `POST /v1/admin/users/:id/payout-hold` `{ reason }` · `POST /v1/admin/users/:id/payout-hold/release` `{ note? }`
- Payee: `GET /v1/payouts/mine` rows gain `onHold: boolean`.

## 6. Security, Permissions & Access Control

`payouts:hold` for `admin` only; refusals for everyone else, including `admin_secretary`. Reasons are internal: never in payee responses or notifications.
