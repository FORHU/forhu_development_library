---
title: Pricing integrity, API-authoritative quotes and owner decisions B1 to B9
status: active
updated: 2026-12-21
created_by: rmValdez
updated_by: [rmValdez]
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
  - B5 approved and built, in review. First version: api#867 `643ed5a3`, app#625 `6eacda1b`, mobile#749 `672fbcf4` (rmValdez via Claude, 2026-12-21)
  - Owner approved the six B5 rules with conditions; all built and pushed: api#867 `3120ccfd` (tests 4,950), api#854 `71e04ff8` (now built on api#867, preview corrected), app#625 `1b6b8433` (tests 2,281), mobile#749 `75cb169` (venue owners answer a change). Package payment gap filed as api#873. Read-only audit in api#874. Rules: [architecture section 7](../../deliverables/rmValdez/2026-12-21-price-quotes/architecture.md) (rmValdez via Claude, 2026-12-21)
  - Supplier who leaves while a booking is made: api#875 (high priority), fixed in api#876 `3d511851`, separate from B5. Two tests force each order; the test CI failed on is unchanged (rmValdez via Claude, 2026-12-21)
  - Audit run on `foxpassport_dev` with the owner's approval, in a read-only session: 53 bookings, no change was ever made by the old rules, no findings. The tool (api#874 `b35e8be8`) now also checks fees and refuses a database that isn't named (rmValdez via Claude, 2026-12-21)
  - B5 checked in the browser (local API, simulated Stripe): Citizen, Venue Foxer and Provider Foxer; gear, service and venue; approval, decline, addition, reduction, reschedule, expiry, late payment, cancellation. Amounts right. Fixed what it found: app#625 `266149fa`, api#854 `b1d467fd`, mobile#749 (rmValdez via Claude, 2026-12-21)
  - B5 checked on the emulator, same roles and simulated Stripe: amounts match Web. Fixed: the last day of a booking ending at midnight, the refund total of a gear booking paid in two parts, the pay-by time, the wording of an ended change. mobile#749 `ea17c9b`; the refund total and ended wording were fixed after the run and are covered by tests only (rmValdez via Claude, 2026-12-21)
  - Mobile parity for B6 and B3 interim started, **not committed**: hourly gear asks for pickup and return times; an hourly service is one day, with a start time and hours. Code and tests are written in `_wt-cl-mob-booking-sessions` (6 files). Booking tests: 81 pass, 3 new ones fail because their setup doesn't override `sharedPreferencesProvider`, so the page's behaviour is not yet tested. Analyzer: nothing in the changed files (rmValdez via Claude, 2026-12-21)
- **Next steps:**
  1. **Start here:** finish Mobile parity for B6 and B3 interim in `_wt-cl-mob-booking-sessions`. In `open()` of `test/features/booking/item_booking_test.dart`, override `sharedPreferencesProvider` as other widget tests do; get the 3 tests passing; run the full suite and analyzer; review; commit, push and open the PR (built on mobile#742).
  2. Release gates for B5, both need the owner: a physical phone (mobile#749), and a Stripe sandbox payment and refund with a working key.
  3. api#873 (package payment gap), after api#867.
  4. api#857 (B3 sessions), api#858 (B1), api#859 (B7), api#860 (B8: confirm today's behaviour in code first).
  5. Follow-ups asked by the owner: full quote fingerprint check (design only); investor percentage changes reviewed separately.
  6. Fix anything from Ian's review, CI or Codex's QA on the PRs below.
- **Working branches** (on 2026-12-21 all are committed and pushed except mobile `fix/booking-sessions`, which exists only on this PC):
  - library: `docs/rmValdez-foxpassport-workspace` (no PR; mid-task)
  - B5: api `feat/item-cancel-preview` (`_wt-cl-854-cancel-preview`, PR #854, built on #867) and `chore/booking-change-audit` (`_wt-cl-booking-change-audit`, PR #874, no dependency); api `fix/booking-change-accepted-price` (`_wt-cl-851-booking-change`, PR #867, built on #852); app `fix/booking-change-price` (`_wt-cl-app-624-change-price`, PR #625, built on #619); mobile `fix/booking-change-price` (`_wt-cl-mob-746-change-price`, PR #749)
  - api: `fix/supplier-leaves-during-booking` (`_wt-cl-supplier-race`, PR #876, no dependency); `feat/price-quotes` (`_wt-cl-850-price-quotes`, PR #852); `feat/required-package-items` (`_wt-cl-856-required-items`, PR #861, built on #852)
  - app: `fix/price-before-booking` (`_wt-cl-615-price-quotes`, PR #616); `fix/no-other-billing-unit` (`_wt-cl-620-billing-units`, PR #622); `fix/booking-sessions` (`_wt-cl-621-booking-sessions`, PR #623, built on #616)
  - mobile: `feat/package-price-quote` (`_wt-cl-mob-741-price-quote`, PR #742); `fix/booking-sessions` (`_wt-cl-mob-booking-sessions`, 6 uncommitted files, no commits of its own yet, not pushed, no PR; starts from #742)
  - On another PC: `git -C active_workspace/<repo> fetch origin`, then `git -C active_workspace/<repo> worktree add ../<dir> <branch>` (git creates the local branch from `origin/<branch>`). API tests need `.env.test.local` (gitignored; shared test database, one suite at a time). Web tests need `API_REPO_DIR` pointing at an API checkout for the permissions parity test.
- **PR mode:** auto (project default). PRs stay open; nothing merges, deploys or releases without the owner.
- **Issues:** api#850, api#851 and api#856 (In progress), api#857 to api#860 (To-Do); app#615, app#620, app#621 (In progress); app#624, mobile#741, mobile#746 (In progress); api#873 (To-Do)
- **Task locks (claude):** api#850, api#856, app#615, app#620, app#621, mobile#741, api#851, app#624, mobile#746, api#839, api#851-audit. Locks are local to this PC's `active_workspace/.locks/`; on another PC claim again before editing.
- **Found in the B5 checks, not fixed, no issue yet (owner decides):** a Supplier isn't told when a citizen cancels gear or a service (already so on `staging`); Mobile has no form to ask for a gear or service change, Web has; the gear and service cancel dialogs don't show the refund first (api#854 can supply it).
- **Blockers and open questions:** Stripe sandbox key for payment and refund tests. Merge order: api#852 before api#861, api#867, app#616 and app#623; app#619 before app#625; api#867 before api#854; api#867 released before app#625; app#616 needs api#852 released first.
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
