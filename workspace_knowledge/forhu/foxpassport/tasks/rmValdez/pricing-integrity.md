---
title: Pricing integrity, API-authoritative quotes and owner decisions B1 to B9
status: active
updated: 2026-12-21
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Pricing integrity, API-authoritative quotes and owner decisions B1 to B9

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Quotes for every booking type in the API, checked again when booking (`409 PRICE_CHANGED`); Web shows only those quotes; Web gear and service booking restored; gear editing keeps its rate. api#852, app#616. Codex's retest of QA-001, QA-002 and gear passed (rmValdez via Claude, 2026-12-21)
  - Mobile packages on the API quote, `quotedTotal` for all four types: mobile#742 (rmValdez via Claude, 2026-12-21)
  - Owner decided B1 to B9; recorded in [architecture 6a](../../deliverables/rmValdez/2026-12-21-price-quotes/architecture.md#6a-owner-decisions-2026-12-21); issues filed: api#856 to api#860, app#620, app#621; B5 rule posted on api#851 (rmValdez via Claude, 2026-12-21)
  - B9 required items enforced by the API: api#861, `d3b83520`, tests 4,858 (rmValdez via Claude, 2026-12-21)
  - B4 "Other" removed from the Studio: app#622, `99132ffe`, tests 2,264 (rmValdez via Claude, 2026-12-21)
  - B6 hourly gear times and B3 interim one-session rule on Web: app#623, `3fb78292`, tests 2,288, build passed (rmValdez via Claude, 2026-12-21)
- **Next steps:**
  1. B5, [api#851](https://github.com/FORHU/fox-passport-republic-api/issues/851): claim it; branch from `feat/price-quotes` (api#852); add columns for the accepted unit price, rate, quantity and fee on venue, gear and service bookings (migration only adds columns; existing rows read from stored totals); price a change from the stored values; quote only the added time or units at today's price, shown and accepted first. Reductions, replacements, rescheduling, discounts, refunds and payment differences keep today's behaviour and are listed for an owner rule.
  2. Web for B5 (show the added part's quote before accepting a change).
  3. Mobile parity for B6 and B3 interim (hourly gear times, one service session), then api#857 (B3 sessions), api#858 (B1), api#859 (B7), api#860 (B8: confirm today's behaviour in code first).
  4. Follow-ups asked by the owner: full quote fingerprint check (design only); investor percentage changes reviewed separately.
  5. Fix anything from Ian's review, CI or Codex's QA on the PRs below.
- **Working branches** (every worktree committed and pushed on 2026-12-21):
  - library: `docs/rmValdez-foxpassport-workspace` (no PR; mid-task)
  - api: `feat/price-quotes` (`_wt-cl-850-price-quotes`, PR #852); `feat/required-package-items` (`_wt-cl-856-required-items`, PR #861, built on #852)
  - app: `fix/price-before-booking` (`_wt-cl-615-price-quotes`, PR #616); `fix/no-other-billing-unit` (`_wt-cl-620-billing-units`, PR #622); `fix/booking-sessions` (`_wt-cl-621-booking-sessions`, PR #623, built on #616)
  - mobile: `feat/package-price-quote` (`_wt-cl-mob-741-price-quote`, PR #742)
  - On another PC: `git -C active_workspace/<repo> fetch origin`, then `git -C active_workspace/<repo> worktree add ../<dir> <branch>` (git creates the local branch from `origin/<branch>`). API tests need `.env.test.local` (gitignored; shared test database, one suite at a time). Web tests need `API_REPO_DIR` pointing at an API checkout for the permissions parity test.
- **PR mode:** auto (project default). PRs stay open; nothing merges, deploys or releases without the owner.
- **Issues:** api#850, api#851 (To-Do), api#856 (In progress), api#857 to api#860 (To-Do); app#615, app#620, app#621 (In progress); mobile#741 (In progress)
- **Task locks (claude):** api#850, api#856, app#615, app#620, app#621, mobile#741. Locks are local to this PC's `active_workspace/.locks/`; on another PC claim again before editing.
- **Blockers and open questions:** B5 sub-rules (reductions, replacements, rescheduling, discounts, refunds, payment differences) wait for the owner. Stripe sandbox key for payment and refund tests. Merge order: api#852 before api#861, app#616 and app#623; app#616 needs api#852 released first. api#854 and api#852 conflict slightly.
- **Last verified:** 2026-12-21

## Objective

The API is the only source of prices across Web, Mobile, booking, quotation, payment, invoice, cancellation, refund, payout and revenue sharing. Apps never compute a payable amount. Build the owner's decisions B1 to B9.

## Affected repositories

- `fox-passport-republic-api`: quotes, enforcement, stored accepted prices
- `fox-passport-republic-app`: booking pages and Studio show and send only what the API decides
- `fox-passport-republic-mobile`: parity

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-21-price-quotes/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-21-price-quotes/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-21-price-quotes/diagrams.md)

## Requirements

- **In scope:** owner decisions B1 to B9 as recorded in architecture section 6a; P0 then P1 order; Web first.
- **Out of scope:** new business rules not approved; reprice of historical bookings; Web cancelling of gear and services (owner hasn't decided).
