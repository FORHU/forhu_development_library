---
title: Event payment breakdown — implementation tasks
status: active
created: 2026-11-06
created_by: averie-gaspar
updated: 2026-11-11
updated_by: [averie-gaspar]
---

# Event payment breakdown — implementation tasks

The tasks that implement [event-payment-breakdown-plan.md](event-payment-breakdown-plan.md), module by
module, in the order to build them. Read the plan first for the *why*: the decisions, the formula and the
worked example. This page is the *what* and *how*: which files each task touches, what to do, and how you
know it's done.

- **Issue:** [`fox-passport-republic-api#264`](https://github.com/FORHU/fox-passport-republic-api/issues/264)
- **Branch:** `feat/event-payment-breakdown`, from `staging`. One branch for the whole feature, unless
  the team splits it.
- **Who's working on what:** the owner's task record
  ([averie-gaspar](../tasks/averie-gaspar/event-payment-breakdown.md)). If you take a task, say so there
  or in the issue, so two people don't pick up the same one.

## How to follow these tasks

1. **Go in order.** Each module depends on the ones above it: the pricing function (T4) needs the schema
   (T1) and fee rules (T3); every caller (T6–T12) needs T4.
2. **Check the blocker column first.** A task marked ⛔ waits on a product decision (plan §6). Don't
   guess the answer; ask, then record it in the plan's decision table.
3. **Follow the repo rules** (`AGENTS.md` in the API repo):
   - keep the layers: routes → controller → service → repository;
   - guard routes with `requirePermission(...)`, never role names;
   - use `AppTransactionClient` for `tx` parameters;
   - migrations only add columns (nullable or with a default). Read the generated SQL before applying it,
     and never run `prisma migrate dev` without `--create-only` (GOTCHAS §7).
4. **Money is `Prisma.Decimal`, never a float,** rounded to 2 decimals per line. Percentages are stored
   as percent (`5.00` = 5%), never as a fraction.
5. **When a task is done:** tick it here, add a line to its "Done" note (who, date, what changed), and
   run the five checks: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
   Report each as passed, failed, pre-existing or blocked. Never call a blocked check a pass.

## Status

| Task | Module | Status | Blocked by |
|---|---|---|---|
| T1 | Schema, migration, backfill | ✅ done, merged to `staging` (PR #271, 2026-11-09) | — |
| T2 | Config | ✅ T2.1, T2.3 merged to `staging` (PR #276, 2026-11-09); T2.2 moved into T6.2/T12.1 | — |
| T3 | platform-fee-config | ✅ done, merged to `staging` (PR #276, 2026-11-09) | — (Q1 handled: both readings supported) |
| T4 | pricing | ✅ done, merged to `staging` (PR #280, 2026-11-09) | — |
| T5 | profile (commission rate) | ✅ done, merged to `staging` (PR #282, 2026-11-09) | — (Q11 assumption) |
| T6 | event-template | ✅ done, merged to `staging` (PR #282) | — |
| T7 | event-transaction | ✅ done, merged to `staging` (PR #282) | — |
| T8 | booking | ✅ T8.1, T8.2 merged (PR #282); T8.3 not started | Q9 (T8.3) |
| T9 | event-request | ✅ done, merged to `staging` (PR #282) | — (Q6 assumption) |
| T10 | match | ✅ done, merged to `staging` (PR #304, 2026-11-11) | — (Q6 assumption) |
| T11 | bidding | not started | Q5 |
| T12 | Central Payment checkout | ✅ T12.1, T12.2 merged (#282); T12.3 merged (#304) | — (Q7 assumption) |
| T13 | payouts | ✅ done, merged to `staging` (PR #304) | — |
| T14 | refunds | ✅ done, merged to `staging` (PR #304) | — (owner decision on policy %) |
| T15 | tests | ✅ done, merged to `staging` (PR #318, 2026-11-11) | — |
| T16 | docs | ✅ done, merged to `staging` (PR #318, 2026-11-11); the library plan is marked `implemented` once T8.3 and T11 are done or moved out | — |
| T17 | verification and PR | ✅ five checks pass, review fixed, PR #318 merged to `staging` (2026-11-11), `Part of #264` (no `Closes`) | #264 stays open for T8.3 (Q9) and T11 (Q5): move them to follow-up issues, or wait (owner's call) |

## Tasks

### T1 — Schema, migration and backfill ✅
Files: `prisma/schema/identity.prisma`, `event.prisma`, `booking.prisma`,
`prisma/migrations/20261109120000_add_event_payment_breakdown/`, `tools/backfill-eventfoxer-commission.ts`,
`tests/backfill-eventfoxer-commission.spec.ts`, `tests/backfill-eventfoxer-commission.integration.test.ts`.

- [x] **T1.1** `users.commissionPct DECIMAL(5,2) NOT NULL DEFAULT 0`: the EventFoxer's one rate (Q13: on `users`).
- [x] **T1.2** `events.commissionPct DECIMAL(5,2)` (null until the first booking) and `events.processingFeeAmount`.
- [x] **T1.3** On `event_asset_transactions`, `event_service_transactions` and `event_venue_transactions`: `category`,
  `commissionPct`, `commissionAmount`, `platformFeePct`, `platformFeeAmount`, `processingFeeAmount`, all nullable.
  Null means the line was priced the old way.
- [x] **T1.4** `bookings.processingFee DECIMAL(12,2) NOT NULL DEFAULT 0`.
- [x] **T1.5** `EventTemplate.hostMarkupPct` and `platformFeePct` marked deprecated in the schema. Not dropped.
- [x] **T1.6** Migration generated with `prisma migrate diff --from-schema <staging schema> --to-schema prisma/schema --script`
  (no database needed) and read: only `ADD COLUMN`, no `DROP`, no rename.
- [x] **T1.7** Backfill: each EventFoxer whose rate is still 0 gets the `hostMarkupPct` most of their templates use;
  a tie goes to the most recently updated template (Q14). Never overwrites a non-zero rate.

**Done when:** the migration applies cleanly and the backfill's dry run looks right. To apply it on a machine
with the database running:

```bash
pnpm exec prisma migrate deploy                                           # applies the new migration only
pnpm exec ts-node --files tools/backfill-eventfoxer-commission.ts --dry-run   # review the report
pnpm exec ts-node --files tools/backfill-eventfoxer-commission.ts             # then write
```

Before applying it anywhere with real data, take a backup:
`docker exec local_postgres pg_dump -U admin -d foxpassportrepublic -Fc > <somewhere outside the repo>.dump`.
Never use `prisma migrate dev`, `migrate reset` or `db push --accept-data-loss` on a database you care about.

Done: schema, migration, backfill and spec written (averie-gaspar, 2026-11-06).
Done: migration renamed from `20261106120000` to `20261109120000` so it sorts after two newer `staging`
migrations; applied to the test and dev databases; all five checks pass (134 test files, 1,759 tests); backfill
dry run on seeded data sets nothing; the write path is covered by a database integration spec. Committed and
pushed on `feat/event-payment-breakdown` (averie-gaspar, 2026-11-09).

### T2 — Config (`src/config.ts`, `.env.example`)
- [x] **T2.1** `PROCESSING_FEE_PERCENT` in `src/config.ts`: default `3`, percent units, read through
  `src/utils/percent-env.ts`, which refuses to start on a non-number or a value outside 0–100
  (spec: `tests/percent-env.spec.ts`). Q4 assumed: a config value, not admin-editable.
- [ ] **T2.2** Event pricing stops reading `PLATFORM_FEE_PERCENT` and `template.platformFeePct`. **Moved:** it can't
  be done on its own, because removing the fallback before T3's fee lookup and T4's pricing function exist would make
  event fees 0%. It's done by the tasks that replace each reader:

  | Reader (on `staging` + T1) | Path | Removed in |
  |---|---|---|
  | `event-template.service.ts` `calculateTotalsBreakdown` (`platformFeePct`, `<= 1` heuristic, env fallback) | Event pricing | T6.2 |
  | `pricing.service.ts` `calculatePrice`, no-rule fallback | Central Payment, shared by event checkout and direct bookings | T12.1 (event checkout stops calling it) |
  | `booking.service.ts` direct-venue `createBooking` | Direct venue booking | Not removed (Q12) |
  | `asset-booking.service.ts`, `service-booking.service.ts` | Direct bookings | Not removed (Q12) |
  | `booking-edit-request.service.ts` (asset, service, venue) | Direct booking edits | Not removed (Q12) |

  After T3, deployed databases need a default `PlatformFeeConfig` rule (5%, no category) or event fees become 0%.
  Seeds only run locally, so T3.3 needs a data migration as well as a seed row.
- [x] **T2.3** `.env.example`: `PROCESSING_FEE_PERCENT` documented, and the percent-not-fraction rule stated for both fee variables.

**Done when:** `PROCESSING_FEE_PERCENT` is loaded and validated (✅), and, through T6.2 and T12.1, no event
pricing path reads `PLATFORM_FEE_PERCENT` or `template.platformFeePct`.

Done: T2.1 and T2.3; all five checks pass (135 files, 1,763 tests); the real config loads `3` when unset and
refuses `abc` or `300` at startup. Not committed yet (averie-gaspar, 2026-11-09).

### T3 — Platform fee config (`src/modules/platform-fee-config/`, `prisma/seeder/`)
- [x] **T3.1** Joi: `percentage` is 0–100 in percent units. Already on `staging`; `event_item` rules must also have a
  percentage and no fixed amount (`eventItemRuleProblem`).
- [x] **T3.2** Event line rules use `transactionType = "event_item"`, `category` = item type (`venue`, `asset`,
  `service`) and `subcategory` = the listing's own category (`beach_resort`, `catering`, ...), checked against the
  Prisma enums for that type (`src/modules/pricing/event-item-fee.ts`). A listing category needs its item type,
  because `other` is in every enum. This supports both readings of Q1: the admin can set a fee per item type, per
  listing category, or both, and the most specific rule wins.
- [x] **T3.3** Default rule "Event line default" (5%, no category): migration
  `20261109130000_add_default_event_item_fee_rule` (insert only if no active default `event_item` rule exists; data
  only) and `prisma/seeder/platform-fee.seeder.ts` (same check).
- [x] **T3.4** `PricingSvc.resolveEventItemFeeRates(items)`: one query, rate per line, index-aligned. Only `event_item`
  rules in force **with a percentage** take part; catch-all rules (no transaction type) are ignored. It shares
  `pickPricingRule` with `resolvePricingRule` (behaviour unchanged). It throws `EVENT_ITEM_FEE_RULE_MISSING` instead of
  pricing a line at 0% when no rule covers it. The admin preview for `event_item` uses the same lookup
  (`resolveEventItemFeeRule`), so it shows what checkout charges.

**Done when:** a category rule beats the default, a missing category falls back to it, and `1` means 1%.

Done (averie-gaspar, 2026-11-09): spec `tests/payment/event-item-fee.spec.ts` (17 tests) covers all three. The
migration was applied to the test and dev databases (dev backed up first at
`C:\Users\USER\foxpassport-backup-2026-11-09-pre-t3.dump`; 150 users and 88 templates unchanged), and re-running its
insert adds nothing. All five checks pass (136 files, 1,780 tests). Not committed yet.

Code review fixes (2026-11-09): catch-all and fixed-amount rules can no longer win or block Event lines; the preview
matches checkout; the migration and seeder ignore an expired or future-dated default; the seeder uses
`EVENT_ITEM_TRANSACTION_TYPE`; `PLATFORM_FEE_PERCENT` is now checked at startup like `PROCESSING_FEE_PERCENT` (unset
still means 5; "5%" or 300 stops the API). The migration file changed after it was applied locally, so its recorded
checksum was updated in the two local databases only (no data touched).

Notes for later tasks:
- Nothing reads `event_item` rules yet, so no price changes until T6/T12 switch to them.
- The migration can't read `PLATFORM_FEE_PERCENT`. If a deployed server sets it to something other than 5, the admin
  should edit "Event line default" to match before T6/T12 ship.
- Catch-all rules (no transaction type) never set Event line fees; only `event_item` rules do.
- Deployed servers: check `PLATFORM_FEE_PERCENT` is a plain number from 0 to 100 (or unset) before deploying T2, or
  the API won't start.

### T4 — Pricing (`src/modules/pricing/pricing.service.ts`, `src/modules/pricing/event-breakdown.ts`)
- [x] **T4.1** `PricingSvc.calculateEventBreakdown(template, commissionPct, exclusions?, { processingFeePct? })` returns
  `{ lines[], itemsTotal, commissionTotal, platformFee, processingFee, total, estimatedTotal, currency }` (plan §2,
  §4.4). Each line has `kind`, `itemId`, `listingId`, `foxerId`, `category`, `quantity`, `unitPrice`, `price`, each
  rate and amount, `platformFeeRuleId` and `lineTotal`. Fee rates come from `resolveEventItemFeeRates` (T3); the
  processing fee from `PROCESSING_FEE_PERCENT`. The maths is in pure functions (`buildEventBreakdown`,
  `eventTemplateLines`) in `event-breakdown.ts`.
- [x] **T4.2** Every amount is rounded to 2 decimals per line, half-up, using `Prisma.Decimal`; totals are sums of
  the rounded lines.
- [x] **T4.3** The fee and the processing fee are charged on the Foxer price only, never on commission.

**Done when:** the plan's worked example comes out at exactly **17,750**. ✅

Done (averie-gaspar, 2026-11-09), on `feat/event-payment-t4-pricing` from `staging` `e32c6fa`: spec
`tests/payment/event-breakdown.spec.ts` (23 tests: worked example, fee base, per-line and half-up rounding, gear
quantity, 1% = 1%, bad inputs refused, exclusions, one fee query). All five checks pass (140 files, 1,847 tests).
Not committed yet. Nothing calls it yet, so no price changes.

Code review fixes (2026-11-09): a missing price, a missing listing category, a listing that wasn't loaded, or
exclusions on rows without ids now throw (`AppError`, 500, code `EVENT_BREAKDOWN_INVALID_INPUT`) instead of charging
0, the wrong fee, or for removed items; gear quantity 0 or unset reads as 1, as before; lines carry
`platformFeeRuleName`; the exclusions type and rule (`isExcludedRow`) are shared with
`EventTemplateSvc.calculateItemsTotal`, which now also refuses exclusions it can't apply.

Notes for T6/T12:
- The line price is the Foxer's **listing price** × quantity (D1). A template row's `agreedPrice` is ignored, ahead
  of T6.3 removing the override. A row whose listing is `null` (deleted) is left out.
- Callers must load each listing with `include` (price, `category`, owner), as
  `findPublicTemplateWithItemOwners` does; a `select` that leaves them out is refused.

### T5 — EventFoxer commission rate (`src/modules/profile/`)
- [ ] **T5.1** `GET /v1/profile/commission` and `PUT /v1/profile/commission` (`{ commissionPct }`, Joi 0–100), guarded by `requirePermission("template:manage")`.
- [ ] **T5.2** A change reaches only Events with no bookings; booked Events keep `events.commissionPct`. The response lists the Events that kept the old rate. ⛔ Q11.
- [ ] **T5.3** Write an audit-log entry (`recordChange`).
- [ ] **T5.4** `pnpm validate:rbac` passes with the new route.

**Done when:** an EventFoxer can read and set their rate, a citizen gets 403, and a booked Event's price doesn't move. ✅

Done (averie-gaspar, 2026-11-09), on `feat/event-payment-t5-commission-rate` from `staging` `27635d4`:
- T5.1: `GET`/`PUT /v1/profile/commission`, `requirePermission("template:manage")`; Joi 0–100, at most 2 decimals,
  a number (not a string).
- T5.2 (Q11 assumption, matching the owner's "changeable only before booking"): only `users.commissionPct` is
  written. Events store no rate until their first booking (T8.2), so unbooked Events take the new rate; booked
  Events keep `events.commissionPct`. The response's `eventsKeepingTheirRate` lists upcoming Events with a booking
  that isn't cancelled (`commissionPct: null` = booked before per-Event rates existed).
- T5.3: audit entry `commission.update` with previous/current, only when the rate changes.
- T5.4: `validate:rbac` passes.
- Specs: `tests/profile-commission.http.spec.ts` (14) and `tests/profile-commission.integration.test.ts` (4, test
  database). All five checks pass (142 files, 1,873 tests). Not committed yet.

### T6 — Event template (`src/modules/event-template/`)
- [ ] **T6.1** Remove `hostMarkupPct` from create and update (Joi, service, history fields).
- [ ] **T6.2** Replace every `calculateTotalsBreakdown(...)` call with `calculateEventBreakdown`, then delete the old
  function and its fraction heuristic (`event-template.service.ts`, the `platformFeePct <= 1` branch).
- [ ] **T6.3** `attachAsset`, `attachService`, `attachVenue`: price = the listing price. Remove the `agreedPrice` override.
- [ ] **T6.4** Template responses return the line breakdown (keep the `estimatedTotal` alias).

**Done when:** no code reads `hostMarkupPct` or `platformFeePct`. ✅

**Switch-over (T6–T9 + T12.1/T12.2), done 2026-11-09 (averie-gaspar)**, on `feat/event-payment-switchover` from
`staging` `27635d4`, uncommitted. Shipped together by the owner's decision, so the price a client sees always equals the
price they're charged. T5 is separate (stashed on `feat/event-payment-t5-commission-rate`).
- **T6:** every template response is priced with `PricingSvc` (`EventTemplateSvc.withBreakdown(s)`, one fee-rule query
  per list) and returns the old field names (`hostMarkupAmount` = commission total) plus `processingFeeAmount`,
  `price` and `breakdown` (every line). `calculateTotalsBreakdown`, `calculateItemsTotal` and the `<= 1` fraction
  heuristic are deleted. `hostMarkupPct` and attach `agreedPrice` are still accepted, so older clients get no 400, but
  they're dropped (Joi `.strip()`). Attach stores the Foxer's own price. The browse card is now priced from every item:
  before, it used the first venue only, so cards showed a lower price than the real one.
- **Venue affiliation price (owner decision 2026-11-09):** an approved affiliation's `agreedPrice` (`template:attach`)
  is the Mayor's own price for that EventFoxer, so it replaces the venue's listing price. Pricing looks it up
  (`fetchAffiliationVenuePrices`, one query).
- **T7/T8:** `bookFromTemplate` prices with the breakdown, stores `commissionPct` and `processingFeeAmount` on the
  Event, and writes each included line's snapshot (`agreedPrice` = line price) on its escrow row. This also fixes two
  payout bugs: gear rows paid `agreedPrice` once rather than × quantity, and unpriced rows were paid 0. Event bookings
  copy `hostMarkup`/`platformFee`/`processingFee` from the Event. Items added to a pending booking (ad hoc) are
  snapshotted with the Event's rate. `createTransactionsFromTemplate` snapshots each line with `events.commissionPct`.
- **T9:** `spawnRequestFromTemplate` ignores the client's `totalAmount`, so a request with no Foxers costs 0 (Q6), and
  stores the rate. `createDirectEvent` stores `totalAmount: 0` (T9.2: a booking charged the client's own figure).
- **T12.1/T12.2:** an Event with `commissionPct` is charged from its lines' snapshots (a line without one is priced
  with the Event's rate). The invoice has `grossAmount` = total, `platformFeeAmount` = fee, and the commission,
  processing fee and lines in `platformFeeSnapshot` (`kind: "event_breakdown"`). Vouchers are refused
  (`VOUCHERS_NOT_OFFERED_ON_EVENTS`, Q7). Events priced before the switch (`commissionPct` null) keep the old checkout
  unchanged.
- **Tests:** `tests/event-payment-switchover.integration.test.ts` (6, test database: worked example 17,750 end to end,
  snapshots, rate change doesn't move a priced Event, checkout, vouchers); `tests/pricing.spec.ts` rewritten (10);
  reservation, history, affiliation and T4 specs updated. All five checks pass (141 files, 1,848 tests).
- **Still open:** T13 refunds (a cancellation refunds `invoiceItem.amount`, the Foxer price only, not the commission or
  fees: D10 not met yet); T10.2/T10.3; T11; T8.3 (Q9).

### T7 — Event transactions (`src/modules/event-transaction/`)
- [ ] **T7.1** `createTransactionsFromTemplate` writes each line's category, rates and amounts (the T1.3 columns).

### T8 — Booking (`src/modules/booking/booking.service.ts`)
- [ ] **T8.1** `bookFromTemplate` uses the breakdown and stores `hostMarkup` (= commission total), `platformFee` and `processingFee`.
- [ ] **T8.2** On an Event's first booking, copy the EventFoxer's rate into `events.commissionPct` inside the same
  transaction, so two simultaneous first bookings can't store different rates.
- [ ] **T8.3** Ticketed pricing. ⛔ Q9.

### T9 — Event request (`src/modules/event-request/`)
- [ ] **T9.1** `spawnRequestFromTemplate` uses the breakdown, and stops using the client's `totalAmount`.
- [ ] **T9.2** Check that `createDirectEvent` never charges a price the client chose.

### T10 — Match (`src/modules/match/`)
- [x] **T10.1** `createMatchRequest` uses the breakdown, and stops accepting `totalAmount` from the client.
- [x] **T10.2** A Custom Vibe Match with no Foxers isn't charged until Foxers are added. ⛔ Q6.
- [x] **T10.3** Create the Stripe payment only when the server-computed total is above 0.

### T11 — Bidding (`src/modules/bidding/`)
- [ ] **T11.1** An accepted bid uses the Foxer's listing price. ⛔ Q5.

### T12 — Central Payment checkout (`src/modules/payment/event-checkout.service.ts`, `invoice.service.ts`, `src/modules/checkout/`)
- [x] **T12.1** `createEventCheckout` and `getPaymentSummary` use the breakdown. The invoice carries commission, fee and processing fee separately.
- [x] **T12.2** Block vouchers on event checkout. ⛔ Q7.
- [x] **T12.3** Stripe is charged the breakdown `total` (`toStripeCents`).

### T13 — Payouts (`src/modules/payout/payout.service.ts`, `src/modules/payment/payout.service.ts`)
- [x] **T13.1** `createPayoutsForEventBooking`: each Foxer gets their stored price and the EventFoxer the commission
  total, only when the booking is `completed` (already the case on `staging`).
- [x] **T13.2** No payout is ever created for the fee or the processing fee.
- [x] **T13.3** `allocatePayouts`: leave sponsorships as they are (Q8), and add a comment pointing to T13.1.

### T14 — Refunds (`src/modules/refund/`, `event-checkout.service.ts` `cancelEvent`, booking cancel paths)
- [x] **T14.1** Cancelling or refunding before payout returns the full client total: prices, commission, fee and processing fee.
- [x] **T14.2** Record that Stripe keeps its own fee on a refund, which FoxPassport absorbs (Q3).

**T10, T12.3, T13, T14 done (averie-gaspar, 2026-11-10)**, on `feat/event-payment-t10-t14` from `staging` `5a93126`
(after #282), uncommitted:
- **Refund rule (owner decision 2026-11-10):** each cancelled line refunds its Foxer's policy % of the **whole line**
  (Foxer price + commission + fee + processing fee), so a 100% policy returns everything the client paid for it.
  `cancelEvent` reads each line's total from the invoice's `platformFeeSnapshot` (older invoices refund the item
  amount as before) and claws back only the Foxer's share of their payout. The booking cancel path already refunded
  `payment.amount × policy %`, which includes the fees. An admin itemized refund can now cover a line's whole total.
  Stripe keeps its fee on a refund; FoxPassport absorbs it (comment in `cancelEvent`).
- **Payouts:** already paid at `completed`, with Foxers paid `agreedPrice` (= the stored line price). The EventFoxer
  is now paid the sum of the included lines' stored commission (it used to be the Event's markup), so an item added
  after booking pays its commission too. Checkout stores the snapshot of any line it prices on the spot. The fee and
  processing fee are never paid out.
- **T12.3:** Stripe is charged `invoice.grossAmount` (= the breakdown total) through `toStripeCents`.
- **T10:** already met by T9 (the server prices a Match; the controller charges only a total above 0). The client's
  `totalAmount` is now stripped in the controller.
- **Tests:** `tests/event-payment-refunds-payouts.integration.test.ts` (5, test database) and
  `tests/match-pricing.http.spec.ts` (3). All five checks pass (148 files, 1,910 tests).

### T15 — Tests (`tests/`)
- [x] Backfill rule and write path (`backfill-eventfoxer-commission.spec.ts`, `.integration.test.ts`), part of T1.
- [x] Breakdown math: the worked example, per-line rounding, the default fee rule (`payment/event-breakdown.spec.ts`, T4).
- [x] Fee by category: a category rule beats the default (`payment/event-item-fee.spec.ts`, T3).
- [x] Commission rate: booked Events keep their stored rate (`profile-commission.integration.test.ts`, T5); a rate
  change between creating an Event and pricing its lines leaves every line at the Event's stored rate, and the next
  Event gets the new one (`event-payment-lifecycle.integration.test.ts`).
- [x] Payouts = stored prices + commission total; no payout for fees (`event-payment-lifecycle.integration.test.ts`).
- [x] Full refund before payout (`event-payment-lifecycle.integration.test.ts`).
- [x] RBAC on the commission route (`profile-commission.http.spec.ts`: 401 without a session, 403 for a citizen).
- [x] Specs updated for `calculateTotalsBreakdown`/`hostMarkupPct` (T4–T6); what's left reads the old column on
  purpose (the backfill) or strips it (the template controller). Every suite passes.
- [x] Test cleanups never pass an `undefined` id to `deleteMany` (Prisma drops the filter and deletes the whole table).
  A failed setup did this once to the test database (2026-11-11); its default fee rule was restored from the migration.

### T16 — Documentation
- [x] `docs/PAYMENTS.md` §1–2 and §5 in the API repo: the new formula, payout timing as it is on `staging`, refunds.
- [x] New ADR `docs/adr/0009-event-commission-and-category-fees.md`, replacing ADR 0001 (marked superseded).
- [x] `CONTEXT.md`: update **Host Markup** and **Platform Fee**.
- [ ] Mark the library plan `implemented` (once T8.3 and T11 are done or moved to follow-up issues).
- [x] Flowchart summary for the team: [event-payment-flow.pdf](event-payment-flow.pdf) (pricing, checkout, payouts,
  refunds, and the API calls).

### T17 — Verification and PR
- [x] The five checks, each reported as passed, failed, pre-existing or blocked. All passed (149 files, 1,914 tests,
  5 skipped) after the `/code-review` fixes (2026-11-11).
- [x] `/code-review` (8 findings, all fixed), then commit, push, and PR to `staging`: PR #318, merged 2026-11-11.
  It says `Part of #264`, not `Closes #264`, because T8.3 and T11 are still blocked.
