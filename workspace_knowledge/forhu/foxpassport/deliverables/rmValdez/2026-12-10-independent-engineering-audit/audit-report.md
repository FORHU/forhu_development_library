---
title: FoxPassport Platform — Independent Software Engineering Audit
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
---
# FoxPassport Platform — Independent Software Engineering Audit

> **Read with the 2026-12-10 re-check.** This report is a snapshot of the repositories at the baseline in section 2.1. The 10 Critical findings were re-checked later the same day on newer `staging` (api `3f7c841`), and all hold. Corrections: INT-04 affects only web-created gear and services; DB-01 and DB-02 are integrity gaps with no money lost (High rather than Critical); FUNC-01 is the owner's planned pause of the partners app, not a defect; and there is no production yet (dev deploys from `main`, and the Play build is a test release), so "NO-GO" means blocking the launch. Statuses since: api#494–496 merged and closed; the event page's package status is in PR app#528; place deletion (DB-04, unused Places) is in api#642, app#520 and mobile#596, all still open. Details are in [independent-engineering-audit.md](../../../tasks/rmValdez/independent-engineering-audit.md).

- **Audit Date:** 2026-12-10 (`UTC+08:00`)
- **Audit Role:** Independent Senior Software Auditor, QA Lead, Security Reviewer & Technical Architect
- **Audit Mode:** Strictly Read-Only — zero modifications made to source code, database records, configurations, Git branches, issues, or pull requests.
- **Release Verdict:** **NOT READY FOR PRODUCTION RELEASE (NO-GO)** — **10 Critical** and **17 High** verified findings block live financial, privacy, and data-integrity readiness.

---

## 1. Executive Summary

An independent, code-level audit of the entire FoxPassport platform (`fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`, `fox-passport-republic-partners-app`, and approved specifications in `workspace_knowledge/forhu/foxpassport/`) confirms that while the engineering team has built a substantial feature surface and established solid foundational security controls (Better Auth consolidation with `input: false` on role fields, magic-byte file verification with Sharp EXIF stripping, parameterized Prisma queries, HttpOnly cookie proxy in the main web app, encrypted `FlutterSecureStorage` in mobile, and strong `Conversation` participant checks), **the system is not yet safe for live production traffic or real customer money**.

The most severe risks fall into four verifiable failure domains:

1. **Financial & Payout Integrity Failures (5 Critical, 5 High):**
   - `PayoutSvc.createPayoutsForEventBooking` pays out **rejected, declined, expired, and replaced suppliers** because it filters only `included: true` without excluding `rejected`/`cancelled` statuses (`INT-01`).
   - Cancelling an Event booking paid via Stripe Checkout ("Pay Now") through `POST /bookings/:id/cancel` refunds **₱0.00** because `PaymentRepo.getBookingPayments` only queries `sourceType: booking` invoices (`INT-02`).
   - Every `payment_intent.succeeded` webhook for direct `AssetBooking` or `ServiceBooking` fails with `404 Booking not found` and returns `200 OK`, leaving customers charged with permanently unpaid bookings if their browser closes before calling `confirm-payment` (`INT-03`).
   - Default `"USD"` currency on `Asset` and `Service` listings conflicts with default Philippine `"PHP"` country mapping, producing `409 CURRENCY_MISMATCH` failures (`INT-04`), while multi-currency / zero-decimal (`JPY`/`KRW`/`VND`) bookings suffer 100× calculation errors and wrong-currency platform balance transfers (`INT-07`).
   - `BookingSvc.cancelWithRefunds` has no lock/atomic claim before calling `stripe.refunds.create`, enabling concurrent double refunds and payout races (`INT-05`).
2. **Broken Access Control, Privacy & Chained Exploit Path (1 Critical, 3 High, 5 Medium):**
   - `POST /api/v1/bookings/create` and `/draft` accept any `eventId` without verifying `event.clientId === userId`, and if the caller holds the `priority_access` perk, the booking is auto-confirmed (`status: confirmed`) **before any payment**. Chained together, any user with `priority_access` can attach themselves to another citizen's private Event, **unlock the private `Place`'s full street address and exact `lat`/`lng` coordinates**, block real payment, and trigger **unpaid Stripe payouts** via `checkInAndSettle` (`SEC-01`).
   - `POST /api/v1/event-transactions` performs **zero ownership or authorization checks**, allowing any signed-in Citizen to inject arbitrary escrow lines onto other users' events and reserve supplier availability (`SEC-02`).
   - `AWS_S3_PRIVATE_BUCKET` silently falls back to public `AWS_S3_BUCKET` in production without failing boot, paired with `GET /api/v1/s3/get-cloudfront-url` signing arbitrary S3 keys without prefix or ownership checks (`SEC-03`).
3. **Database Integrity, Soft-Delete Bypasses & Destructive User Deletion (3 Critical, 4 High):**
   - Migration `20260922085243` dropped all three itemized `refunds` foreign keys a third time and they were never restored, contradicting schema comments (`DB-01`).
   - Soft-deleted (`deletedAt != null`) and unpublished (`draft`/`pending`/`archived`/`rejected`) `Asset` records remain publicly readable via unauthenticated `GET /api/v1/assets/:id`, updatable via `PUT`, and usable across Bids, Package Applications, Event Templates, Match Quotes, Promotions, and Feed (`DB-02`).
   - Hard `User` deletion destroys immutable financial/reward/partner/shared-chat records via `onDelete: Cascade`, leaves sensitive KYC documents orphaned in S3 forever (`uploadedBy = null`), and crashes with unhandled `P2003` for users with bookings/invoices/payouts (`DB-03`).
   - 20+ core/financial tables have zero FK indexes (`DB-06`), and 12 duplicate migration timestamps exist (`DB-07`).
4. **Unbuilt Core Product Surface & Functional Regressions (1 Critical, 3 High):**
   - `fox-passport-republic-partners-app` is still **0% built** (unmodified `"Boilerplate 2026"` template with mock stats, `localhost:4009`, and `localStorage` bearer tokens), leaving `partners-role-model.md` and `api#537` owner-consent UI undelivered (`FUNC-01`, `SEC-08`).
   - Web Event Coordinator appointment components (`OpenToOrganizersSection.tsx`, `OrganizingSection.tsx`) still check `roleType.includes("organizer")` instead of `isEventCoordinator`, locking out migrated/new Event Coordinators after `api#614` (`FUNC-02`).
   - Rewards anti-abuse controls (freeze/unfreeze, fraud flag, abuse report, step-up redemption) and Web Stage 2/3 UIs are missing (`FUNC-03`), and server-side KYC documents are unenforced for Event/Venue/Provider applications (`SEC-04`).

---

## 2. Audit Scope and Methodology

### 2.1 Audited Repositories & Exact Baseline (2026-12-10)

| Repository | Local `HEAD` Branch & Commit | `origin/staging` | `origin/main` | `main..staging` Drift |
|---|---|---|---|---:|
| `fox-passport-republic-api` | `fix/draft-no-price` (`f39d856`) | `23d9d28` (196 migrations) | `7ba1fa3` (PR `#639`) | 14 commits |
| `fox-passport-republic-app` | `fix/clear-location-filter` (`5f13ae5e`) | `58bb3de5` | `475b3b9a` (PR `#516`) | 4 commits |
| `fox-passport-republic-mobile` | `fix/place-delete-removes-unused` (`ab5785d`) | `950308a` | `4797c20` (PR `#592`) | 8 commits |
| `fox-passport-republic-partners-app` | `chore/next-16-tailwind-4` (`06f0945`) | `dfb01cf` (2026-11-27) | `962451f` (2026-11-27) | 0 commits |

*Canonical Specifications Inspected:* `workspace_knowledge/forhu/foxpassport/requirements/` (`places-match-requests-stamps.md`, `partners-role-model.md`, `one-outstanding-balance.md`, `rewards-revision-2026-11.md`, `xp-and-coins.md`, `guest-invitation-screens.md`, `event-venue-rule.md`, `international-foxer-applications.md`, `video-upload-analysis.md`, `tax-id-formats-by-country.md`), `deliverables/rmValdez/2026-12-08-booking-architecture/architecture.md`, `api/docs/GOTCHAS.md`, and all 16 ADRs (`0001`–`0014`) in `fox-passport-republic-api/docs/adr/`.

### 2.2 Methodology & Evidence Classifications

Four independent read-only audit tracks traced workflows end-to-end across UI -> BFF/Proxy -> Express Routes -> Controllers -> Services -> Repositories -> Prisma Schema -> SQL Migrations -> External Adapters -> Automated Tests & CI workflows. Every finding is classified strictly as:

- **`VERIFIED`**: Directly confirmed by inspecting tracked source code, schema/migrations, or read-only validator output.
- **`PARTIALLY VERIFIED`**: Supported by code evidence, but dependent on runtime/environment configuration not directly observable locally.
- **`INFERENCE`**: Reasonable deduction from verified evidence, not directly reproduced.
- **`UNVERIFIED`**: Cannot be established without live staging/production access (explicitly enumerated in Section 5).

---

## 3. Overall Audit Results

| Category | Findings | Critical | High | Medium | Low |
|---|---:|---:|---:|---:|---:|
| Functional | 6 | 1 | 3 | 1 | 1 |
| Security | 10 | 1 | 3 | 5 | 1 |
| Database | 7 | 3 | 4 | 0 | 0 |
| Architecture | 3 | 0 | 1 | 1 | 1 |
| Integration | 12 | 5 | 5 | 2 | 0 |
| QA | 3 | 0 | 1 | 1 | 1 |
| **Total** | **41** | **10** | **17** | **10** | **4** |

---

## 4. Verified Findings

### 4.1 Integration Findings (Payments, Settlement, Webhooks & External Services)

#### `INT-01` — `PayoutSvc.createPayoutsForEventBooking` Pays Rejected, Declined, Expired & Replaced Suppliers
- **Area:** Payments & Payout Settlement (`fox-passport-republic-api`)
- **Severity:** **CRITICAL** — Direct unrecoverable financial loss transferring platform funds to suppliers who did not perform the service.
- **Locations:** `src/modules/payout/payout.service.ts:980,1118-1120,1136-1196`; `src/modules/transaction-status/transaction-status.service.ts:240-248,296-304,357-365`; `src/modules/event-transaction/event-edit.service.ts:1128-1172`.
- **Actual Behavior:** When a supplier declines/expires (`TransactionStatusSvc`) or is replaced (`EventEditSvc.apply`), `status` changes to `rejected` or `cancelled`, while `included` remains `true`. `createPayoutsForEventBooking` queries transactions with `{ where: { included: true } }` only and pays every row (lines `1136-1196`), omitting the `!UNPAID_LINE_STATUSES.has(tx.status)` filter that `eventFoxerCommission` applies at line `980`.
- **Expected Behavior:** Only `approved` (non-rejected, non-cancelled) transaction lines may receive payouts.
- **Verification:** Code trace across `payout.service.ts:1118-1196` and `event-edit.service.ts:1128-1172`; reproduce by declining/replacing a supplier on a booked event, completing check-in, and inspecting created `Payout` rows.
- **Evidence:** `VERIFIED`

#### `INT-02` — `BookingSvc.cancelWithRefunds` Refunds ₱0.00 for Event Bookings Paid via Stripe Checkout ("Pay Now")
- **Area:** Refunds & Ledger Reconciliation (`fox-passport-republic-api`)
- **Severity:** **CRITICAL** — Paying citizens who cancel via the standard Booking screen permanently lose 100% of their payment.
- **Locations:** `src/modules/booking/booking.service.ts:2159-2162,2182-2223`; `src/modules/payment/payment.repository.ts:60-68,314-325`; `src/modules/refund/refund.service.ts:188-190`; `src/modules/event-transaction/event-edit.service.ts:995`; `src/modules/booking-edit-request/booking-edit-request.service.ts:177-183`.
- **Actual Behavior:** `PaymentRepo.getBookingPayments(bookingId)` looks up only `InvoiceItem` rows where `sourceType: InvoiceSourceType.booking, sourceId: bookingId`. Payments made via `POST /v1/events/:eventId/checkout` attach to invoices whose items have `sourceType: event_*_transaction`. Consequently, `completedPayments` is `[]`, and `cancelWithRefunds` cancels the booking with `"No payment was collected"` and ₱0.00 refunded. The same lookup bug breaks `RefundSvc.checkEligibility`, `EventEditSvc.refundDifference`, and `BookingEditRequestSvc.getBookingPaymentIntentId`.
- **Expected Behavior:** Resolve all invoices for a booking via `PayableRepo.invoiceIdsForBooking(bookingId)` per `one-outstanding-balance.md` Rule 2 ("One ledger").
- **Verification:** Pay an Event booking via `POST /v1/events/:eventId/checkout`, then call `POST /v1/bookings/:id/cancel`; observe 0 Stripe refunds created.
- **Evidence:** `VERIFIED`

