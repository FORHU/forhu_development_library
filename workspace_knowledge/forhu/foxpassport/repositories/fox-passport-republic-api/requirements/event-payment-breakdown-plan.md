---
title: Event payment breakdown — per-category commission, FoxPassport fee and processing fee
status: draft
created: 2026-11-06
created_by: averie-gaspar
updated: 2026-11-10
updated_by: []
---

# Event payment breakdown — plan

How an Event is priced, charged and paid out once an EventFoxer has set the Foxers for it.
This plan replaces the current event pricing formula and settles the places where the code
disagrees with itself. Code facts were read from `fox-passport-republic-api` `staging`
on 2026-11-06. Anything marked **Pending** is still waiting on an answer from the product owner.

Implementation tasks, module by module: [event-payment-breakdown-tasks.md](event-payment-breakdown-tasks.md).

Related: [stripe-sandbox-payments-plan.md](stripe-sandbox-payments-plan.md) covers getting
Stripe running end to end on a sandbox. This plan changes *what* is charged, not how Stripe is wired.

## 1. Decisions (product owner, 2026-11-06)

| # | Topic | Decision |
|---|---|---|
| D1 | Foxer price | Each Foxer is paid **their own listing price**. |
| D2 | Which Foxers | Every supplier on the Event: Venue (Mayor), Gear, Service, Performer and Provider Foxers. |
| D3 | FoxPassport fee base | Charged on **Foxer prices only**, never on the EventFoxer's commission. |
| D4 | FoxPassport fee rate | Set by the admin **per category**, then added on top of each Foxer's price. Applies to every Event. |
| D5 | EventFoxer commission | **One** percentage per EventFoxer (0–100%), applied to **every Event they created**. It is not set per Event or per category. |
| D6 | Commission changes | The EventFoxer can change their rate at any time, but the change only reaches Events with **no bookings yet**. An Event with a booking keeps the rate its clients saw. |
| D7 | Processing fee | Add **3% per category** to cover Stripe. Stripe's own fee is paid out of it at charge time. |
| D8 | Client view | The client sees **every line and the total**. |
| D9 | When money moves | The client pays **before** the Event. Foxers and the EventFoxer are paid **after** the Event. |
| D10 | Refunds | If the Event is cancelled or refunded, the client gets **everything** back: Foxer prices, commission, FoxPassport fee and processing fee. |
| D11 | Vouchers / discounts | **Out of scope.** Not part of this breakdown. |
| D12 | Event types | Both a privately hired Event (Match) and a ticketed Event. |

## 2. The formula

For each Foxer line item `i` on the Event, with listing price `Pᵢ` in category `cᵢ`:

```
commissionᵢ     = Pᵢ × commissionPct(eventFoxer)       → EventFoxer   (one rate for all their Events)
platformFeeᵢ    = Pᵢ × platformFeePct(cᵢ)              → FoxPassport   (admin, per category)
processingFeeᵢ  = Pᵢ × 3%                              → Stripe reserve

itemsTotal      = Σ Pᵢ
commissionTotal = Σ commissionᵢ
platformFee     = Σ platformFeeᵢ
processingFee   = Σ processingFeeᵢ
clientTotal     = itemsTotal + commissionTotal + platformFee + processingFee
```

Each amount is rounded to 2 decimals **per line**, and the totals are sums of the rounded lines.
That way the lines the client sees always add up to the total they pay.

### Worked example

The EventFoxer's commission is 10%, and that rate covers all their Events. The admin sets the FoxPassport
fee to 5% for venues and 6% for catering.

| Line | Foxer price | Commission | FoxPassport fee | Processing 3% | Client pays |
|---|---:|---:|---:|---:|---:|
| Venue (Mayor) | 10,000 | 1,000 (10%) | 500 (5%) | 300 | 11,800 |
| Catering (ServiceFoxer) | 5,000 | 500 (10%) | 300 (6%) | 150 | 5,950 |
| **Total** | **15,000** | **1,500** | **800** | **450** | **17,750** |

After the Event:
- The Mayor gets 10,000 and the caterer gets 5,000. Both receive their **full price**.
- The EventFoxer gets 1,500.
- FoxPassport keeps 800.
- The 450 processing fee covers Stripe's charge on 17,750. See [§6](#6-open-questions) Q3.

## 3. Where the code disagrees today, and the fix

