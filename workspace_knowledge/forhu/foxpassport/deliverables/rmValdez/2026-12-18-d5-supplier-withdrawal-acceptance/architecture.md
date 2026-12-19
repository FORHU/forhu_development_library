---
title: D5 supplier withdrawal acceptance and unpaid-price correction
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
---

# D5 supplier withdrawal acceptance and unpaid-price correction

## 1. Feature overview and objectives

Correct the package-level Supplier exit behavior without changing ADR 0010 or the commitments on already paid/confirmed bookings. Ordinary invitation outcomes (`declined`, `expired`) must remain retryable/replaceable; an actual package departure needs a distinct durable marker. Actual withdrawals must stop new commitments, remove unavailable optional lines from authoritative prices, and require explicit Citizen review before affected unpaid bookings proceed at a changed price.

**Repositories:** API (state, database, authoritative quote and payment gate), Web (package and booking review presentation), Mobile (package and booking review presentation).

## 2. How it works

- Persist an explicit nullable `supplierWithdrawnAt` on package supplier lines. Set it only in `leaveMatch`; keep `matchRequestStatus` as the invitation/response state.
- Backfill prior package exits from the `package.supplier.left` audit action where its `lineId` is available. Ordinary declines stay unmarked.
- API pricing and booking logic exclude only explicitly withdrawn optional lines. A withdrawn required line blocks affected new booking and payment. Package/detail responses communicate actual unavailability separately from pending/declined/expired invitations.
- When a withdrawal affects an unpaid booking, invalidate stale payment attempts and require an explicit Citizen review/acceptance of the API-computed revised price. Preserve the prior quote for comparison/audit. Paid and confirmed commitments are immutable under this feature.
- Web and Mobile display which optional line is unavailable and the server-provided price change. Neither client computes authoritative prices or accepts a silent amount change.

## 3. Integration and risk

- **API layers:** Prisma schema/migration; event-template service/repository; pricing breakdown; booking transaction and checkout/payment-attempt gates; safe notification and audit trail.
- **Web:** event package contents, optional selection, unpaid booking details and checkout review. Reuse current Web components and styles.
- **Mobile:** `EventPackage` parsing/quote model and booking flow presentation; keep the existing Mobile visual language.
- **Concurrency:** a booking and supplier exit lock the same package line. A request that read a prior state must not include a Supplier whose withdrawal committed first.
- **Compatibility:** additive nullable DB fields; older clients must not set withdrawal state. API remains authoritative. Migration backfill only uses audit records that positively identify a package exit.
- **Payment safety:** stale Checkout Sessions/PaymentIntents must be invalidated or refused before revised payment. Webhook settlement must not silently confirm against a stale price. A race that has already succeeded requires the existing payment/refund incident path, never an untracked repricing.

## 4. Data flow

```mermaid
sequenceDiagram
  actor Supplier
  participant API
  participant DB
  participant Citizen as Web or Mobile Citizen
  participant Stripe
  Supplier->>API: Leave accepted package line
  API->>DB: Lock line; mark actual departure; update affected unpaid quote state
  API->>API: Invalidate stale payment attempts; record audit and notices
  API-->>Citizen: Unavailable item and revised server quote
  Citizen->>API: Review and accept revised quote
  API->>DB: Confirm accepted quote; release payment gate
  Citizen->>Stripe: Pay current accepted amount
  Stripe-->>API: Payment success for current booking amount
  API->>DB: Settle booking; preserve original history
```

## 5. Acceptance gates

Ordinary decline and expiry are not withdrawals; actual exit is distinguishable; required exits prevent new booking/payment; optional exits leave the package usable and are excluded consistently from previews, quotations, checkout and final payable prices; affected unpaid checkout is revalidated with Citizen consent; paid/confirmed snapshots remain unchanged; API/Web/Mobile regression coverage passes.