#### `INT-03` — `payment_intent.succeeded` Webhook Fails (`404 Booking not found`) on Every `AssetBooking` and `ServiceBooking`
- **Area:** Stripe Webhook Settlement (`fox-passport-republic-api`)
- **Severity:** **CRITICAL** — Customer card is charged by Stripe, webhook returns `200 OK`, and the booking stays permanently unpaid/unconfirmed if the browser disconnects before calling `confirm-payment`.
- **Locations:** `src/modules/payment/payment.service.ts:933-1055`; `src/modules/payment/payment.repository.ts:79-88`; `src/modules/asset-booking/asset-booking.service.ts:309-402`; `src/modules/service-booking/service-booking.service.ts:323-413`.
- **Actual Behavior:** `PaymentSvc.createPaymentIntent` attaches `metadata: { bookingId }` for all 3 booking domains (`event`, `asset`, `service`). When Stripe sends `payment_intent.succeeded` for an `AssetBooking` or `ServiceBooking`, `BookingRepo.findPaymentContext(bookingId)` returns `null`, `settleSucceededIntent` falls through to `PaymentRepo.createInvoiceForBooking` -> `prisma.booking.findUnique` -> throws `404 AppError("Booking not found")`, which line `1039` catches, logs `[PAYMENT-ATTENTION]`, and returns HTTP `200`.
- **Expected Behavior:** `settleSucceededIntent` must branch on `PayableRepo.find(bookingId).kind` and settle `asset` and `service` bookings directly on webhook delivery.
- **Verification:** Code inspection of `payment.service.ts:933-1055` and `payment.repository.ts:79-88`.
- **Evidence:** `VERIFIED`

#### `INT-04` — Default `"USD"` Currency on `Asset` and `Service` Breaks Philippine `"PHP"` Payments (`409 CURRENCY_MISMATCH`)
- **Area:** Listing Catalog & Payment Currency Alignment (`fox-passport-republic-api`)
- **Severity:** **CRITICAL** — Default-created Philippine assets/services cannot be paid directly and block checkout of any Event package containing them.
- **Locations:** `prisma/schema/catalog.prisma:11,18,47,53`; `src/modules/asset/asset.service.ts:44`; `src/modules/service/service.service.ts:73`; `src/modules/payment/payment.service.ts:183-190`; `src/modules/payment/item-payment.ts:22-29`; `prisma/schema/event.prisma:235,278,321`.
- **Actual Behavior:** `Asset.currency` and `Service.currency` default to `"USD"` while `Asset.country` defaults to `"Philippines"` and `Service.country` defaults to `"Unknown Country"` (both resolve to `"PHP"` via `currencyForCountry`). `PaymentSvc.createPaymentIntent` and `verifyItemPayment` compare listing currencies against the booking currency and reject with `409 CURRENCY_MISMATCH`.
- **Expected Behavior:** Default listing currency from `currencyForCountry(country)` (default `"PHP"`) and ensure consistent currency across `Asset`, `Service`, `Venue`, `Invoice`, and `Event*Transaction`.
- **Verification:** Create an Asset/Service without explicit `currency`, then call `POST /v1/payments/create-intent` -> `409 CURRENCY_MISMATCH`.
- **Evidence:** `VERIFIED`

#### `INT-05` — `BookingSvc.cancelWithRefunds` Lacks Concurrency Lock & Stripe Idempotency Key (Double-Refund & Payout Race)
- **Area:** Booking Cancellation & Refund Concurrency (`fox-passport-republic-api`)
- **Severity:** **CRITICAL** — Concurrent cancel calls issue duplicate Stripe refunds; racing with `checkInAndSettle` pays providers while refunding the customer without reversing payouts.
- **Locations:** `src/modules/booking/booking.service.ts:2114-2122,2256-2261,2307`.
- **Actual Behavior:** `stripe.refunds.create` (line `2258`) executes *before* `BookingRepo.cancelAndFreeDates(id)` (line `2307`) with no row lock, no atomic pre-claim, no Stripe `idempotencyKey`, and no `PayoutSvc.reversePayoutForSource` call.
- **Expected Behavior:** Atomically transition/lock the booking before invoking Stripe refunds, pass a deterministic `idempotencyKey`, and reverse any existing payouts.
- **Verification:** Code trace of `booking.service.ts:2114-2307` contrasted with `asset-booking.service.ts:468`.
- **Evidence:** `VERIFIED`

#### `INT-06` — Webhook Idempotency Race & `confirmPayment` vs. Webhook Duplicate Paid-Row Race
- **Area:** Webhook & Payment Settlement Concurrency (`fox-passport-republic-api`)
- **Severity:** **HIGH** — Normal Stripe Elements confirmation racing with `payment_intent.succeeded` creates 2 `paid` rows (doubling `paidAmount`) and throws `P2002` 500s.
- **Locations:** `src/modules/payment/webhook.service.ts:13-56`; `src/modules/booking/booking.service.ts:2509-2523`; `src/modules/payment/payment.service.ts:966-1013`.
- **Actual Behavior:** (1) `processEventWithIdempotency` uses non-locking `upsert` + `if (processed)` check, allowing concurrent duplicate deliveries to execute `processor()` twice. (2) `BookingSvc.confirmPayment` marks `Payment` `paid` *before* writing `providerReference` (`pi_...`), violating `settleSucceededIntent`'s own invariant (`payment.service.ts:915-918`).
- **Expected Behavior:** Use an atomic DB lock/lease in `WebhookSvc` and write `providerReference` + `status: paid` atomically inside one locked transaction.
- **Evidence:** `VERIFIED`

#### `INT-07` — Multi-Currency & Zero-Decimal Currency (`JPY`/`KRW`/`VND`) 100× Corruption & Wrong-Currency Payouts
- **Area:** International Payments & Payouts (`fox-passport-republic-api`)
- **Severity:** **HIGH** — Zero-decimal bookings are overcharged/over-refunded by 100×, and non-PHP payouts fail `source_transaction` matching and fall back to draining the platform PHP balance.
- **Locations:** `src/modules/payment/providers/stripe-adapter.ts:37,114`; `src/modules/payment/payment.controller.ts:302`; `src/modules/payment/event-checkout.service.ts:570,592,774,830,1064`; `src/modules/payout/payout.service.ts:286-318`; `src/modules/payment/payment-dispute.service.ts:35`.
- **Actual Behavior:** Only `createPaymentIntent` uses `toStripeAmount`/`fromStripeAmount`. Checkout, checkout webhook (`/ 100`), refunds (`toStripeCents`), disputes (`/ 100`), and `PayoutSvc.createTransfer` hardcode `"php"` and `* 100`. In `payout.service.ts:309-317`, a currency mismatch on `source_transaction` falls back to transferring from platform balance in `"php"`.
- **Expected Behavior:** Persist `currency` on `Booking`/`Invoice`/`Payout` and use `toStripeAmount`/`fromStripeAmount` across all Stripe operations; never fall back to wrong-currency platform balance.
- **Evidence:** `VERIFIED`

#### `INT-08` — `EventCheckoutSvc` Breaks Single-Attempt Invariant & Holds DB Locks Across Stripe HTTP Calls
- **Area:** Event Checkout Concurrency (`fox-passport-republic-api`)
- **Severity:** **HIGH** — Permits two simultaneous live Stripe payment attempts (violating `one-outstanding-balance.md` Rule 5) and holds `FOR UPDATE` + advisory locks across external HTTP calls.
- **Locations:** `src/modules/payment/event-checkout.service.ts:497-641,725-736`; `src/modules/payment/payable.repository.ts:230-253`; `src/modules/payment/payment-attempt.service.ts:63-142`.
- **Actual Behavior:** `Checkout` is committed with `providerSessionId: null` before `initiateProviderSession`; `PayableRepo.openAttempts` filters `providerSessionId: { not: null }`, making the in-flight checkout invisible to concurrent `createPaymentIntent`. Meanwhile, `readyToCharge` calls `resolveOpenAttempts` (live Stripe cancel/expire calls) inside `prisma.$transaction`, and line `638` uses bare `prisma` instead of `tx`.
- **Expected Behavior:** Treat `active` checkouts with `providerSessionId: null` as open attempts; never perform live Stripe mutations inside DB transactions; pass `tx` consistently.
- **Evidence:** `VERIFIED`

#### `INT-09` — `eventBookingPaidAt` Violates ADR 0014 Withdrawal Window & Investor Revenue-Share Split Edge Cases
- **Area:** Investor Splits & Payouts (`fox-passport-republic-api`)
- **Severity:** **HIGH** — Investors lose earned shares on PaymentIntent-paid bookings after withdrawal, aggregate shares >100% can be accepted, clipping is nondeterministic, and two investments by the same `partnerId` silently drop the second payout while still deducting it from the owner.
- **Locations:** `src/modules/payout/payout.service.ts:761-834,1017-1038,1129`; `src/modules/investment/investment.service.ts:225-257`; `docs/adr/0014-partner-follow-up-decisions.md:30-34`.
- **Actual Behavior:** (1) `eventBookingPaidAt` queries only `event_*_transaction` `sourceId`s, missing `sourceType: booking` invoices and falling back to completion time `new Date()`. (2) `acceptInvestment` never checks aggregate accepted `revenueSharePercent <= 100`. (3) `resolveInvestorSplit` lacks `orderBy` and does not aggregate duplicate `partnerId` investments before upserting `@@unique([sourceType, sourceId, providerId])`.
- **Expected Behavior:** Resolve `paidAt` via `PayableRepo.invoiceIdsForBooking(booking.id)`; enforce `<= 100%` aggregate share under lock; add `orderBy: { ownerAcceptedAt: "asc" }` and group cuts by `partnerId`.
- **Evidence:** `VERIFIED`

#### `INT-10` — Unupdated Totals on Ad-Hoc Items, Broken `BookingEditRequestSvc` Delta Accounting, Uncancelled Stripe Intents & Never-Expiring Item Holds
- **Area:** Booking Pricing, Edits & Expiry (`fox-passport-republic-api`)
- **Severity:** **HIGH** — Platform subsidizes unpaid ad-hoc items, delta-edited bookings fail refunds with `amount_too_large`, cancelled/declined bookings remain payable at Stripe, and unpaid direct `AssetBooking`/`ServiceBooking` lock calendars permanently.
- **Locations:** `src/modules/booking/booking.service.ts:2014-2098,2167-2177`; `src/modules/booking-edit-request/booking-edit-request.service.ts:586-809`; `src/modules/booking/booking-host-decline.service.ts:109-125`; `src/modules/booking/booking-reminder.service.ts:85-101`; `src/modules/availability/availability.service.ts:118-178`; `src/modules/payment/checkout.service.ts:131-160`.
- **Actual Behavior:** (1) `executeAddAdHocItem` never updates `booking.totalAmount`/`event.totalAmount`. (2) `BookingEditRequestSvc` never records `deltaPaymentIntentId` in `payments`, never updates `platformFeeAmount` on item bookings, hardcodes `.div(1.05)` for venue `agreedPrice`, and has no webhook handler. (3) `cancelPendingPayments` and `cancelWithRefunds` never cancel `booking.openPaymentIntentId` or active `Checkout` sessions. (4) Direct `AssetBooking`/`ServiceBooking` have no `expiresAt` sweep, `cancelOverdueUnpaid` skips releasing `Event*Transaction` rows, and `CheckoutSvc.reconcileStaleCheckouts` has 0 callers.
- **Expected Behavior:** Keep `booking.totalAmount` & `platformFeeAmount` synchronized, record delta payments and handle webhooks, cancel `openPaymentIntentId`/sessions on decline/cancel, and schedule expiry + stale-checkout reconciliation sweeps across all 3 booking domains.
- **Evidence:** `VERIFIED`