| # | Today | Fix |
|---|---|---|
| C1 | The fee is charged on `itemsTotal + hostMarkup`, so FoxPassport takes 5% of the commission (`src/modules/event-template/event-template.service.ts:473`). | Charge the fee **per line, on the Foxer price only** (D3). |
| C2 | There are three fee sources. `EventTemplate.platformFeePct`, the `PLATFORM_FEE_PERCENT` env var (default 5) and the admin `PlatformFeeConfig` table are each read by different code paths. | **`PlatformFeeConfig` is the only source**, looked up by category (D4). Seed one default rule (5%, no category) so every category resolves. Stop reading the env var and `platformFeePct`; drop them later in a separate migration. |
| C3 | Unit bug: `platformFeePct` defaults to `0.05`, and any value of 1 or less is read as a fraction, so **1% becomes 100%**. | Removed by C2. Every new percentage column stores **percent** (`5.00` = 5%) as `Decimal(5,2)`, never a fraction. |
| C4 | Commission is `hostMarkupPct`, set **separately on each template**. | Store **one** commission rate per EventFoxer (D5) and use it for all their Events. Stop reading `EventTemplate.hostMarkupPct` and remove it from template create/update. |
| C5 | Changing `hostMarkupPct` reprices a template even after it has been booked. | The rate is copied onto each booking line when the booking is created (§4.1 snapshot). A rate change only affects Events with no non-cancelled bookings (D6). |
| C6 | An EventFoxer can override a Foxer's price (`agreedPrice` on `attachAsset/Service/Venue`), and an accepted bid also sets it. | Price = the Foxer's **listing price** (D1). Remove the EventFoxer override. Bids: see Q5. |
| C7 | Central Payment's `PricingSvc` has no commission at all, and adds its fee on the subtotal. | Event checkout uses the **same breakdown function** as booking (§4.2). It has a single source of truth. |
| C8 | Central Payment's `allocatePayouts` subtracts a mocked gateway fee (`2.9% + 15`) and a share of the platform fee from the payee. On `staging` this now only runs for **sponsorships**; event items already pay the full `agreedPrice` at booking completion. | Event payouts already match D2/D9. Remove the mocked gateway fee once the processing fee exists (sponsorship becomes a separate decision, see Q8). |
| C9 | A Custom Vibe Match with no items takes its price from the **client's** `totalAmount`. | Under D1 the price must come from the Foxers. See Q6. |
| C10 | There is no processing-fee line. Stripe's fee comes silently out of FoxPassport's balance. | Add a 3% processing fee per line (D7). |

`docs/PAYMENTS.md` §1–2 in the API repo describes C8 as it was before the payout change. That doc
gets updated in the same PR.

## 4. Changes

### 4.1 Schema (`prisma/schema/event.prisma`, `money.prisma`)

All additions are nullable or have a default, so they are safe on populated tables (AGENTS.md §5).

- **EventFoxer commission rate**: `commissionPct Decimal(5,2) @default(0)` on the EventFoxer's
  profile. **Pending:** whether it goes on `User` or `UserProfile`. One rate per EventFoxer, no per-category table.
- **Per-Event snapshot**: `Event.commissionPct`. It is copied from the EventFoxer's rate when the Event
  gets its first booking, and every later booking on that Event uses it.
- **Line-item snapshot** on `EventAssetTransaction`, `EventServiceTransaction` and
  `EventVenueTransaction`: `category`, `commissionPct`, `commissionAmount`, `platformFeePct`,
  `platformFeeAmount`, `processingFeeAmount`. These are written when the booking is created, so
  a later rate change never moves a price the client already accepted.
- **`Event`**: add `processingFeeAmount`. Keep `hostMarkupAmount`, which now holds the commission
  total, and `platformFeeAmount`. Both are sums of the line snapshots.
- **`Booking`**: add `processingFee`, alongside the existing `hostMarkup` and `platformFee`.
- **`PlatformFeeConfig`**: no column change. Event lines resolve with `transactionType = "event_item"`
  and `category = cᵢ`, falling back to the default rule.
- **Processing fee rate**: `PROCESSING_FEE_PERCENT` config, default `3`. See Q4 on whether admins edit it.
- **Deprecate**: `EventTemplate.platformFeePct` and `EventTemplate.hostMarkupPct`. Stop reading them now
  and drop them in a later migration. Backfill: set each EventFoxer's starting rate from their templates'
  `hostMarkupPct` (**Pending:** which value to use when their templates differ, e.g. the most common one).

### 4.2 Pricing: one function

Replace `EventTemplateSvc.calculateTotalsBreakdown` with
`PricingSvc.calculateEventBreakdown(template, exclusions)`. It returns the line items from §2 plus the
totals. Every event path calls it:

- `BookingSvc.bookFromTemplate` (template booking)
- `EventRequestSvc.spawnRequestFromTemplate` (event request / Match)
- `MatchSvc.createMatchRequest`
- `EventCheckoutSvc.createEventCheckout` and `getPaymentSummary` (Central Payment)
- the template preview endpoints that already return `calculateTotalsBreakdown(...)`

### 4.3 Rate endpoints

- **EventFoxer commission:** `GET` / `PUT /v1/profile/commission` with body `{ commissionPct }`, guarded by
  `template:manage` (eventFoxer). Joi validates 0–100. Saving it reprices the EventFoxer's Events that have
  **no bookings**; booked Events keep their `Event.commissionPct` snapshot. The response lists
  which Events kept their old rate, so the EventFoxer knows.
