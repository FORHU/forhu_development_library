---
title: Event payment breakdown — implementation tasks
status: active
created: 2026-11-06
created_by: averie-gaspar
updated: 2026-11-06
updated_by: []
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
| T1 | Schema, migration, backfill | ✅ code done, not applied to a database yet | — |
| T2 | Config | not started | Q4 (T2.1), Q12 (T2.2) |
| T3 | platform-fee-config | not started | Q1 (T3.2) |
| T4 | pricing | not started | — |
| T5 | profile (commission rate) | not started | Q11 (T5.2) |
| T6 | event-template | not started | — |
| T7 | event-transaction | not started | — |
| T8 | booking | not started | Q9 (T8.3) |
| T9 | event-request | not started | — |
| T10 | match | not started | Q6 (T10.2) |
| T11 | bidding | not started | Q5 |
| T12 | Central Payment checkout | not started | Q7 (T12.2) |
| T13 | payouts | not started | — |
| T14 | refunds | not started | — |
| T15 | tests | not started (T1's spec is done) | — |
| T16 | docs | not started | — |
| T17 | verification and PR | not started | all of the above |

## Tasks

### T1 — Schema, migration and backfill ✅
Files: `prisma/schema/identity.prisma`, `event.prisma`, `booking.prisma`,
`prisma/migrations/20261106120000_add_event_payment_breakdown/`, `tools/backfill-eventfoxer-commission.ts`,
`tests/backfill-eventfoxer-commission.spec.ts`.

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

Done: schema, migration, backfill and spec written; `validate`, `validate:rbac`, `lint` and `build` pass, and
the new spec passes. Not applied to any database yet (no Postgres running locally) (averie-gaspar, 2026-11-06).

### T2 — Config (`src/config.ts`, `.env.example`)
- [ ] **T2.1** Add `PROCESSING_FEE_PERCENT` (default `3`, percent units). ⛔ Q4: whether admins edit it instead.
- [ ] **T2.2** Event pricing stops reading `PLATFORM_FEE_PERCENT`. Find every caller first; direct bookings may still need it. ⛔ Q12.
- [ ] **T2.3** Document the new variable in `.env.example`.

**Done when:** no event pricing path reads `PLATFORM_FEE_PERCENT` or `template.platformFeePct`.

### T3 — Platform fee config (`src/modules/platform-fee-config/`, `prisma/seeder/`)
- [ ] **T3.1** Joi: `percentage` is 0–100 in percent units.
- [ ] **T3.2** Event line rules use `transactionType = "event_item"` plus `category`. ⛔ Q1: the item type or the listing's category slug.
- [ ] **T3.3** Seed a default rule (5%, no category) so every category resolves.
- [ ] **T3.4** A resolver that returns the rate for every category on an Event in one query.

**Done when:** a category rule beats the default, a missing category falls back to it, and `1` means 1%.

### T4 — Pricing (`src/modules/pricing/pricing.service.ts`, `src/utils/pricing.ts`)
- [ ] **T4.1** `PricingSvc.calculateEventBreakdown(template, commissionPct, exclusions)` returns
  `{ lines[], itemsTotal, commissionTotal, platformFee, processingFee, total, currency }` (plan §2, §4.4).
- [ ] **T4.2** Round every amount per line; the totals are sums of the rounded lines.
- [ ] **T4.3** The fee and the processing fee are charged on the Foxer price only, never on commission.

**Done when:** the plan's worked example comes out at exactly **17,750**.

### T5 — EventFoxer commission rate (`src/modules/profile/`)
- [ ] **T5.1** `GET /v1/profile/commission` and `PUT /v1/profile/commission` (`{ commissionPct }`, Joi 0–100), guarded by `requirePermission("template:manage")`.
- [ ] **T5.2** A change reaches only Events with no bookings; booked Events keep `events.commissionPct`. The response lists the Events that kept the old rate. ⛔ Q11.
- [ ] **T5.3** Write an audit-log entry (`recordChange`).
- [ ] **T5.4** `pnpm validate:rbac` passes with the new route.

**Done when:** an EventFoxer can read and set their rate, a citizen gets 403, and a booked Event's price doesn't move.

### T6 — Event template (`src/modules/event-template/`)
- [ ] **T6.1** Remove `hostMarkupPct` from create and update (Joi, service, history fields).
- [ ] **T6.2** Replace every `calculateTotalsBreakdown(...)` call with `calculateEventBreakdown`, then delete the old
  function and its fraction heuristic (`event-template.service.ts`, the `platformFeePct <= 1` branch).
- [ ] **T6.3** `attachAsset`, `attachService`, `attachVenue`: price = the listing price. Remove the `agreedPrice` override.
- [ ] **T6.4** Template responses return the line breakdown (keep the `estimatedTotal` alias).

**Done when:** no code reads `hostMarkupPct` or `platformFeePct`.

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
- [ ] **T10.1** `createMatchRequest` uses the breakdown, and stops accepting `totalAmount` from the client.
- [ ] **T10.2** A Custom Vibe Match with no Foxers isn't charged until Foxers are added. ⛔ Q6.
- [ ] **T10.3** Create the Stripe payment only when the server-computed total is above 0.

### T11 — Bidding (`src/modules/bidding/`)
- [ ] **T11.1** An accepted bid uses the Foxer's listing price. ⛔ Q5.

### T12 — Central Payment checkout (`src/modules/payment/event-checkout.service.ts`, `invoice.service.ts`, `src/modules/checkout/`)
- [ ] **T12.1** `createEventCheckout` and `getPaymentSummary` use the breakdown. The invoice carries commission, fee and processing fee separately.
- [ ] **T12.2** Block vouchers on event checkout. ⛔ Q7.
- [ ] **T12.3** Stripe is charged the breakdown `total` (`toStripeCents`).

### T13 — Payouts (`src/modules/payout/payout.service.ts`, `src/modules/payment/payout.service.ts`)
- [ ] **T13.1** `createPayoutsForEventBooking`: each Foxer gets their stored price and the EventFoxer the commission
  total, only when the booking is `completed` (already the case on `staging`).
- [ ] **T13.2** No payout is ever created for the fee or the processing fee.
- [ ] **T13.3** `allocatePayouts`: leave sponsorships as they are (Q8), and add a comment pointing to T13.1.

### T14 — Refunds (`src/modules/refund/`, `event-checkout.service.ts` `cancelEvent`, booking cancel paths)
- [ ] **T14.1** Cancelling or refunding before payout returns the full client total: prices, commission, fee and processing fee.
- [ ] **T14.2** Record that Stripe keeps its own fee on a refund, which FoxPassport absorbs (Q3).

### T15 — Tests (`tests/`)
- [x] Backfill rule (`backfill-eventfoxer-commission.spec.ts`), part of T1.
- [ ] Breakdown math: the worked example, per-line rounding, the default fee rule.
- [ ] Fee by category: a category rule beats the default.
- [ ] Commission rate: unbooked Events only; booked Events keep their stored rate; simultaneous first bookings.
- [ ] Payouts = stored prices + commission total; no payout for fees.
- [ ] Full refund before payout.
- [ ] RBAC on the commission route.
- [ ] Update specs that use `calculateTotalsBreakdown` or `hostMarkupPct`, and check every `vi.mock` path still resolves (GOTCHAS §3).

### T16 — Documentation
- [ ] `docs/PAYMENTS.md` §1–2 in the API repo: the new formula, and payout timing as it is on `staging`.
- [ ] New ADR `docs/adr/0009-event-commission-and-category-fees.md`, replacing ADR 0001.
- [ ] `CONTEXT.md`: update **Host Markup** and **Platform Fee**.
- [ ] Mark the library plan `implemented`.

### T17 — Verification and PR
- [ ] The five checks, each reported as passed, failed, pre-existing or blocked. `pnpm test` needs Postgres and
  Redis running and a `*_test` database in `.env.test.local`.
- [ ] `/code-reviewer`, then commit, push, and open the PR to `staging` with `Closes #264`. Don't merge it.