#### `INT-11` — Incomplete Payout Reversals on Refunds, Unsafe Sponsorship Cancel & Admin Refund Gaps
- **Area:** Refund Clawbacks & Partnership Checkout (`fox-passport-republic-api`)
- **Severity:** **MEDIUM** — Investor/host payouts go unreversed on refunds, `Payout` rows stay `paid` after Stripe transfer reversal, and `PartnershipCheckoutSvc.cancelSponsorship` corrupts state on failed refunds.
- **Locations:** `src/modules/payout/payout.service.ts:619-682`; `src/modules/payment/event-checkout.service.ts:1099-1107`; `src/modules/payment/partnership-checkout.service.ts:68-258`; `src/modules/admin/admin.service.ts:360-512,641-684`; `prisma/schema/money.prisma:40-47`.
- **Actual Behavior:** `reversePayoutForSource` uses `findFirst` (omitting `investor_revenue_share` and `event_host_markup`), passes no Stripe `idempotencyKey`, and never updates `Payout` status/amount after reversal. `cancelSponsorship` refunds `invoiceItem.amount` (undiscounted) and still reverses payouts/releases vouchers if Stripe refund fails. `AdminSvc.createItemizedRefund` cannot refund `sourceType: booking` invoices; `createManualRefund` calls neither Stripe nor payout reversal. `PayoutSourceType` collides between event transactions and direct item bookings (`payout.service.ts:869,908`).
- **Expected Behavior:** Reverse all payouts (owner + investor + host) with idempotency keys, persist reversal state on `Payout`, refund actual `payment.amount` only on succeeded Stripe refund, and disambiguate `PayoutSourceType`.
- **Evidence:** `VERIFIED`

#### `INT-12` — External Integration Reliability, PII Log Leakage & Uncoordinated Background Processing
- **Area:** Webhooks, SQS, Video Transcoding, Email & Cron (`fox-passport-republic-api`)
- **Severity:** **MEDIUM** — Webhook `429` risk, OOM/blocking DoS on concurrent video uploads, production PII in stdout logs, lost transactional emails, and dead SQS dispatch.
- **Locations:** `src/app.ts:84-90`; `src/infrastructure/queue/sqs.service.ts:69-176`; `src/utils/video.ts:59-79,263-345`; `src/utils/emails/base.ts:106-152`; `src/server.ts:26-37`.
- **Actual Behavior:** (1) Global IP rate limiter (`1000/15min`) precedes `/api/v1/payments/webhook`. (2) `SqsService` returns `{ simulated: true }` when URLs are unset and `receiveMessages` has 0 callers. (3) `optimizeVideo` buffers up to 100MB in RAM with an unbounded wait queue and up to 6 min synchronous ffmpeg execution inside HTTP requests. (4) `sendResendEmail` logs recipient email + 500 chars of body text to stdout in production and does not route booking/refund emails through `EmailOutboxSvc`. (5) All 12 `node-cron` jobs lack distributed locks (and 11/12 lack in-process re-entrancy guards).
- **Expected Behavior:** Skip global rate limit on verified Stripe webhook route; cap video queue and move encoding async; remove dead SQS simulation or add worker; gate email body logs to dev and route critical emails through `EmailOutboxSvc`; add distributed cron locking before multi-instance deployment.
- **Evidence:** `VERIFIED`

---

### 4.2 Security Findings (Auth, RBAC, Ownership & Privacy)

#### `SEC-01` — Chained Exploit: Unscoped `eventId` in Booking Creation + Unpaid `priority_access` Auto-Confirmation Unlocks Private Place Addresses & Unpaid Payouts
- **Area:** Authorization, Physical Privacy & Payment Bypass (`fox-passport-republic-api`)
- **Severity:** **CRITICAL** — Enables any user with `priority_access` to obtain private residential street addresses and exact GPS coordinates of arbitrary private Events AND trigger real Stripe payouts from platform funds for an unpaid booking.
- **Locations:** `src/modules/booking/booking.routes.ts:12,83`; `src/modules/booking/booking.service.ts:716-821,1506-1524`; `src/modules/place/place.service.ts:99-127`; `src/modules/place/place.repository.ts:35-57`; `src/modules/place/place-view.ts:100-124`.
- **Actual Behavior:** `POST /api/v1/bookings/create` and `/draft` accept any `eventId` without checking `event.clientId === userId`. If the caller holds the `priority_access` perk (`booking.service.ts:754-757,791`), the booking is created with `status: BookingStatus.confirmed` before payment. `PlaceRepo.findEventParticipation` treats `status IN ("confirmed", "active", "completed")` as `confirmedGuest: true`, so `GET /api/v1/places/event/:eventId` discloses `addressLine`, `lat`, `lng`, and `notes`. Meanwhile, `createPaymentIntent`/`createEventCheckout` refuse payment (`NOT_PAYABLE`), yet `checkInAndSettle` accepts `confirmed` and triggers `PayoutSvc.createPayoutsForEventBooking`.
- **Expected Behavior:** Enforce `event.clientId === userId` (or authorized booking flow) on event booking creation; never auto-confirm unpaid bookings; require verified paid balance before `Place` address reveal or payout settlement.
- **Verification:** Chained with `GET /api/v1/events?organizerId=<id>` (`SEC-05`) or `GET /api/v1/passport/:userId` (`SEC-06`) to obtain an `eventId`, call `POST /api/v1/bookings/draft` with `{ eventId }` as a `priority_access` user, then call `GET /api/v1/places/event/:eventId`.
- **Evidence:** `VERIFIED`

#### `SEC-02` — Missing Ownership Check on `POST /api/v1/event-transactions` Allows Arbitrary Escrow Injection & Availability DoS
- **Area:** Authorization / Financial Integrity (`fox-passport-republic-api`)
- **Severity:** **HIGH** — Any authenticated Citizen can append duplicate supplier escrow lines onto another user's Event, corrupting checkout totals and blocking supplier calendars.
- **Locations:** `src/modules/event-transaction/event-transaction.routes.ts:62`; `src/modules/event-transaction/event-transaction.controller.ts:64-86`; `src/modules/event-transaction/event-transaction.service.ts:81-214`.
- **Actual Behavior:** `EventTransactionCtrl.createTransactions` never passes `req.user.userId` to `createTransactionsFromTemplate`, which checks neither event/booking ownership nor idempotency before calling `AvailabilitySvc.reserve` and inserting `Event*Transaction` rows.
- **Expected Behavior:** Remove the route if obsolete, or enforce event/booking ownership (`event.organizerId === userId || event.clientId === userId`), verify `booking.eventId === eventId`, and enforce idempotency.
- **Evidence:** `VERIFIED`

#### `SEC-03` — Arbitrary S3 Download Key Signing (`GET /s3/get-cloudfront-url`) + Silent Private Bucket Fallback to Public Bucket
- **Area:** Cloud Storage & KYC Document Security (`fox-passport-republic-api`)
- **Severity:** **HIGH** — A single missing env var (`AWS_S3_PRIVATE_BUCKET`) routes government IDs, selfies, NBI clearances, and proof of funds into the public bucket, where any signed-in user can mint presigned GET URLs for any object key.
- **Locations:** `src/modules/s3/s3.routes.ts:8`; `src/modules/s3/s3.controller.ts:48-72`; `src/utils/s3.ts:195-221,361-368`; `src/modules/role-request/role-request.repository.ts:163`.
- **Actual Behavior:** (1) `S3Controller.getGetUrl` signs any non-empty `key` from any authenticated user without checking `..`, `private/`, or ownership. (2) `utils/s3.ts:361-368` falls back `PRIVATE_BUCKET = AWS_S3_PRIVATE_BUCKET || AWS_S3_BUCKET` with only `console.warn` in production. (3) `RoleRequestRepo.getMyRequests` exposes raw `proofOfFunds.storageKey`.
- **Expected Behavior:** Fail fast at production boot if `AWS_S3_PRIVATE_BUCKET` is unset or equals `AWS_S3_BUCKET`; lock down or remove `/s3/get-cloudfront-url`; strip `storageKey` from all client selects.
- **Evidence:** `VERIFIED`

#### `SEC-04` — Unenforced Server-Side KYC Document Requirements & Admin Review Blind Spot
- **Area:** Identity Verification & Input Validation (`fox-passport-republic-api`, `fox-passport-republic-app`)
- **Severity:** **HIGH** — A modified client can submit Event, Venue, or Provider Foxer applications with zero KYC documents, and admins reviewing submissions in the Web console cannot see key submitted business/tax fields.
- **Locations:** `api/src/modules/role-request/role-request.controller.ts:66-70,104-140,571`; `app/src/features/admin/components/AdminSubmissionsTable.tsx:24-47`.
- **Actual Behavior:** Server-side required document validation exists only for `RoleType.organizer`; `providerFoxer` has no required-field enforcement at all, and Event/Venue/Provider have zero server-side document checks. `AdminSubmissionsTable.tsx` omits `businessName`, `contactNumber`, `address`, `tinNumber`, `tinCountry`, and `specializations`.
- **Expected Behavior:** Enforce required country-aware KYC documents and fields server-side for every Foxer role and render all submitted fields in the Admin review drawer.
- **Evidence:** `VERIFIED`

#### `SEC-05` — Horizontal IDORs & PII/Admin Enumeration Across Authenticated Read Endpoints
- **Area:** Access Control (`fox-passport-republic-api`)
- **Severity:** **MEDIUM** — Any signed-in Citizen can harvest any user's private email and admin status, enumerate any Foxer's private booked Events, and read private booking edit negotiations.
- **Locations:** `src/modules/users/users.routes.ts:33` (`users.repository.ts:444-487`); `src/modules/event/event.routes.ts:8` (`event.controller.ts:9-29`); `src/modules/booking-edit-request/booking-edit-request.service.ts:860-941`.
- **Actual Behavior:** (1) `GET /api/v1/users/:id` returns `email` and `systemRole` for any UUID without `users:read` or self-check. (2) `GET /api/v1/events?organizerId=<id>` lists any organizer's private booked events without verifying caller === organizer. (3) `GET /api/v1/booking-edit-requests` returns full edit-request records to non-participants.
- **Expected Behavior:** Restrict each endpoint strictly to the owner/participant or appropriate admin permission (`users:read` / `bookings:read:all`).
- **Evidence:** `VERIFIED`

#### `SEC-06` — Public `GET /api/v1/passport/:userId` Bypasses Stamp Privacy Redaction
- **Area:** User Privacy (`fox-passport-republic-api`)
- **Severity:** **MEDIUM** — Unauthenticated disclosure of citizens' dated physical whereabouts and internal `eventId`/`bookingId`/`placeId` keys, directly bypassing `UsersSvc.getPublicProfile`'s privacy filter.
- **Locations:** `src/modules/passport/passport.routes.ts:15`; `src/modules/passport/passport.controller.ts:17-30`; `src/modules/passport/passport.service.ts:162-182`; `src/modules/passport/passport.repository.ts:32-36,74-79`.
- **Actual Behavior:** Returns full `PassportStamp` rows (`eventName`, `eventDate`, `location`, `eventId`, `bookingId`, `placeId`, `imageUrl`, `createdAt`) to unauthenticated callers, stripping only `xpEarned`.
- **Expected Behavior:** Apply the same non-owner stamp allow-list (`id`, `venueId`, `venue`, `locationType`, `locationName`, `locationCity`) when `req.user?.userId !== req.params.userId`.
- **Evidence:** `VERIFIED`

#### `SEC-07` — Unauthenticated Disclosure of Unpublished Venues & Assets via `?mayorId=` / `?ownerId=`
- **Area:** Access Control (`fox-passport-republic-api`)
- **Severity:** **MEDIUM** — Leaks `draft`, `pending`, `rejected`, and `archived` venues (including `address`, `lat`, `lng`, `entranceInstructions`, `rejectionReason`) and unpublished assets to unauthenticated visitors.
- **Locations:** `src/modules/venue/venue.routes.ts:15` (`venue.repository.ts:184-188`); `src/modules/asset/asset.routes.ts:11` (`asset.repository.ts:40`).
- **Actual Behavior:** Passing `mayorId`/`hostId` or `ownerId` drops the `status: available` filter with no `optionalAuth` check (unlike `ServiceRepo.getAllServices`).
- **Expected Behavior:** Add `optionalAuth` and return non-`available` statuses only when `req.user?.userId === ownerId` or `can(req.user, "queue:read")`.
- **Evidence:** `VERIFIED`

#### `SEC-08` — Partners App Persists 7-Day Better Auth Bearer Tokens in `localStorage` & `sessionStorage`
- **Area:** Session Security (`fox-passport-republic-partners-app`)
- **Severity:** **MEDIUM** — Any XSS in the Partners portal yields persistent 7-day+ account takeover of Partner/Investor accounts, regressing the HttpOnly cookie posture of the main web app.
- **Locations:** `partners-app/src/shared/lib/token.ts:6-25`; `src/shared/lib/http.ts:34-42`; `src/features/auth/hooks/useAuth.ts:28,36`; `src/proxy.ts:10-19`.
- **Actual Behavior:** Stores `sessionToken` in both `localStorage` and `sessionStorage`, sends `Authorization: Bearer`, and sets `has_session=1` cookie without `Secure` or `HttpOnly`.
- **Expected Behavior:** Remove client-storage tokens and use HttpOnly cookie + server-side `/api/proxy` matching `fox-passport-republic-app`.
- **Evidence:** `VERIFIED`