- **FoxPassport fee per category:** the existing admin `PlatformFeeConfig` screen
  (`/v1/admin/platform-fee-configs`, guarded by `fees:manage`), with one rule per category plus the default
  rule. Saving it affects new bookings only; bookings already made keep their line snapshots.

### 4.4 Breakdown for the client (D8)

`GET` template, event and checkout summary responses return:

```json
{
  "lines": [
    { "kind": "venue", "category": "beach_resort", "foxerId": "…", "quantity": 1,
      "unitPrice": 10000, "price": 10000,
      "commissionPct": 10, "commission": 1000,
      "platformFeePct": 5, "platformFee": 500,
      "processingFeePct": 3, "processingFee": 300, "lineTotal": 11800 }
  ],
  "itemsTotal": 15000, "commissionTotal": 1500,
  "platformFee": 800, "processingFee": 450, "total": 17750, "estimatedTotal": 17750, "currency": "PHP"
}
```

`estimatedTotal` stays as an alias of `total` for current API consumers.

### 4.5 Payment and payout (D9)

- **Charge:** the client pays `clientTotal` in full before the Event (Separate Charges and Transfers,
  as today). Bookings stay `pending` until payment succeeds.
- **Payout:** keep `PayoutSvc.createPayoutsForEventBooking`, which runs when the booking reaches
  `completed`:
  - each Foxer gets their **price** (`Pᵢ`), not a recomputed amount;
  - the EventFoxer gets the commission total;
  - FoxPassport's fee and the processing fee stay in the platform balance.
- Events that ended with no check-ins stay flagged for review, so nobody is paid until a person settles them (existing behaviour).
- The investor revenue-share split (`splitForInvestors`) stays as it is.

### 4.6 Refunds (D10)

Cancelling or refunding before payout refunds the **full `clientTotal`**: Foxer prices, commission,
FoxPassport fee and processing fee. No payouts have fired yet, so there is nothing to reverse.
Stripe does **not** return its own fee on a refund, so FoxPassport absorbs that loss (see Q3).

### 4.7 Vouchers (D11)

Out of scope. Leave the existing voucher code untouched, and don't apply vouchers in the new event
breakdown. See Q7.

## 5. Tests and checks

New or updated specs:
- breakdown math: the worked example, rounding per line, fallback to the default fee rule;
- the commission rate: a change reprices unbooked Events only, and a booked Event keeps its snapshot;
- fee resolution by category (specific rule beats the default);
- payout amounts equal the Foxer prices plus the commission total;
- a full refund before payout;
- the unit regression: a 1% fee is 1%, not 100%.

Then the five repo checks: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.

## 6. Open questions

| # | Question | Assumed until answered |
|---|---|---|
| Q1 | **What is a "category"** for the admin's FoxPassport fee? The item type (venue / gear / service / performer), or the listing's own category (e.g. `beach_resort`, `catering`, `dj`)? | The listing's own category slug, with the item type as the fallback. **Handled in T3 (2026-11-09):** rules can name the item type (`category`), the listing category under it (`subcategory`), or neither (default); the most specific wins, so either answer works without a code change. |
| Q2 | "The fee is set by the foxers per category": does a Foxer set anything besides their price, or is the fee rate admin-only? | Foxers set their price; only the admin sets the fee rate. |
| Q3 | Stripe's real fee is not exactly 3% (it adds a fixed amount per charge, and international cards cost more), and Stripe keeps its fee when a payment is refunded. Who absorbs the difference? | FoxPassport absorbs it. |
| Q4 | Is the 3% one fixed rate, or should the admin be able to change it (per category)? | A config value of 3%, the same for every category. |
| Q5 | Can bids still set a price that differs from the listing price? | No. An accepted bid uses the listing price. |
| Q6 | A Custom Vibe Match has no Foxers yet. What does the client pay up front? | It can't be paid until the EventFoxer adds Foxers. Until then it's a request with no charge. |
| Q7 | Should existing vouchers be **blocked** on events for now, or left working the old way? | Blocked on event bookings. |
| Q8 | Sponsorship payouts still deduct the mocked gateway fee. Keep that, or switch them to the 3% model? | Keep it for now. It's a separate flow. |
| Q9 | **Ticketed events:** today each attendee's booking creates its own Event and its own supplier transactions, and each attendee pays the **whole** template price. So each Foxer is paid once per attendee. How should a ticket be priced? Options: (a) keep it per attendee; (b) the EventFoxer sets a ticket price and Foxers are paid once per Event; (c) the total divided by capacity. | Pending. This needs a decision before the ticketed part is built. |
| Q10 | Does "only before booking" mean before the first booking **created**, or before the first **paid**? | Before the first created booking. |
| Q11 | When an EventFoxer changes their one commission rate, should Events that already have bookings keep the old rate (assumed), or should the change be blocked until none of their Events have bookings? | Booked Events keep their old rate; unbooked Events take the new one. |
