---
title: Payment Settlement — Architecture
status: active
updated: 2026-12-03
created_by: rmValdez
updated_by: []
---

# Payment Settlement: one ledger, one settlement step

Fixes api#562 (event checkout double-charges and never confirms the booking) and api#563 (legacy match payments leave booking lines `pending`). API only (`fox-passport-republic-api`, branch `fix/payment-settlement` from `staging`). Plan: [deliverables.md](deliverables.md). Plain-language guide: [diagrams.md](diagrams.md).

## 1. Decisions (rmValdez, 2026-12-03)

**Principle: a booking has one outstanding balance, whichever way it is paid.** It is the source of truth for every payment feature, now and later: [requirement](../../../requirements/one-outstanding-balance.md).

1. **Only the booker can pay.** Attendees, guests and providers can't pay someone else's booking (already enforced: `PayableRepo.userId`, `event.clientId`; tested here).
2. **Fully paid → refused.** The normal booking payment (PaymentIntent, web and mobile) and the event Pay Now panel (`POST /v1/events/:eventId/checkout`, Stripe Checkout) both read the same ledger.
3. **Partly paid → only the remaining balance.** Never the full amount again. The normal payment charges exactly what's left. Pay Now bills whole lines (payouts are allocated per line), so when the booking is partly paid it refuses and points to the normal payment.
4. **Unfinished attempt → checked at Stripe first, never cancelled blind:**
   - processing → the new attempt is refused (try again shortly);
   - succeeded → refused, "already paid";
   - cancelled or expired → the new attempt is allowed;
   - opened but never paid (`requires_payment_method`, `requires_confirmation`, `requires_action`; a Checkout session still `open`) → cancelled or expired, then the new attempt is allowed. These never expire on their own, so leaving them would block the booker.
5. **Payment succeeded → settled once.** One settlement function confirms the booking and approves its venue, gear and service lines.
6. **Duplicate webhook → no change.** Settlement is idempotent.
7. **Scope: API only.** Web or mobile change only if the UI can't reflect the API's answers. No automatic duplicate refund: duplicate collection is prevented instead.

Both start paths run the check and the start of a payment under one per-booking lock, so they are atomic with respect to each other.

**Scope kept small (rmValdez, 2026-12-03):** these are two bug fixes, not a payment redesign. No change to partial-payment handling beyond "only the rest", refund calculations, payout allocation or voucher settlement; no migration unless proven necessary (see §4).

8. **Vouchers: refused on Pay Now for every Event.** Per-line Events already refused them; on older Events a voucher would bill less than the booking owes, so it could never settle. A voucher is applied when booking, in the booking's total.
9. **Different fee figures are refused loudly, never silently.** An older Event's booking priced its fee as a venue booking (`transactionType: "venue"`, the venue's category); Pay Now prices it as an event (`"event"`, the event's category). With no fee rules or promotions configured both are 5% and match; a rule or promotion for one context but not the other changes the figure. Pay Now then refuses with "pay from the booking" (which charges the booking's own total) and logs `[PAYMENT-ATTENTION]` with both figures.

## 2. Current state (verified in code, 2026-12-03)