#### `SEC-09` — Next.js BFF Proxy Lacks Path-Segment Sanitization (`..` Escape) and `Origin`/CSRF Check
- **Area:** BFF Proxy Security (`fox-passport-republic-app`)
- **Severity:** **MEDIUM** — Encoded `%2e%2e` path segments allow escaping `/api/v1` to `/api/auth/*` while auto-attaching `Authorization: Bearer` (bypassing Better Auth's cookie-only Origin/CSRF check).
- **Locations:** `app/src/app/api/proxy/[...path]/route.ts:30-45`; `app/src/proxy.ts:74-78`.
- **Actual Behavior:** `path.join("/")` is concatenated directly without rejecting `.`/`..` segments; no `Origin`/`Referer` verification on mutating methods; `USER_PAGES` in `src/proxy.ts:74` omits `achievements`, `leaderboard`, `places`, `rewards`.
- **Expected Behavior:** Reject `.`/`..`/`/`/`\` segments, validate same-origin `Origin` header on non-GET/HEAD requests, and complete `USER_PAGES`.
- **Evidence:** `VERIFIED` (path construction & missing Origin check) / `PARTIALLY VERIFIED` (runtime cross-site cookie behavior relies on Better Auth's `SameSite=Lax` default).

#### `SEC-10` — Minor Metadata, Decline-Note & Raw 500 Error Leaks
- **Area:** Information Disclosure (`fox-passport-republic-api`)
- **Severity:** **LOW** — Leaks admin role enumeration (`systemRole`), private supplier decline notes, private post reaction counts, internal transaction IDs on pre-auth 409, and raw `err.message` strings in 500 responses.
- **Locations:** `src/modules/feed/feed.repository.ts:42-82`; `src/modules/event-template/event-template.controller.ts:201-213`; `src/modules/feed/feed.routes.ts:35`; `src/modules/payment/event-checkout.service.ts:506-517,752-760`; 10+ controllers (`s3`, `event-transaction`, `investment`, `users`, `review`, `role-request`, `profile`, `event-template`, `asset-booking`, `service-booking`, `admin`).
- **Expected Behavior:** Strip `systemRole`/`eventName`/`imageUrl` from `AUTHOR_SELECT`; enforce `published` + `redactForViewer` on `browsePublicById`; add `optionalAuth` + `findPostById` on `getReactionBreakdown`; check `event.clientId === callerId` before `getPayableItems`; route 500s through `sendServerError`.
- **Evidence:** `VERIFIED`

---

### 4.3 Database Findings (Schema, Migrations, Integrity & Deletion)

#### `DB-01` — All Three Itemized `refunds` Foreign Keys Dropped by Migration `20260922085243` and Never Restored
- **Area:** Schema-vs-Migration Drift (`fox-passport-republic-api`)
- **Severity:** **CRITICAL** — Database allows orphaned itemized refunds referencing nonexistent transactions/admins, directly contradicting the schema comment claiming DB-level FK enforcement.
- **Locations:** `prisma/schema/money.prisma:436-440`; `prisma/migrations/20260922085243_add_venue_report_target_type/migration.sql:5,8,11`.
- **Actual Behavior:** `refunds_assetTransactionId_fkey`, `refunds_serviceTransactionId_fkey`, and `refunds_initiatedByAdminId_fkey` were added in `20260916000000`, dropped/restored twice (`20260917102616`/`103000`, `20260922032936`/`033100`), and **dropped a third time in `20260922085243`** without ever being restored because `money.prisma` omits `@relation`.
- **Expected Behavior:** Declare proper `@relation` FKs in `money.prisma` (with `onDelete: Restrict`/`SetNull`) and add a migration restoring all 3 FK constraints.
- **Evidence:** `VERIFIED`

#### `DB-02` — Soft-Deleted & Unpublished `Asset`s Remain Publicly Readable, Updatable & Usable Across Transactions
- **Area:** Soft-Delete Integrity (`fox-passport-republic-api`)
- **Severity:** **CRITICAL** — Deleting a Gear listing does not stop public reads, updates, bids, quotes, package applications, or promotions from using it.
- **Locations:** `src/modules/asset/asset.routes.ts:11`; `src/modules/asset/asset.repository.ts:204-212,260-266`; `src/modules/asset/asset.service.ts:105-200`; `src/modules/package-application/package-application.service.ts:167-231`; `src/modules/bidding/bidding.service.ts:96-102,268-274`; `src/modules/event-template/event-template.service.ts:582-583,746-749`; `src/modules/match-request/match-quote.repository.ts:32-55`; `src/modules/promotion/promotion.service.ts:393-423`.
- **Actual Behavior:** `AssetRepo.deleteAsset` sets `deletedAt = now()` while leaving `status = available`. `GET /assets/:id` is public and checks neither `deletedAt` nor `status === available`; `updateAsset` ignores `deletedAt`; and 6+ transactional services filter only `status` without `deletedAt: null`.
- **Expected Behavior:** Set `status = archived` alongside `deletedAt` on delete, enforce `deletedAt: null` and `status === available` (unless owner/admin) on `GET /assets/:id`, reject updates to deleted assets, and add `deletedAt: null` across all transactional queries.
- **Evidence:** `VERIFIED`

#### `DB-03` — Hard `User` Deletion Destroys Financial/Chat History, Orphans KYC S3 Files & Crashes with `P2003`
- **Area:** Account Deletion, Ledger Integrity & PII Retention (`fox-passport-republic-api`)
- **Severity:** **CRITICAL** — Violates financial auditability and data-privacy deletion expectations simultaneously: cascades wipe active investments, reward ledgers, and other users' 1:1 chats, while failing to purge sensitive KYC files from S3 and crashing with `P2003` for users with bookings/invoices/payouts.
- **Locations:** `prisma/schema/identity.prisma:3-167`; `prisma/schema/investment.prisma:79,130,170-171`; `prisma/schema/reward.prisma:37,58,107,139-140`; `prisma/schema/messaging.prisma:72-76,186-187`; `src/modules/profile/profile.service.ts:377-406`; `src/modules/admin/admin.service.ts:954-1060`; `src/modules/admin/admin.repository.ts:442-489`; `src/modules/place/place.repository.ts:60-70`; `src/modules/venue/venue.repository.ts:410-418`.
- **Actual Behavior:** (1) `User` has no `deletedAt`; deletion runs hard `prisma.user.delete`, cascading deletes across `PartnerInvestment`, `RewardEvent`, `RewardLifecycle`, `CoinRedemption`, `PerkRedemption`, `MatchRequest`, `BookingAttendee`, and both parties' `Conversation`/`Message` rows. (2) Private KYC `File` rows have `uploadedBy` set to `null`, leaving S3 objects orphaned forever; `EmailOutbox.to` retains user emails indefinitely. (3) `ProfileSvc.deleteAccount` skips appointment revocation and relational cleanup; `AdminSvc.deleteUser` revokes appointments *outside* the DB transaction and revokes sessions *after* delete; `countUsesByCreator`/`countVenueUsesByMayor` omit `matchRequest`/`passportStamp`/`matchQuoteLine` `Restrict` FKs, causing unhandled `P2003` crashes.
- **Expected Behavior:** Implement privacy-preserving account anonymization/soft-deletion (`deletedAt`, scrubbed PII, active S3 purge of KYC/private documents, `onDelete: Restrict` on financial/ledger tables) while preserving immutable financial ledgers and other users' messages.
- **Evidence:** `VERIFIED`

#### `DB-04` — `Place` Deletion Retains Private Street Addresses & Exact Coordinates Indefinitely
- **Area:** PII Retention & Privacy (`fox-passport-republic-api`)
- **Severity:** **HIGH** — Users who "delete" a private home/garden Place still have their street address and exact `lat`/`lng` stored permanently in `places` and `event_location_changes` and served to past participants.
- **Locations:** `src/modules/place/place.service.ts:74-103,188-193` (`origin/staging`), unmerged branch `fix/place-delete-removes-unused` (`8c9d99a`), `prisma/schema/place.prisma:44-45`.
- **Actual Behavior:** On `origin/staging`, `DELETE /places/:id` only sets `archivedAt` even for unused Places. Even on unmerged `api#641`, any Place ever referenced by a past event/stamp/match request keeps `addressLine`, `lat`, `lng`, and `notes` unredacted in `places` and in `EventLocationChange` JSON snapshots, and `PlaceSvc.get`/`getForEvent` continue returning full addresses for archived Places and completed events.
- **Expected Behavior:** Merge `api#641` for unused Places, scrub `addressLine`/`lat`/`lng`/`notes` on archived Places after event completion (since `PassportStamp` already stores `locationName` + `locationCity`), and restrict `PlaceSvc.getForEvent` once an event completes.
- **Evidence:** `VERIFIED`

#### `DB-05` — Soft-Delete & Archive Bypasses on `Venue`, `Service`, `Post` & `File`
- **Area:** Data Integrity (`fox-passport-republic-api`)
- **Severity:** **HIGH** — Archived venues can be resurrected or booked via `/v1/matches`; soft-deleted services remain usable in bids/templates/quotes/applications; archived posts stay readable/interactive via `GET /feed/:id`; `File.deletedAt` is never written or filtered.
- **Locations:** `src/modules/venue/venue.service.ts:591-639`; `src/modules/match/match.service.ts:49-51`; `src/modules/service/service.repository.ts:280-287`; `src/modules/feed/feed.repository.ts:536-560`; `src/modules/conversations/conversation.service.ts:926-931`; `src/modules/locations/locations.service.ts:97-124`.
- **Expected Behavior:** Disallow resurrecting `archived` venues, set `status = archived` on `Service` soft-delete, enforce `deletedAt: null` / `isArchived: false` / `status = available` consistently across all read/transactional queries.
- **Evidence:** `VERIFIED`

#### `DB-06` — Zero FK Indexes Across 20+ Core Tables, `Float?` Revenue-Share Columns & 15+ Unlinked Bare IDs
- **Area:** Performance & Relational Integrity (`fox-passport-republic-api`)
- **Severity:** **HIGH** — Sequential scans on core booking/payment/file joins under load, IEEE-754 precision drift in investor payouts, and unvalidated foreign IDs.
- **Locations:** `prisma/schema/booking.prisma:3-241`; `catalog.prisma:3-179`; `event.prisma:3-502`; `platform.prisma:3-55`; `money.prisma:98-100,153-443`; `investment.prisma:43,68,121`; `perk.prisma:11-53`; `messaging.prisma:37`.
- **Actual Behavior:** 20+ core tables (`bookings`, `asset_bookings`, `service_bookings`, `event_*_transactions`, `assets`, `services`, `venues`, `files`, `invoices`, `invoice_items`, `checkouts`, `refunds`, `payouts.providerId`) have zero FK indexes; `revenueSharePercent` uses `Float?` instead of `Decimal(5,2)`; `ServiceBooking`/`AssetBooking` carry dead duplicate `platformFee` columns; 15+ domain ID columns lack `@relation` FKs.
- **Expected Behavior:** Add indexes on all hot FKs (using `CREATE INDEX CONCURRENTLY` in production), migrate `revenueSharePercent` to `Decimal(5,2)`, remove dead duplicate columns, and add missing FK constraints.
- **Evidence:** `VERIFIED`

#### `DB-07` — Migration Ordering Collisions (12 Duplicate Timestamps), Destructive Baselined Migration, Unbatched Locks & Boot-Time `migrate deploy`
- **Area:** Database Migrations & Deploy Safety (`fox-passport-republic-api`)
- **Severity:** **HIGH** — Risk of failed container boot (`Dockerfile` runs `prisma migrate deploy` in `CMD`), nondeterministic migration ordering, and table-wide locks/aborts on populated databases.
- **Locations:** `Dockerfile`; `prisma/migrations/20260912164852_central_payment_bidding_partnership_reconciliation/migration.sql:71-135`; `20261116100000_lowercase_user_emails/migration.sql:9-20`; `20261201100000_stamp_per_experience/migration.sql:31-49`; `20261126120000_venue_rule_constraints/migration.sql:7-24`; 12 duplicate timestamp groups (including `20261209140000` on `origin/staging`); missing partial unique indexes on `PackageApplication`, `EventTemplate*`, `BookingAttendee`, `VoucherRedemption`.
- **Expected Behavior:** Run migrations in a dedicated pre-deploy release step (not container boot), enforce unique timestamps in CI, batch large backfills, and add missing partial unique constraints.
- **Evidence:** `VERIFIED`

---

### 4.4 Functional Findings (Requirements, Workflows & Client Parity)

#### `FUNC-01` — `fox-passport-republic-partners-app` Is 0% Built (Unmodified Boilerplate Template)
- **Area:** Partners Portal (`fox-passport-republic-partners-app`)
- **Severity:** **CRITICAL** — Entire approved `partners-role-model.md` portal (`registration`, `provider-workspace`, `investment`, `account`, `/api/proxy`) and `api#537` owner-consent UI do not exist.
- **Locations:** `partners-app/src/features/dashboard/api/dashboard.client.ts:13-16` (`MOCK_DASHBOARD_STATS`); `src/shared/lib/env.ts:14-31` (`localhost:4009`, `boilerplate-2026.vercel.app`); `e2e/home.spec.ts:6` (`Boilerplate 2026`).
- **Expected Behavior:** Complete Republic Events portal over FoxPassport API (port 6003) with HttpOnly cookie `/api/proxy` and all 4 required modules.
- **Evidence:** `VERIFIED`

#### `FUNC-02` — Web Event Coordinator Regression from Legacy `organizer` Role Check
- **Area:** Appointments & Role Consolidation (`fox-passport-republic-app`)
- **Severity:** **HIGH** — Newly approved and `api#614`-migrated Event Coordinators (who hold `providerFoxer` + `event_coordinators` specialty without `RoleType.organizer`) are silently locked out of appointment discovery and organizing panels on Web.
- **Locations:** `app/src/features/appointment/components/OpenToOrganizersSection.tsx:25-27`; `app/src/features/appointment/components/OrganizingSection.tsx:61-63`.
- **Actual Behavior:** Both components check `s.user?.roleType?.includes("organizer")` instead of `isEventCoordinator`.
- **Expected Behavior:** Check `isEventCoordinator` (consistent with `api#527`/`api#614` and mobile `user_entity.dart:52`).
- **Evidence:** `VERIFIED`

#### `FUNC-03` — Rewards Revision Stage 2/3 & Anti-Abuse Controls Incomplete Across API, Web & Mobile
- **Area:** Rewards, Gamification & Admin Controls (`api`, `app`, `mobile`)
- **Severity:** **HIGH** — Approved anti-abuse/solvency safeguards (Token freeze/unfreeze, fraud marking/reversal, abuse report, step-up redemption check) do not exist in API; Web lacks all Stage 2 citizen screens (Milestones, Challenges, Daily Login, Referrals) and all Stage 3 Admin screens (`/admin/settings` renders `SettingsComingSoon.tsx`); Mobile lacks Referrals.
- **Locations:** `api/src/modules/{reward,reward-admin,reward-settings,referral,daily-login}/`; `app/src/features/admin/components/AdminContent.tsx:208` & `SettingsComingSoon.tsx:8-48`; `mobile/lib/` (0 referral references).
- **Expected Behavior:** Implement mandatory anti-abuse controls before public Token redemption launch and deliver Web/Mobile feature parity.
- **Evidence:** `VERIFIED`

#### `FUNC-04` — Legacy `POST /v1/matches` Bypasses New Match-Request Role & Venue-or-Place Rules
- **Area:** Match Requests (`fox-passport-republic-api`)
- **Severity:** **HIGH** — Legacy endpoint remains mounted and allows non-Citizens / non-Event-Foxers to bypass `B13a/B13b` role checks and create venue bookings without `placeId` or `venue.status === available` checks.
- **Locations:** `api/src/routes/index.ts:21-22`; `src/modules/match/match.controller.ts:27`; `src/modules/match/match.service.ts:49-51`; `src/modules/match-request/match-request.service.ts:39-40`.
- **Expected Behavior:** Migrate remaining clients to `/v1/match-requests` and retire or enforce identical rules on `/v1/matches`.
- **Evidence:** `VERIFIED`

#### `FUNC-05` — Stubbed UI Flows, `Sync Account` UX Defect, Unconfigured Deep Links & Cross-Client Parity Gaps
- **Area:** Web & Mobile UX (`app`, `mobile`, `api`)
- **Severity:** **MEDIUM** — Live users encounter dead "coming soon" toasts, broken spinner feedback, placeholder Android Maps key, unconfigured invite App/Universal Links, and missing Web features (Personal QR pass, public event join, Place delete).
- **Locations:** `app/src/features/asset/components/AssetDetailClient.tsx:332` (`"Messaging feature coming soon!"`); `app/src/shared/components/layout/UserMenuButton.tsx:65-83` (closes dropdown before showing `syncing` spinner); `app/src/features/invitation/components/InvitationPageClient.tsx:40-42,618-624` (store stubs; no `/.well-known/*`); `mobile/android/app/src/main/AndroidManifest.xml:33-47,72-74` (`YOUR_API_KEY`, no HTTPS `autoVerify`); `api/src/modules/place/place.routes.ts:33-34` (`api#641` not on `origin/staging`).
- **Expected Behavior:** Wire live `/messages` on asset detail, fix/remove `Sync Account` button, inject real or remove unused Google Maps key, configure `.well-known` App/Universal Links before launch, and close Web/Mobile parity gaps.
- **Evidence:** `VERIFIED`

#### `FUNC-06` — Retired XP/Level/Rank Code & Disabled "Soon" Menu Clutter
- **Area:** Maintainability & UI Polish (`api`, `app`, `mobile`)
- **Severity:** **LOW** — Dead XP code (`organizer-xp.service.ts:64`, `gamification.ts:16-85` risking `NaN` when API strips retired fields) and disabled "Soon" items (`UserMenuNavLinks.tsx:60-156`, `PartnerInventoryMap.tsx:562-578`).
- **Evidence:** `VERIFIED`

---

### 4.5 Architecture Findings

#### `ARCH-01` — 172 Unguarded Authenticated API Routes & 46 Grandfathered Mobile Cross-Feature Violations
- **Area:** Architectural Guardrails (`api`, `mobile`)
- **Severity:** **HIGH** — Directly explains why horizontal IDORs (`SEC-01`, `SEC-02`, `SEC-03`, `SEC-05`, `SEC-07`) escaped CI; `validate-rbac-guards.mjs` allows 173 unguarded routes by default, and Mobile's `feature_isolation_baseline/` grandfathers 46 cross-feature couplings across 16 features.
- **Locations:** `api/tools/validate-rbac-guards.mjs:62`; `mobile/tools/check_feature_isolation.sh`; `mobile/tools/feature_isolation_baseline/*.txt`.
- **Expected Behavior:** Ratchet `MAX_UNGUARDED_ROUTES` down to `0` by tagging every authenticated route with explicit `requirePermission(...)` or an audited ownership-guarded allow-list entry with mandatory test coverage; burn down mobile baseline violations.
- **Evidence:** `VERIFIED`

#### `ARCH-02` — Duplicated/Drifting Domain Logic, Hardcoded Mobile Fee & Validator Blind Spots
- **Area:** Cross-Platform Contract Integrity (`api`, `app`, `mobile`)
- **Severity:** **MEDIUM** — Mobile hardcodes a `0.05` (5%) platform fee in two files (`item_booking_repository.dart:132`, `booking_models.dart:162`) that silently diverges whenever `PlatformFeeConfig` changes, and lacks any RBAC permission parity check with API. API `validate-architecture.mjs:54-73,146` ignores non-suffixed helpers and cross-module repository imports; API controllers mix 4 competing error-handling patterns (`72` raw `res.status(500)` blocks).
- **Expected Behavior:** Fetch pricing previews from API (never hardcode fee percentages in clients), add Mobile permission/contract parity tests in CI, extend architecture validators to cover helper modules and re-exports, and standardize on `AppError` + `next(err)` / `sendServerError`.
- **Evidence:** `VERIFIED`

#### `ARCH-03` — Severe God-File Concentration & Stale Boilerplate Identifiers
- **Area:** Maintainability (`api`, `app`, `mobile`, `partners-app`)
- **Severity:** **LOW** — Key domain files exceed 1,500–2,700 lines (`booking.service.ts` 2,742; `JourneyHero.tsx` 2,507; `ChatPanel.tsx` 2,158; `reel_scenes.dart` 2,030; `event-template.service.ts` 1,661; `booking_flow_page.dart` 1,591), driving merge conflicts and regression risk. Boilerplate names remain (`template-api-node`, `package:flutter_template`, vendored 16k-line `Cesium.js`).
- **Evidence:** `VERIFIED`

---

### 4.6 Testing & QA Findings

#### `QA-01` — Critical End-to-End, Device, Media & Schema-Drift Checks Missing from CI
- **Area:** CI/CD Verification (`api`, `app`, `mobile`, `partners-app`)
- **Severity:** **HIGH** — None of Web Playwright E2E (`e2e/01`–`06`), Mobile `integration_test/app_e2e_test.dart`, API Redis rate-limit/session-replace tests, or API `ffmpeg` video tests execute in CI; `tests/migrations.schema-coverage.spec.ts` only checks table/enum substring presence and missed `DB-01` (dropped `refunds` FKs).
- **Locations:** `api/.github/workflows/ci.yml`; `app/.github/workflows/ci.yml`; `mobile/.github/workflows/flutter_ci.yml`; `partners-app/.github/workflows/ci.yml`; `api/tests/migrations.schema-coverage.spec.ts:74-105`.
- **Expected Behavior:** Add Redis + `ffmpeg` to API CI, upgrade schema-coverage test to run `prisma migrate diff --from-migrations --to-schema` (detecting dropped FKs/indexes), run Playwright E2E against staging/preview in Web CI without silent `test.skip`, and run Mobile integration tests on CI emulator.
- **Evidence:** `VERIFIED`

#### `QA-02` — Heavy Prisma Mocking (80 Specs), Forced Serial Test Runs & `--no-frozen-lockfile` in Web CI
- **Area:** Test Fidelity & Reproducibility (`api`, `app`)
- **Severity:** **MEDIUM** — 80 of 303 API test files mock `utils/prisma` in-memory (missing real FK, unique, and transaction bugs); `api/vitest.config.ts:12-20` disables `fileParallelism` globally due to unscoped `deleteMany`/`TRUNCATE` in older suites; Web CI runs `pnpm install --no-frozen-lockfile` (`ci.yml:51`); shallow `.toBeDefined()` assertions mask weak checks.
- **Expected Behavior:** Convert critical financial/deletion specs from mocked Prisma to real-DB tests, scope integration test cleanups per test run, switch Web CI to `--frozen-lockfile`, and replace tautological assertions.
- **Evidence:** `VERIFIED`

#### `QA-03` — Unreleased `staging` vs. `main` Drift & Boilerplate Partners CI
- **Area:** Release Hygiene (`api`, `app`, `mobile`, `partners-app`)
- **Severity:** **LOW** — 14 API, 4 Web, and 8 Mobile commits sit in `staging` unreleased to `main` (dev/prod); `partners-app` CI builds/tests Node 20 boilerplate rather than FoxPassport code.
- **Evidence:** `VERIFIED`

---

## 5. Partially Verified and Unverified Areas

Because this audit was strictly read-only against local repository clones without live production/cloud console access, the following items are explicitly **UNVERIFIED** or **PARTIALLY VERIFIED** and must be checked before launch:

| Area | Status | What Remains Unverified |
|---|---|---|
| **Live Production/Staging DB State** | `UNVERIFIED` | Actual row counts of orphaned records, null `Booking.ticketCode` rows, mixed `organizer` / `investor`+owner accounts, `20260909014607` migration checksum match, and whether `20260912164852` was baselined cleanly on shared staging/prod DBs (`GOTCHAS.md #11–12`). |
| **AWS S3 Bucket Policies & CloudFront Config** | `UNVERIFIED` | Whether `AWS_S3_PRIVATE_BUCKET` is actually set and distinct from `AWS_S3_BUCKET` on deployed environments, whether `Block Public Access` is enabled on the private bucket, and whether dev video CloudFront `403 AccessDenied` is resolved. |
| **Live Stripe Webhook & Connect Sandbox/Prod** | `UNVERIFIED` | Real end-to-end Stripe Checkout Session + PaymentIntent + Connect transfer + transfer reversal + dispute webhook delivery on deployed `dev`/`prod` URLs (local tests mock Stripe SDK). |
| **Mapbox & OAuth External Consoles** | `UNVERIFIED` | Mapbox web token URL restrictions (noted as not in effect on 2026-12-09), Meta Facebook Live mode / client token / Android key hashes, Google OAuth consent screen (`Testing` vs `In production`), and Play App Signing SHA-1. |
| **Physical iOS & Low-End Android Device QA** | `UNVERIFIED` | Real iOS build/signing/Apple Sign-In, Stripe native payment sheet on physical devices, 3D globe performance on low-end Android phones, and live App/Universal Link handoff. |
| **Next.js Proxy Cross-Site Cookie Behavior** | `PARTIALLY VERIFIED` | Path-escape (`..`) and missing `Origin` check are `VERIFIED` in code (`SEC-09`); exact browser cross-site cookie attachment depends on Better Auth's runtime `SameSite` cookie attribute in deployed environments. |

---

## 6. Critical and High-Risk Issues (Six-Point Risk Assessment)

| Finding | 1. What Can Go Wrong | 2. Who/What Is Affected | 3. Business Impact | 4. Technical Impact | 5. Security / Privacy Impact | 6. Consequence of Releasing Unfixed |
|---|---|---|---|---|---|---|
| **`INT-01`** (CRITICAL) | Suppliers who declined, expired, or were replaced receive full payouts on event completion. | Platform treasury, Event Foxers, replaced suppliers. | Direct unrecoverable cash loss (double-paying original + replacement supplier). | Corrupt payout ledger; manual Stripe clawbacks often impossible once connected accounts withdraw. | Financial integrity failure. | Immediate financial bleed on every booking with a supplier decline or swap. |
| **`INT-02`** (CRITICAL) | Citizens paying via Event Checkout ("Pay Now") receive ₱0.00 refund when cancelling via `/bookings/:id/cancel`. | Citizens booking events; customer support; legal/consumer compliance. | Chargebacks, Stripe dispute fees, regulatory complaints, severe brand damage. | Divergent invoice schemas (`booking` vs `event_*_transaction`) break 4 downstream services. | Financial integrity failure. | Every Checkout-paid cancellation escalates into a dispute/chargeback. |
| **`INT-03`** (CRITICAL) | `payment_intent.succeeded` webhook throws 404 on `AssetBooking`/`ServiceBooking` and returns 200 OK. | Citizens booking Gear/Services directly; Providers. | Customers charged with no confirmed booking; double-bookings or support escalations. | Silent dropped settlement (`[PAYMENT-ATTENTION]` log only); browser-dependent confirmation. | Financial/state desynchronization. | Regular lost payments whenever mobile/web users close tabs after 3DS/card auth. |
| **`INT-04`** (CRITICAL) | Default `"USD"` on `Asset`/`Service` triggers `409 CURRENCY_MISMATCH` on Philippine `"PHP"` bookings. | Providers creating listings; Citizens checking out. | Blocked checkout revenue across newly created Gear/Service listings and packages. | Broken invariant between `catalog.prisma` defaults and `currencyForCountry`. | None directly. | Checkout fails for standard Philippine listings unless currency is explicitly overridden. |
| **`INT-05`** (CRITICAL) | Concurrent cancel calls issue duplicate Stripe refunds; cancel races with `checkInAndSettle` payouts. | Platform treasury; Providers; Citizens. | Double-refund cash loss and paying providers for cancelled bookings. | Missing DB lock, missing idempotency key, non-atomic Stripe call before state flip. | Financial race exploitability. | Accidental double-taps or malicious concurrent requests drain platform funds. |
| **`SEC-01`** (CRITICAL) | Any `priority_access` user attaches unpaid auto-confirmed booking to any private Event, revealing private Place address/coords and enabling unpaid payouts. | Citizens hosting events at private homes; platform treasury. | Real-world physical safety liability + direct cash theft via unpaid transfers. | Broken authorization + `confirmed` status overloaded as proof of payment & guest access. | **Severe physical-privacy breach (home address/GPS)** + financial fraud. | Stalking/doxxing of private event hosts + zero-cost payout exploitation. |
| **`DB-01`** (CRITICAL) | Dropped `refunds` FK constraints allow dangling/orphaned itemized refund references. | Financial/accounting ledger; Admins. | Broken financial reconciliation and audit trails. | Schema-vs-DB drift undetected by `migrations.schema-coverage.spec.ts`. | Audit-trail integrity gap. | Silent ledger corruption; recurring `prisma migrate dev` drift. |
| **`DB-02`** (CRITICAL) | Soft-deleted & unpublished `Asset`s remain publicly readable, editable, and bookable/usable in bids/quotes/templates. | Providers; Event Foxers; Citizens. | Customers/hosts attach or book deleted gear, causing failed events and disputes. | `deletedAt` not paired with `status = archived` and omitted in 7+ services. | Unauthorized exposure of unpublished/rejected drafts. | Deleted inventory continues entering active marketplace flows. |
| **`DB-03`** (CRITICAL) | Hard `User` delete cascades away financial/partner/reward/shared-chat history, orphans KYC S3 files, and crashes with `P2003`. | Deleted users; counterparties in chats/bookings; compliance/DPO. | Data-privacy noncompliance (PH Data Privacy Act KYC retention) + broken accounting records + broken self-delete UX. | Destructive `Cascade` FKs mixed with unguarded `Restrict` FKs causing partial side effects. | **Sensitive KYC IDs/selfies retained forever in S3**; third-party chat history destroyed. | Broken account deletion + legal exposure for retaining deleted users' government IDs. |
| **`FUNC-01`** (CRITICAL) | Partners App is still 100% template boilerplate (`Boilerplate 2026`, mock stats). | Providers, Investors, Venue/Event owners needing consent UI. | Blocked launch of Republic Events partner portal and revenue-share consent workflow (`api#537`). | Missing `/api/proxy`, missing 4 feature modules, `localStorage` token storage (`SEC-08`). | Insecure client token storage if deployed as-is. | Cannot launch `republicevents.com` or allow owners to manage paused revenue shares. |
| **`SEC-02`** (HIGH) | Any signed-in user injects arbitrary escrow rows via `POST /v1/event-transactions`. | Event Foxers; Citizens; Suppliers. | Inflated event totals; DoS blocking supplier/venue availability across the platform. | Unauthenticated-to-owner mutation + availability reservation without idempotency. | Broken Object Level Authorization (OWASP API1). | Trivial marketplace griefing/DoS by any registered account. |
| **`SEC-03`** (HIGH) | Missing `AWS_S3_PRIVATE_BUCKET` falls back to public bucket + `/s3/get-cloudfront-url` signs any key. | All KYC-verified Citizens, Foxers, Investors. | Severe regulatory/privacy breach (government IDs, NBI clearances, proof of funds). | Missing boot guard + unvalidated S3 presigner endpoint. | **Mass KYC PII exposure** on single env misconfiguration. | Catastrophic data breach if prod env omits one variable. |
| **`SEC-04`** (HIGH) | Zero server-side KYC doc checks on Event/Venue/Provider apps; Admin drawer hides business/tax fields. | Admins; Citizens relying on vetted Foxers. | Unvetted/fraudulent Foxers approved without reviewing TIN/business details. | Client-only validation + incomplete admin DTO mapping. | Broken verification gate. | Compromised trust & safety on live marketplace onboarding. |
| **`INT-06`–`INT-10`** (HIGH) | Webhook/confirm races, 100× zero-decimal currency errors, wrong-currency payouts, dual payment attempts, broken investor withdrawal dates, unupdated ad-hoc/edit totals, uncancelled Stripe intents, permanent unpaid item holds. | Citizens, Providers, Investors, Platform treasury. | Overcharges, failed refunds, underpaid investors, permanently locked supplier calendars. | Concurrency races, hardcoded `"php"`/`* 100`, missing expiry sweeps and lock ordering. | Financial/availability integrity failures. | Recurring billing discrepancies, stuck calendars, and manual ops firefighting. |
| **`DB-04`–`DB-07`** (HIGH) | Archived `Place` retains private address/coords; `Venue` resurrection & `Service`/`Post` bypasses; 20+ unindexed FK tables; 12 duplicate migrations & boot-time `migrate deploy`. | Private Place hosts, all users under load, DevOps. | Privacy exposure of deleted home addresses, severe DB latency under scale, failed deploys crashing containers. | Missing indexes, missing `deletedAt` filters, destructive migration history. | Residual residential PII retention + resurrection of deleted venues. | Slow production queries, failed container boots, and privacy complaints. |
| **`FUNC-02`–`FUNC-04`, `ARCH-01`, `QA-01`** (HIGH) | Web locks out migrated Event Coordinators; Rewards lacks anti-abuse controls & Web/Admin UI; legacy `/v1/matches` bypasses rules; 172 unguarded routes; no E2E/Redis/ffmpeg/drift checks in CI. | Event Coordinators, Citizens, Admins, Engineering. | Broken coordinator UX, Token farming/abuse, regressions shipping silently past CI. | Stale role checks, incomplete enforcement, CI blind spots. | Token abuse + recurring IDOR regressions. | Live coordinator outage, token exploitation, and undetected regressions. |

---

## 7. Requirements vs. Actual Implementation

| Requirement | Actual Implementation | Evidence | Status |
|---|---|---|---|
| **`places-match-requests-stamps.md`** (Places privacy, Match Requests Citizen->Event Foxer, 1 stamp/experience, seed exclusion, unused Place delete) | Stamps unique + seed exclusion wired across leaderboards/analytics/milestones (`seed-activity.ts`); hourly match-request expiry job exists. **Gaps:** legacy `/v1/matches` still mounted bypassing Citizen->Event Foxer (`routes/index.ts:21`); `api#641` Place hard-delete missing from `origin/staging` (`place.routes.ts:33`); used archived Places retain full address/coords; `SEC-01` bypasses Place address privacy. | `place.service.ts:74-193`, `match.controller.ts:27`, `passport.prisma:72-92`, `seed.repository.ts:25-36` | **Partial** |
| **`partners-role-model.md`** (Provider parent, Investor consent/rules, Coordinator specialty, Republic Events Partners App) | API Phases 1–4 + ADR 0014 withdrawal + `api#614` migration merged. **Gaps:** `partners-app` is 0% built (boilerplate template); Web `OpenToOrganizersSection`/`OrganizingSection` broken for migrated Coordinators; `eventBookingPaidAt` breaks ADR 0014 withdrawal date on PaymentIntent bookings; Investor split >100%/duplicate `partnerId` bugs; `GET /investments/*` still public. | `partners-app/src/`, `OpenToOrganizersSection.tsx:26`, `payout.service.ts:761-834,1017-1038`, `investment.routes.ts:9-23` | **Fail** |
| **`one-outstanding-balance.md`** (Single balance, single ledger, single settlement, single active payment attempt) | Core `PaymentAttemptSvc` and `settleBooking` implemented for Event bookings. **Gaps:** `EventCheckoutSvc` has null-`providerSessionId` dual-attempt window (`INT-08`); `cancelWithRefunds` ignores Checkout invoices (`INT-02`); `confirmPayment` races with webhook (`INT-06`); `settleSucceededIntent` fails on item bookings (`INT-03`); `priority_access` confirms unpaid bookings (`SEC-01`). | `payment-attempt.service.ts:18-142`, `event-checkout.service.ts:497-641`, `booking.service.ts:2159-2223,2509-2523`, `payment.service.ts:933-1055` | **Partial** |
| **`xp-and-coins.md` / `rewards-revision-2026-11.md`** (Tokens-only, Milestones/Challenges/DailyLogin/Referrals, Admin CRUD, Freeze/Fraud/Abuse/Step-up) | API has Milestones, Challenges, Daily Login, Referrals, `reward-admin`, `reward-settings`, and `VOUCHER_RETURN` job; Mobile has Milestones/Challenges/DailyLogin. **Gaps:** API lacks Freeze/Unfreeze, Fraud reversal, Abuse report, and Step-up check; Web lacks ALL Stage 2 citizen UI and Stage 3 Admin UI (`SettingsComingSoon.tsx`); Mobile lacks Referrals; dead XP code remains. | `api/src/modules/reward*/`, `app/src/features/admin/components/SettingsComingSoon.tsx:8-48`, `app/src/features/gamification/lib/gamification.ts:16-85` | **Fail** |
| **`guest-invitation-screens.md`** (Guest invite link, RSVP, A4 letter, App/Universal Links) | API (`invitation/*`, `email-outbox/*`), Web `/invite/[token]`, and Mobile `invitation_page.dart` built. **Gaps:** No `/.well-known/assetlinks.json` or `apple-app-site-association`; Mobile manifest lacks HTTPS `autoVerify` / iOS `applinks:`; Web store buttons are "Coming soon" stubs. | `InvitationPageClient.tsx:40-42,618-624`, `AndroidManifest.xml:33-47` | **Partial** |
| **`event-venue-rule.md`** (Every event has Venue or Place; never both/neither) | Enforced in DB constraints (`20261126120000_venue_rule_constraints`) and `EventTemplate`/`MatchRequest` flows. **Gap:** Legacy `POST /v1/matches` still accepts optional `venueId` without `placeId`. | `event.prisma:39,192`, `match.controller.ts:27` | **Pass** *(with legacy caveat)* |
| **`international-foxer-applications.md`** *(Draft)* | Mobile PR `#530` partially neutralized Venue labels/TIN; API enforces zero KYC docs on Event/Venue/Provider; Web has PH-hardcoded docs and Admin drawer hides business/tax fields. | `role-request.controller.ts:66-140`, `AdminSubmissionsTable.tsx:24-47` | **Fail** |
| **`video-upload-analysis.md`** *(Draft)* | Web inline muted autoplay + upload progress implemented; Mobile Reels works. **Gaps:** Synchronous 100MB RAM-buffered ffmpeg encoding, dropped `posterUrl`/`durationSec`, no server `videosOnly` filter, no S3 cleanup on post delete. | `api/src/utils/video.ts:59-345`, `mobile/lib/features/republic/presentation/pages/videos_page.dart:228` | **Partial** |
| **ADR 0006** (Unattended events flagged for admin review, not auto-settled) | Daily 01:00 job atomically sets `reviewFlaggedAt`; zero auto-payout/refund; admin resolves via `POST /admin/bookings/:id/review-outcome`. | `unattended-events.job.ts:9-15`, `event-request.service.ts:224-242`, `booking.service.ts:1428-1480` | **Pass** |
| **ADR 0002 / Payout Holds (`api#609`)** | Single `stripe.transfers.create` call site (`payout.service.ts:296`) gated by `PayoutHoldRepo.isHeld` (`payout.service.ts:183`). Minor status mutation on `retryNotOnboardedForUser:528` (transfer still blocked). | `payout.service.ts:183-186,296-317,528-541`, `payout-hold.service.ts:183-195` | **Pass** *(minor caveat)* |

**Discrepancies Summary:**
- **Missing Requirements:** Partners App (`FUNC-01`), Rewards anti-abuse controls + Web/Admin Rewards UI (`FUNC-03`), App/Universal Links (`FUNC-05`), International KYC enforcement (`SEC-04`).
- **Incorrect Implementations:** Payouts to rejected/replaced suppliers (`INT-01`), Checkout-paid booking cancellations refunding ₱0 (`INT-02`), Item booking webhooks 404ing (`INT-03`), `priority_access` auto-confirming unpaid bookings (`SEC-01`), Web `organizer` role gate (`FUNC-02`), Mobile hardcoded `0.05` fee (`ARCH-02`).
- **Unexpected / Undocumented Behavior:** `POST /v1/event-transactions` open without authz (`SEC-02`), `GET /s3/get-cloudfront-url` signing arbitrary keys (`SEC-03`), `SQS` silently simulating dispatch with no consumer (`INT-12`), `sendResendEmail` logging email bodies in prod (`INT-12`).

---

## 8. Security and Privacy Assessment

### 8.1 Verified Strong Foundations
- **Authentication:** Better Auth consolidated across API, Web, and Mobile with **zero legacy JWT fallback paths**; `systemRole`/`roleType` protected by `input: false`; 12–128 char password policy + bcrypt cost 12; `requireEmailVerification: true`; session fixation revocation on account switch; session revocation on password/role change; boot-time `requireSecret()` entropy gate (`>= 32` chars).
- **Rate Limiting & Transport:** Redis-backed dual-axis (IP + account) auth rate limiters active in dev and prod; strict `CORS_ORIGINS` allow-list; `helmet()` enabled; single-use 60s atomic Redis `getDel` socket tickets.
- **Injection & Upload Defenses:** Zero `$queryRawUnsafe` / `$executeRawUnsafe` calls across API; `JsonLd.tsx` escapes `<` to `\u003c`; `VenuesMap.tsx` applies `escapeHtml`; magic-byte file verification (`detectFileType`) + `sharp` image re-encoding stripping EXIF/GPS; `signPrivateFiles()` strips `storageKey` in admin review queues; SHA-256 hashed 256-bit invitation tokens.
- **Client Storage:** Main Web App uses HttpOnly cookies via server proxy (zero `localStorage` tokens); Mobile uses encrypted `FlutterSecureStorage` + `RedactingLogInterceptor`.

### 8.2 High-Impact Vulnerability Chains Requiring Immediate Closure
1. **Enumeration -> Private Place Doxxing -> Unpaid Payout Chain:** `SEC-05` (`GET /events?organizerId=`) or `SEC-06` (`GET /passport/:userId`) -> obtain private `eventId` -> `SEC-01` (`POST /bookings/draft` with `priority_access` auto-confirms unpaid booking) -> `GET /places/event/:eventId` leaks full home `addressLine`/`lat`/`lng` AND `checkInAndSettle` pays out suppliers from platform funds without payment.
2. **Misconfiguration -> Mass KYC Leak Chain:** `AWS_S3_PRIVATE_BUCKET` omitted in prod (`SEC-03`) -> KYC documents uploaded to public `AWS_S3_BUCKET` -> `GET /s3/get-cloudfront-url?key=...` signs arbitrary keys for any authenticated user.
3. **172 Unguarded Authenticated Routes (`ARCH-01`):** While many routes (`admin`, `payment`, `payout`, `conversation`, `asset-booking`, `service-booking`, `investment`, `profile`) properly enforce ownership in services, the lack of a mandatory route-level guardrail allowed `SEC-01`, `SEC-02`, `SEC-03`, `SEC-05`, and `SEC-07` to slip into `staging`.

---

## 9. Database and Data Integrity Assessment

- **Relational Integrity:** `DB-01` proves real FK drift already occurred (`refunds` itemized FKs dropped 3× and currently absent in migrations). 15+ bare string IDs (`Promotion.*`, `PerkRedemption.bookingId`, `*.voucherId`, `Conversation.initiatorId`, `PartnerInvestment.withdrawnById`) lack DB-level FK enforcement, and 4 transactional uniqueness invariants (`PackageApplication`, `EventTemplate*`, `BookingAttendee`, blanket `VoucherRedemption`) rely only on JS checks.
- **Soft-Delete & Privacy Integrity:** Soft-deletion is fragmented across 5 incompatible patterns (`deletedAt` on `Asset`/`Service`/`File`, `status = archived` on `Venue`, `archivedAt` on `Place`, `isArchived` on `Post`, hard delete on `User`/`EventTemplate`). Because `Asset`/`Service` soft-delete leaves `status = available`, deleted listings leak through `GET /assets/:id` and 6+ transactional services (`DB-02`, `DB-05`). Hard `User` deletion (`DB-03`) creates the worst possible combination: destroying immutable financial/partner/chat history via `Cascade`, crashing with `P2003` on booking/invoice FKs, and never deleting private KYC S3 objects.
- **Scale & Deployment Safety:** Missing FK indexes across 20+ core tables (`DB-06`) will cause progressive table-scan degradation under real traffic. Running `prisma migrate deploy` inside `Dockerfile` `CMD` (`DB-07`) combined with `RAISE EXCEPTION` gates and unbatched full-table `UPDATE`s (`$O(N^2)$` email lowercase scan) creates real deployment-outage risk.

---

## 10. Testing Coverage and Gaps

Across all four repositories (`origin/staging`), the platform has **811 automated test files** (`303` API, `255` Web, `247` Mobile, `6` Partners App). However, volume overstates real production confidence:

1. **Mocking & Fidelity Gaps:** 54.1% of API specs (`164/303`) use `vi.mock`, with **80 specs mocking `utils/prisma` directly** (including `admin-delete-user.spec.ts` and `booking.confirm-payment.spec.ts`), masking real FK (`P2003`), unique (`P2002`), and currency/webhook bugs. Only 38 API integration tests run pure real Postgres, and all 9 payment integration tests mock the Stripe SDK.
2. **CI Blind Spots:**
   - **API CI** runs real Postgres 16 + migrations + tests (strong), but omits Redis and `ffmpeg` (`video.optimize.spec.ts` skips) and relies on substring matching in `migrations.schema-coverage.spec.ts` (which missed `DB-01`).
   - **Web CI** runs `pnpm install --no-frozen-lockfile` (lockfile drift risk) and executes **zero Playwright E2E tests** (`e2e/01`–`06`, 4 of which silently `test.skip` when data is missing).
   - **Mobile CI** runs static checks and unit/widget tests, but executes **zero `integration_test/`** flows and has **zero API permission/contract parity tests** (unlike Web).
   - **Partners App CI** only tests 4 boilerplate files (`Boilerplate 2026`).
3. **Untested Critical Workflows:** Concurrent `cancelWithRefunds` / webhook races (`INT-05`, `INT-06`), Checkout-paid booking cancellation (`INT-02`), item-booking webhook settlement (`INT-03`), zero-decimal currency round-trips (`INT-07`), real-DB `User` deletion with active bookings/investments (`DB-03`), `priority_access` + private `Place` access (`SEC-01`), and real-device Stripe/OAuth/App-Links flows.

---

## 11. Recommended Remediation Plan

### Phase 0 — Mandatory Production Release Blockers (Must Fix Before Launch)

| Priority & IDs | Recommended Correction & Approach | Required Tests | Acceptance Criteria | Dependencies / Side Effects | Blocks Prod? |
|---|---|---|---|---|---|
| **P0-1 (`SEC-01`, `INT-01`)** | In `BookingSvc.createBooking`, enforce `event.clientId === userId` and remove `priority_access` auto-confirmation (`status: pending` until paid); verify paid balance in `checkInAndSettle`. In `PayoutSvc.createPayoutsForEventBooking`, filter out `rejected` and `cancelled` transactions (`status: TransactionStatus.approved`). | Real-DB tests: `priority_access` user cannot attach to foreign event, remains `pending` until paid, cannot view private Place address or settle payouts unpaid; declined/replaced suppliers receive zero payouts. | Zero unpaid confirmations; zero payouts to declined/replaced suppliers; Place address hidden until paid confirmation. | Check if any UI relies on `priority_access` skipping payment (it shouldn't per ADR 0002). | **YES** |
| **P0-2 (`INT-02`, `INT-03`, `INT-05`, `INT-06`)** | Route all booking payment/refund lookups (`cancelWithRefunds`, `checkEligibility`, `EventEditSvc`, `BookingEditRequestSvc`, `eventBookingPaidAt`) through `PayableRepo.invoiceIdsForBooking(bookingId)`. Handle `asset`/`service` bookings in `settleSucceededIntent`. Add DB lock + atomic pre-claim + Stripe `idempotencyKey` to `cancelWithRefunds` and `WebhookSvc.processEventWithIdempotency`; write `providerReference` + `paid` atomically in `confirmPayment`. | Real-DB concurrency & integration tests covering Checkout-paid cancel refunds, item-booking `payment_intent.succeeded` webhook settlement, concurrent cancel & webhook deliveries. | 100% refund accuracy across both PaymentIntent and Checkout paths; zero duplicate refunds or duplicate `paid` rows; item bookings settle without browser callback. | Touches core payment ledger; run full payment suite + Stripe sandbox verification. | **YES** |
| **P0-3 (`INT-04`, `INT-07`)** | Align `Asset.currency` & `Service.currency` defaults with `currencyForCountry(country)` (default `"PHP"`), backfill existing mismatched dev/staging listings. Persist `currency` on `Booking`/`Invoice`/`Payout` and replace every hardcoded `"php"` / `toStripeCents` / `/ 100` with `toStripeAmount`/`fromStripeAmount`; remove wrong-currency platform-balance payout fallback. | Unit + integration tests for `PHP`, `USD`, and zero-decimal `JPY` through create-intent, Checkout, webhook, refund, dispute, and transfer. | Zero `CURRENCY_MISMATCH` on default PH listings; exact integer amounts on `JPY`/`KRW`/`VND`. | Requires additive migration if `currency` column is added to `Booking`/`Payout` (backfill `"PHP"`). | **YES** |
| **P0-4 (`SEC-02`, `SEC-03`, `SEC-04`)** | Lock down or remove `POST /v1/event-transactions` (enforce event/booking ownership + idempotency). Fail fast at prod boot if `AWS_S3_PRIVATE_BUCKET` is unset or equals `AWS_S3_BUCKET`; restrict/remove `GET /s3/get-cloudfront-url`; strip `storageKey` in `getMyRequests`. Enforce server-side KYC documents for Event/Venue/Provider applications and expose all fields in `AdminSubmissionsTable.tsx`. | HTTP authz tests asserting 403/404 for non-owners on `POST /event-transactions` and `/s3/get-cloudfront-url`; boot test failing without distinct private bucket; controller tests rejecting documentless Foxer applications. | Zero unauthorized escrow injection; private bucket guaranteed isolated in prod; server enforces KYC docs. | Verify AWS prod env has distinct `AWS_S3_PRIVATE_BUCKET` before deploy. | **YES** |
| **P0-5 (`DB-01`, `DB-02`, `DB-03`, `DB-04`)** | Add `@relation` for the 3 `refunds` FKs in `money.prisma` and restore via migration. Set `status = archived` alongside `deletedAt` on `Asset`/`Service` delete; guard `GET /assets/:id`, `PUT /assets/:id`, and all 6+ transactional services with `deletedAt: null` + `status === available`. Replace hard `User` delete with transactional anonymization/soft-delete (`deletedAt`, PII scrub, S3 purge of private KYC `storageKey`s, `Restrict` on financial/ledger FKs). Merge `api#641` and scrub `Place` `addressLine`/`lat`/`lng` on archived completed Places. | Real-DB migration diff check (`prisma migrate diff`); HTTP tests proving deleted assets return 404 and cannot be bid/quoted/attached; real-DB user-delete test verifying financial rows survive, other users' chats survive, and KYC S3 keys are deleted. | `refunds` FKs enforced in DB; zero soft-delete leaks; safe privacy-compliant account deletion without `P2003` crashes. | Changing `Cascade` -> `Restrict` + adding `User.deletedAt` requires additive migration and review of existing `deleteUser` specs. | **YES** |
| **P0-6 (`FUNC-01`, `FUNC-02`)** | Fix Web `OpenToOrganizersSection.tsx` and `OrganizingSection.tsx` to check `isEventCoordinator`. Decide launch scope for `fox-passport-republic-partners-app` (either complete `partners-app#1` with HttpOnly `/api/proxy` and remove `localStorage` tokens per `SEC-08`, OR expose owner-consent UI in the main web app and withhold `republicevents.com` from launch). | Web component tests for migrated `providerFoxer` Event Coordinator; Partners App auth/proxy E2E tests if launched. | Migrated Coordinators see appointments on Web; owners have a working, secure UI to accept/decline/withdraw revenue shares. | Directly tied to `api#537` and `partners-app#1`. | **YES** |

### Phase 1 — Pre-Launch Hardening (High Priority)

| Priority & IDs | Recommended Correction & Approach | Required Tests | Acceptance Criteria | Blocks Prod? |
|---|---|---|---|---|
| **P1-1 (`INT-08`, `INT-09`, `INT-10`)** | Serialize pending Checkout creation (`providerSessionId: null` counts as open attempt); move Stripe calls outside DB transactions; enforce `<= 100%` aggregate investor share + deterministic `orderBy` + `partnerId` aggregation; update `booking.totalAmount` on ad-hoc items; fix `BookingEditRequestSvc` delta `Payment` rows, `platformFeeAmount`, and venue repricing; cancel `openPaymentIntentId`/sessions on decline/cancel; add expiry sweep for unpaid item bookings + schedule `reconcileStaleCheckouts`. | Integration tests for dual-attempt blocking, investor >100% / duplicate-partner splits, ad-hoc item totals, upward/downward edit refunds, and item booking expiry. | Zero dual Stripe attempts, zero stranded investor cuts, zero stuck unpaid item calendars. | **YES** *(for full booking/investor launch)* |
| **P1-2 (`SEC-05`–`SEC-09`, `DB-05`)** | Lock down `GET /users/:id`, `GET /events?organizerId=`, `GET /booking-edit-requests`, `GET /passport/:userId` (non-owner stamp redaction), `GET /venues?mayorId=`, `GET /asset?ownerId=`. Sanitize `..` segments and enforce `Origin` check in Web `/api/proxy/[...path]/route.ts`; complete `USER_PAGES` in `src/proxy.ts`. Block resurrecting `archived` venues, fix `Post` `isArchived` check, and retire/guard legacy `POST /v1/matches` (`FUNC-04`). | HTTP IDOR regression test suite across every endpoint above; unit tests for Next.js proxy traversal & cross-origin POST rejection. | Zero horizontal IDORs or unpublished/archived record leaks. | **YES** |
| **P1-3 (`FUNC-03`, `DB-06`, `DB-07`)** | Implement Rewards anti-abuse controls (Token freeze/unfreeze, fraud flag/reversal, abuse report, step-up redemption) before enabling live Token redemptions; add FK indexes (`CREATE INDEX CONCURRENTLY` on prod) across the 20+ core tables; move `prisma migrate deploy` out of `Dockerfile` `CMD` into a dedicated pre-deploy release step; migrate `revenueSharePercent` to `Decimal(5,2)`. | API anti-abuse tests; `EXPLAIN ANALYZE` on hot booking/file/payment queries; CI check banning duplicate migration timestamps. | Anti-abuse gates live before Token economy opens; zero seq-scans on hot FKs; safe pre-deploy migration step. | **YES** *(Rewards anti-abuse blocks Token launch; FK indexes strongly recommended pre-launch)* |
| **P1-4 (`QA-01`, `ARCH-01`, `ARCH-02`)** | Upgrade `migrations.schema-coverage.spec.ts` to run `prisma migrate diff` against schema; add Redis + `ffmpeg` to API CI; switch Web CI to `--frozen-lockfile`; remove hardcoded `0.05` fee from Mobile (`item_booking_repository.dart`, `booking_models.dart`); begin ratcheting `MAX_UNGUARDED_ROUTES` from 173 toward 0 and add Mobile permission parity tests. | CI green with real schema-drift check, Redis, ffmpeg, and Mobile fee sourced from API preview. | Schema drift caught automatically in CI; Mobile estimates match `PlatformFeeConfig`. | **NO** *(except schema-drift check & Mobile fee fix — recommend pre-launch)* |

### Phase 2 — Post-Launch / Structural Improvements

- **`INT-11`, `INT-12`:** Complete investor/host payout reversals + persist reversal state on `Payout`; fix `PartnershipCheckoutSvc.cancelSponsorship`; exempt `/payments/webhook` from global IP rate limiter; gate `sendResendEmail` body logs to dev and move critical emails to `EmailOutboxSvc`; offload video transcoding to async worker; add distributed cron locking; remove unused SQS simulation or wire consumer.
- **`FUNC-03` (UI), `FUNC-05`, `FUNC-06`, `SEC-10`:** Build Web Stage 2/3 Rewards & Admin settings UI + Mobile Referrals; wire `/messages` on `AssetDetailClient.tsx:332`; fix/remove `Sync Account`; configure `.well-known` App/Universal Links and replace `"YOUR_API_KEY"` in `AndroidManifest.xml`; strip `systemRole`/decline notes/raw 500 `err.message` leaks (`SEC-10`); remove dead XP code.
- **`ARCH-03`, `QA-02`, `QA-03`:** Decompose 1,500–2,700 line god-files (`booking.service.ts`, `JourneyHero.tsx`, `ChatPanel.tsx`, `booking_flow_page.dart`); convert mocked Prisma financial tests to real-DB tests; enable Web Playwright E2E and Mobile `integration_test` in CI; clean boilerplate identifiers (`template-api-node`, `flutter_template`).

---

## 12. Production Release Readiness

### Verdict: **NOT READY FOR PRODUCTION RELEASE (NO-GO)**

FoxPassport is suitable for **controlled internal/staging testing only**. It must **not** be opened to live public users or real Stripe payments until the following minimum Go-Live Gate is met and verified with evidence:

1. **Zero Critical Financial Bugs:** `INT-01` (no payouts to declined/replaced suppliers), `INT-02` (Checkout-paid cancellation refunds), `INT-03` (item-booking webhook settlement), `INT-04` (default `PHP` currency alignment), and `INT-05` (locked/idempotent cancellation refunds) are fixed, tested against real Postgres + Stripe sandbox, and verified.
2. **Zero Critical/High Security & Privacy Holes:** `SEC-01` (`priority_access` + unscoped `eventId`), `SEC-02` (`POST /event-transactions`), `SEC-03` (mandatory distinct `AWS_S3_PRIVATE_BUCKET` + locked S3 signer), `SEC-04` (server-side KYC validation), and `SEC-05`–`SEC-09` (IDORs, public stamp redaction, unpublished listings, proxy sanitization) are closed and verified by HTTP security tests.
3. **Database & Deletion Integrity Restored:** `DB-01` (`refunds` FKs), `DB-02` (`Asset` soft-delete guards), `DB-03` (privacy-safe `User` deletion + KYC S3 purge), `DB-04` (`Place` address purge/scrub), and `DB-06`/`DB-07` (hot FK indexes + pre-deploy migration step) are applied and verified on staging with `prisma migrate diff` clean.
4. **Live Environment Verification Completed:** All Section 5 `UNVERIFIED` operational items (AWS private bucket isolation, live Stripe webhooks/transfers/reversals, Mapbox URL restrictions, OAuth production consent, and physical iOS/Android device QA) are executed and signed off.
5. **Scope Alignment:** Either complete `fox-passport-republic-partners-app` (`FUNC-01`, `SEC-08`) or formally defer `republicevents.com` and gate Token redemptions until anti-abuse controls (`FUNC-03`) are live; fix Web Event Coordinator `isEventCoordinator` check (`FUNC-02`).

---

## 13. Evidence and References

### Repositories & Commits Audited
- `active_workspace/fox-passport-republic-api` — `HEAD: f39d856`, `origin/staging: 23d9d28`, `origin/main: 7ba1fa3`, local branch `fix/place-delete-removes-unused: 8c9d99a`
- `active_workspace/fox-passport-republic-app` — `HEAD: 5f13ae5e`, `origin/staging: 58bb3de5`, `origin/main: 475b3b9a`
- `active_workspace/fox-passport-republic-mobile` — `HEAD: ab5785d`, `origin/staging: 950308a`, `origin/main: 4797c20`
- `active_workspace/fox-passport-republic-partners-app` — `HEAD: 06f0945`, `origin/staging: dfb01cf`, `origin/main: 962451f`

### Key Specifications & ADRs Cross-Checked
- [places-match-requests-stamps.md](file:///c:/Users/devrm/Documents/GitHub/FORHU/foxpassport-library/workspace_knowledge/forhu/foxpassport/requirements/places-match-requests-stamps.md)
- [partners-role-model.md](file:///c:/Users/devrm/Documents/GitHub/FORHU/foxpassport-library/workspace_knowledge/forhu/foxpassport/requirements/partners-role-model.md)
- [one-outstanding-balance.md](file:///c:/Users/devrm/Documents/GitHub/FORHU/foxpassport-library/workspace_knowledge/forhu/foxpassport/requirements/one-outstanding-balance.md)
- [rewards-revision-2026-11.md](file:///c:/Users/devrm/Documents/GitHub/FORHU/foxpassport-library/workspace_knowledge/forhu/foxpassport/requirements/rewards-revision-2026-11.md) & [xp-and-coins.md](file:///c:/Users/devrm/Documents/GitHub/FORHU/foxpassport-library/workspace_knowledge/forhu/foxpassport/requirements/xp-and-coins.md)
- [guest-invitation-screens.md](file:///c:/Users/devrm/Documents/GitHub/FORHU/foxpassport-library/workspace_knowledge/forhu/foxpassport/requirements/guest-invitation-screens.md)
- [event-venue-rule.md](file:///c:/Users/devrm/Documents/GitHub/FORHU/foxpassport-library/workspace_knowledge/forhu/foxpassport/requirements/event-venue-rule.md)
- [international-foxer-applications.md](file:///c:/Users/devrm/Documents/GitHub/FORHU/foxpassport-library/workspace_knowledge/forhu/foxpassport/requirements/international-foxer-applications.md)
- [video-upload-analysis.md](file:///c:/Users/devrm/Documents/GitHub/FORHU/foxpassport-library/workspace_knowledge/forhu/foxpassport/requirements/video-upload-analysis.md)
- [Booking Architecture Proposal](file:///c:/Users/devrm/Documents/GitHub/FORHU/foxpassport-library/workspace_knowledge/forhu/foxpassport/deliverables/rmValdez/2026-12-08-booking-architecture/architecture.md)
- [API GOTCHAS.md](file:///c:/Users/devrm/Documents/GitHub/FORHU/foxpassport-library/active_workspace/fox-passport-republic-api/docs/GOTCHAS.md) and ADRs `0001`–`0014` (`active_workspace/fox-passport-republic-api/docs/adr/`).
