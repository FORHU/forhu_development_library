---
title: Stripe payout follow-ups Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-11-18
created_by: Luwijiiiiiiii
updated_by: []
---

# Stripe payout follow-ups Deliverables & Implementation Plan

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/Luwijiiiiiiii/2026-11-18-stripe-payout-followups/deliverables.md`.
Design: [architecture.md](architecture.md).

---

## 1. Deliverables Breakdown

1. **api#395:** no ₱0 payouts; the cancel-during-transfer race closed on both sides; a test for the per-line charge mapping on Event bookings.
2. **api#396:** Connect accounts created through Accounts v2; docs (`docs/PAYMENTS.md`, ADR 0002) updated.
3. **app#346:** admin Payouts section (failed payouts by reason, Retry) and Chargebacks section (deadlines, Stripe link).
4. **mobile#465:** start or finish Stripe onboarding from the phone, status refreshed on return.

---

## 2. Step-by-Step Implementation Process

### Phase 1: Contracts

- [ ] No schema change; new `409 PAYOUT_ZERO_AMOUNT`; new optional env `STRIPE_CONNECT_ACCOUNT_COUNTRY` (`.env.example`, `config.ts`).

### Phase 2: API (`feat/stripe-payout-followups`)

- [ ] `createAndFire` and `allocatePayouts` skip amounts that round to 0 centavos.
- [ ] `attemptTransfer` never sends ≤ 0; `retryNotOnboardedForUser` skips them; `retryPayout` refuses them (409, audited).
- [ ] `markPaid` only from `pending`; on a lost race, reverse the transfer and keep the row `source_refunded`.
- [ ] `reversePayoutForSource` reverses a transfer an unrecorded earlier attempt sent.
- [ ] Accounts v2 creation helper used by both call sites.
- [ ] Tests: ₱0 (create, retry, onboarding retry), race (both orders), per-line charge mapping, v2 request body.
- [ ] Docs: `docs/PAYMENTS.md`, `docs/adr/0002-stripe-connect-payouts.md`.

### Phase 3: Clients

- [ ] Web: `AdminPayoutsPanel`, `AdminChargebacksPanel`, two `ADMIN_SECTIONS` entries, `AdminContent` wiring, tests.
- [ ] Mobile: `startPayoutSetup()` in `SpacesRepository`, in-app browser from Earnings and Event overview, refresh on resume, l10n, tests.

### Phase 4: Automated Verification

- [ ] API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
- [ ] Web: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.
- [ ] Mobile: `flutter gen-l10n`, `dart format`, `flutter analyze`, feature isolation scan, `flutter test`.

### Phase 5: Staging Review & Delivery Gate

- [ ] PRs to `staging` (PR mode `auto`, ready), `Closes` each issue; CI checked; the lead reviews and merges.
- [ ] Manual sandbox run (punch list item t1) on the team sandbox: onboard a new v2 account, `account.updated` arrives, the waiting payout retries and transfers.

---

## 3. Acceptance Criteria & Verification Checklist

- [ ] No `Payout` row is created for a ₱0 line; an old ₱0 row is never sent to Stripe.
- [ ] A cancellation during an in-flight transfer leaves the payout unpaid and the transfer reversed.
- [ ] Each Event line's transfer names its own invoice's charge as `source_transaction`.
- [ ] New Connect accounts are created through `/v2/core/accounts`; existing v1 accounts are still paid.
- [ ] An admin can list failed payouts by reason and retry one; sees open chargebacks with deadlines.
- [ ] A Foxer can start and finish onboarding from the phone and sees the status change.
- [ ] All automated checks above pass (or failures are recorded as pre-existing / blocked).