| Path | Records payment on | Confirms booking | Approves lines |
| :--- | :--- | :--- | :--- |
| `POST /bookings` pending payment settled (`PaymentSvc.updatePayment`) | booking invoice (`sourceType: booking`) | yes (`BookingRepo.markConfirmed`) | yes (`approveBookingTransactions`) |
| PaymentIntent webhook, no pending payment (`settleSucceededIntent` → `createPayment`) — legacy `/v1/matches` | booking invoice | yes | **no** (api#563) |
| `BookingSvc.confirmPayment`, no pending payment (`createPayment`) | booking invoice | **no** (waits for the webhook) | **no** |
| Event checkout (`WebhookSvc.handlePaymentSuccess`) | its own invoice, items = the booking's lines (`event_*_transaction`) | **no** (api#562) | **no** |

- `PayableRepo.paidForBooking` reads only the booking invoice, so a PaymentIntent can't see an event-checkout payment.
- `EventCheckoutSvc.createEventCheckout` reads only its own invoices, and `PAYABLE_STATUSES` includes `approved` lines, so it charges a booking the normal payment already paid.
- Already safe: repeated or concurrent event checkouts reuse one invoice (advisory lock); webhook redelivery is skipped (`processEventWithIdempotency`); `markConfirmed` only moves `pending` → `confirmed` (api#553).

## 3. Design

### 3.1 One ledger: `PayableRepo.paidForBooking`

What a booking has paid = paid payments on its booking invoice **plus** paid payments on any invoice whose items are the booking's own lines (`event_venue_transaction`, `event_asset_transaction`, `event_service_transaction` with `bookingId`). Refunds aren't counted (unchanged). `exceptReference` keeps working for `intentShortfall`.

Every reader gets the same answer: `createPaymentIntent` (due amount), `intentShortfall`, the event checkout, and settlement.

### 3.2 One settlement step: `PaymentSvc.settleBooking(bookingId)`

Called after **every** payment is recorded as paid, by every path:

1. Load the booking (status, total). Not `pending` or `confirmed` (cancelled, completed, refunded, …) → change nothing.
2. `paid = PayableRepo.paidForBooking(bookingId)`. `paid < total` → change nothing (short payment, as api#559).
3. `pending` → `BookingRepo.markConfirmed` (only one caller wins); the winner awards the First Booking badge and announces (`bookings` to the booker, organizer, admins).
4. Approve the booking's included `pending` lines (idempotent `updateMany`, as `approveBookingTransactions` does now; also for an already-`confirmed` booking, which repairs api#563 bookings on the next settlement).
5. Returns whether this call confirmed the booking.

Callers:

- `PaymentSvc.updatePayment` (pending → paid): replaces its own `markConfirmed` + `approveBookingTransactions`.
- `PaymentSvc.settleSucceededIntent`: replaces its own confirm block (fixes api#563).
- `BookingSvc.confirmPayment`: after any of its three branches (the `createPayment` branch confirmed nothing before).
- `WebhookSvc.handlePaymentSuccess`: after the payment transaction commits, for the booking its invoice covers (found from the booking line items' `bookingId`); partnership and sponsorship invoices have no booking and are untouched (fixes api#562).

`WebhookSvc` is in `payment`, like `PaymentSvc`; the step stays in the service layer (`pnpm validate`).

### 3.3 Starting a payment: one lock, one balance, attempt lifecycle

Both start paths take the same lock, `pg_advisory_xact_lock(hashtextextended('booking-pay:<bookingId>', 0))`, around: read the ledger → resolve the other path's unfinished attempt → record their own attempt. The event checkout keeps its existing event lock and booking row lock inside it.

**Resolving the other path's unfinished attempt** (§1 rule 4), by asking Stripe for its state:

| Other attempt | Stripe state | New attempt |
| :--- | :--- | :--- |
| PaymentIntent | `processing` | refused, 409 `PAYMENT_IN_PROGRESS` |
| PaymentIntent | `succeeded` | refused, 409 `NOT_PAYABLE` (settled by its webhook) |
| PaymentIntent | `canceled` | allowed |
| PaymentIntent | `requires_payment_method` / `requires_confirmation` / `requires_action` | cancelled, then allowed; if the cancel fails because it moved on, re-read and apply this table |
| Checkout session | `complete` | refused, `NOT_PAYABLE` |
| Checkout session | `expired` | allowed |
| Checkout session | `open` | expired, then allowed; same re-read on failure |

A Stripe call that fails for a network reason refuses the new attempt (try again), never allows it blind.

The Stripe reads happen inside the lock, bounded by the client timeout: short calls, and the alternative (deciding outside the lock) reopens the race this fixes.

**Event checkout** (`createEventCheckout`):

- Booking not `pending`, or `paid ≥ total` → 409 `NOT_PAYABLE` "This booking is already paid."
- `paid > 0` → 409 `PAY_REMAINING_FROM_BOOKING`: the panel bills whole lines; the normal payment charges exactly what's left.
- The checkout's total ≠ the booking's total (an event priced before per-line breakdowns, or a voucher) → 409, pay from the booking. Keeps "paid ≥ total" exact for settlement.
- Other attempt: the booking's PaymentIntent, per the table.

**Normal payment** (`createPaymentIntent`):

- Charges `total − paid` from the shared ledger; `≤ 0` → `NOT_PAYABLE` (already there, now counting event-checkout payments).
- Other attempt: an event-checkout session for this booking's lines, per the table.
- Stores the intent id on the booking's pending payment (`providerReference`) so the other path can find it; `settleSucceededIntent` already looks it up first. Phase 1 confirms this is safe with the Stripe idempotency key (a repeat tap returns the same intent).

### 3.4 Web panel

`getPaymentSummary` reports nothing owed when the booking is paid, so the web hides **Pay Now** without a web change; checked in phase 4, otherwise a small app follow-up.

## 4. How it collides with the project

- **Match requests (api#525, PR api#560):** create the pending payment, settled by `updatePayment` → settlement; behavior unchanged.
- **api#559 short payments:** `intentShortfall` now sees event-checkout payments; settlement uses the same "covers the total" rule.
- **Payouts:** `allocatePayouts` (event checkout) still runs once per invoice; settlement only approves lines, which payouts read later at `completed`. No payout logic changes.
- **Guest Management (api#568, eyyannnn):** waits for this; stamps per guest rely on check-in, which needs the booking `confirmed`.
- **Stripe calls added:** cancel PaymentIntent, expire Checkout session — both outside DB transactions, as the existing checkout code does.
- **One additive column: `bookings.openPaymentIntentId`** (migration `20261203100000_booking_open_payment_intent`, nullable, no backfill). Needed because Pay Now has to find the booking's unfinished PaymentIntent to check it at Stripe (§1 rule 4), and no existing field can hold it:
  - `Booking.stripePaymentId`: refunds (`MatchSvc` → `PaymentSvc.refundPayment`) and payouts read it as the paid intent; pointing it at an unpaid one breaks them.
  - The booking's pending payment (`providerReference`): legacy match bookings have none, and creating one would let the 30-minute sweep cancel the booking with it.
  - Stripe's search API: eventually consistent (can lag about a minute), so it can't settle a race.

## 5. Sequence

```mermaid
sequenceDiagram
  participant C as Citizen (booker)
  participant API
  participant S as Stripe
  participant L as Ledger (paidForBooking)
  C->>API: Pay (either path)
  API->>L: paid vs total
  alt nothing owed
    API-->>C: 409 already paid
  else owed
    API->>S: cancel / expire the other path's unfinished attempt
    alt other attempt already succeeded
      API-->>C: 409 already paid
    else
      API->>S: create intent / session
      S-->>C: card form
      S->>API: webhook (paid)
      API->>API: record payment
      API->>API: settleBooking: confirm if paid ≥ total, approve lines
    end
  end
```

## 6. Residual risks

- A Stripe call that fails for a network reason: the new payment is refused (retry later), never allowed blind.
- A PaymentIntent confirmed by the client at the same moment it is cancelled: Stripe settles it one way; a failed cancel is re-read and the table applied.
- Bookings already confirmed with `pending` lines (api#563, before this fix): repaired the next time they settle; a one-off repair script is out of scope unless dev data shows any (check in phase 4).
