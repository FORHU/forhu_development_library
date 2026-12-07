---
title: Suppliers decline a booked event, Event Foxers edit it (epic api#371)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Suppliers decline a booked event, Event Foxers edit it

Saved at the project level: API (api#372, co-assigned with As3l), mobile (mobile#439), web (app#318, not mine). Parent epic: [api#371](https://github.com/FORHU/fox-passport-republic-api/issues/371), written by yzaBellaSP.

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in progress. The decline half and all four editing slices are merged into `staging` (found 2026-11-20). Both issue cards moved to `To QA`. Nothing has been tried on a phone yet.
- **Decisions:**
  - ADR 0010 and ADR 0011 are accepted (2026-11-18).
  - Accepting is refused if the price moved since the proposal (code review, 2026-11-19).
  - Added 2026-11-19 (the developer chose):
    - The replacement deadline is 48 hours from when a line needs attention, but never later than 24 hours before the event.
    - After that deadline, the citizen may cancel for a 100% refund.
    - Auto-booking only matched Suppliers sits behind `AUTO_BOOK_MATCHED_ONLY`, off by default.
    - Paid bookings settle the difference: the citizen pays the extra, or the difference is refunded.
  - Added 2026-11-20 (the developer chose): a partner replacement needs no confirm. Partner = an approved venue affiliation (`template:attach`) or a template match the Supplier accepted (`matchRequestStatus` accepted/secured). Its line is created `approved` with no deadline; others still get 24 h. Checked against web first: web's "Match me" is a citizen booking an Event Foxer, not provider partnering.
- **Design decisions (2026-11-19, canvas only, not built):**
  - Every decline needs a reason.
  - Suppliers accept or decline package invites, and a package is published only when every required Supplier has agreed. This removes the "stuck until the venue accepts" wait.
  - Providers can block days.
  - Providers become one role, with a category-specific application form and admin approval per category.
  - Designs: https://claude.ai/artifact/Kv5W9iFc9YkhS6dvHr3TGi (private). It has one page per role, web screens, the wording of every notification, and an "Overall flow" diagram.
  - Category list: see the memory `project-provider-categories`. It still needs team agreement.
- **Merged into `staging`:** api#397, #399, #401, #402, #403, #386, #400, #406, #408, #410, #411; mobile#466–#469, #472–#475.
- **Former stacked PRs** (all merged into `staging` by 2026-11-20):
  1. Slice 1, replace a Supplier on an unpaid booking: [api#406](https://github.com/FORHU/fox-passport-republic-api/pull/406) → `staging`, CI passed. [mobile#472](https://github.com/FORHU/fox-passport-republic-mobile/pull/472) → `staging`, CI passed.
  2. Slice 2, the 48 h deadline and full-refund cancel: [api#408](https://github.com/FORHU/fox-passport-republic-api/pull/408), CI passed. [mobile#473](https://github.com/FORHU/fox-passport-republic-mobile/pull/473), no CI on a stacked base.
  3. Auto-book only matched Suppliers: [api#410](https://github.com/FORHU/fox-passport-republic-api/pull/410), CI passed. [mobile#474](https://github.com/FORHU/fox-passport-republic-mobile/pull/474), no CI on a stacked base.
  4. Slice 3, paid bookings settle the difference: [api#411](https://github.com/FORHU/fox-passport-republic-api/pull/411), CI passed. [mobile#475](https://github.com/FORHU/fox-passport-republic-mobile/pull/475), no CI on a stacked base.
  - Each was verified locally with the full suites and `flutter test`. Slice 3 was checked end to end in Stripe test mode against the dev DB.
- **Next steps:**
  0. Very next: ask whether to commit the check-in card into mobile#481, and whether to make the web payment fix on mobile#479.
  1. ~~Get the stacked PRs merged~~ done 2026-11-20.
  1b. PRs opened 2026-11-20 to `staging` (code-reviewed first; the developer asked for no board cards or new issues):
     - api#425 partner replacement (part of #372). api#426 per-day pricing + 60-day cap, **draft**: merge only after web shows per-day package prices and the team agrees.
     - mobile#479 booking (date ranges, typed guests, card-only pay; charge matches once api#426 merges). mobile#480 Passport/Home declutter. mobile#481 Foxer dashboard polish (floating add, no Calendar button, dropdown overflow).
     - Details of each branch, as committed:
     - API `feat/partner-replacement-no-confirm` `7c6c390`: a partner replacement (approved venue affiliation, or accepted template match) is booked without asking to confirm. Part of #372. 115 related specs pass.
     - API `feat/package-per-day-pricing` `67b804e` (worktree `active_workspace/api-package-days`): packages charged per day; bookings capped at 60 days (400 `BOOKING_TOO_LONG`). 303 booking/pricing specs pass. Needs team agreement (yzaBellaSP / As3l), and web's package booking page still shows one day's price: update it before this merges.
     - Mobile `fix/remove-wallet-pay-buttons` `b6c2927`: date ranges with a covered band and 60-day cap, typed guest count, card-only pay (Apple/Google Pay removed), per-day package preview, range on tickets. No issue yet. Full suite passed (1843).
     - Mobile `fix/citizen-passport-declutter` `0c66867`, `2e4339f` (off `staging`): Passport rewards as a 2x2 grid, duplicate Earn row removed; Home's duplicate "Plan your first event" card removed; role switcher removed from Home (Passport only). No issue yet. The mobile branches merge cleanly.
     - Mobile `fix/foxer-visual-polish` `416c1ec` (off `staging`): dashboards lose the Calendar button (it's a tab), get a floating add button like Venues; dropdown overflow fixed in open slots and promotion sheet.
     - **Uncommitted on `fix/foxer-visual-polish`:** a "Check in guests" card on the Venue and Event dashboards on event day (`check_in_today.dart` + test, 3 strings). 532 spaces/routes tests pass, analyze clean. Commit it into mobile#481 when the developer says so.
     - **Bug found 2026-11-20, not fixed:** in Chrome, paying fails with "We couldn't complete the booking". `.env.dev` has a `pk_test_` key, so `paymentGatewayProvider` picks `StripePaymentGateway`, but the payment sheet doesn't exist on web. Proposed fix (awaiting OK): use the stub gateway on web with a clear "pay in the mobile app" message, on mobile#479. Card payments are tested on an Android emulator/phone (test key already set).
     - Open: replacements on multi-day events are still priced for one day (fix on the partner branch once per-day pricing is agreed).
  2. Try the whole flow on a phone against a local API.
  3. Share the designs with As3l and yzaBellaSP, and agree on the category list and the package-invite flow before building them.
  4. Later: date changes, and checking the host's own calendar at booking time.
  5. Review follow-ups (not blocking):
     - The candidate list runs up to 20 locked availability checks.
     - Tickets makes one proposals request per unpaid package ticket.
     - The new Supplier's notification has no link.
     - The citizen isn't told when a proposal is withdrawn.
- **Working branches:**
  - Library: `docs/eyyannnn-foxpassport-workspace`; checkpoint PR [library#166](https://github.com/FORHU/forhu_development_library/pull/166) merged into `staging` 2026-11-19.
  - API: the clone is on `feat/partner-replacement-no-confirm`, clean (committed). The local API runs on port 6002 from this clone. Worktree `active_workspace/api-package-days` holds `feat/package-per-day-pricing`.
  - Mobile: the clone is on `fix/foxer-visual-polish` with the uncommitted check-in card. `fix/remove-wallet-pay-buttons` and `fix/citizen-passport-declutter` are committed and pushed. The web app runs in Chrome from this clone (hot reload via DTD), so it shows staging's payment screen (wallet buttons still there until #479 merges).
  - CI on api#425, #426 and mobile#479, #480, #481: all pass (2026-11-20).
  - Scratch worktrees, never to be committed: `active_workspace/adr0010-wt`, `adr0011-wt`, `fix-venue-wt`, `qa-build-mobile`.
- **Gotcha:** run the API's vitest from PowerShell with the `C:\` path. The full suite takes about 25 minutes, and some auth specs time out under load.
- **PR mode:** `auto`. The PRs say "part of #372" / "part of #439" and are linked to those issue cards on the board, so merging them won't close the issues.
- **Issues:** `fox-passport-republic-api#372` (shared with As3l): board `To QA` (moved 2026-11-20, all linked PRs merged), with api#406, #408, #410 and #411 linked. `fox-passport-republic-mobile#439`: board `To QA` (moved 2026-11-20), with mobile#472–#475 linked. Both issues stay open: the PRs say "part of", and date changes are still to come. The epic api#371 belongs to As3l and was not touched.
- **Blockers and open questions:** none blocking. Not tested on a phone.
- **Last verified:** 2026-11-20

## Objective

Let a matched or unmatched Supplier decline a booked event, tell the Event Foxer about conflicts, and let the Event Foxer swap a Supplier or change the date, agreed in the event's chat.

## Affected repositories

- `fox-passport-republic-api`: decline transitions, conflict alerts, editing endpoint, ADR.
- `fox-passport-republic-mobile`: decline and edit screens (after the API).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-11-16-event-booking-supplier-decline/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-11-16-event-booking-supplier-decline/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-11-16-event-booking-supplier-decline/diagrams.md)

## Requirements

- **In scope:** the four items in the epic.
- **Out of scope:** the web screens (app#318).

## Acceptance criteria

See the epic: its open decisions are answered, and the API, web and mobile sub-issues are done with E2E cases.

## Testing requirements

Unit tests for the new transitions, conflict detection and repricing; the API checks; the mobile checks.

## QA outcomes

Automated only (see the PRs). Not tested on a phone.
