---
title: Suppliers decline a booked event, Event Foxers edit it (epic api#371)
status: active
updated: 2026-11-18
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Suppliers decline a booked event, Event Foxers edit it

Saved at the project level: API (api#372, co-assigned with As3l), mobile (mobile#439), web (app#318, not mine). Parent epic: [api#371](https://github.com/FORHU/fox-passport-republic-api/issues/371), written by yzaBellaSP.

## Status and resume point

- **State:** in progress. The decline half is built and in open PRs (not merged). Editing a booked event (slice 1, the swap) is being written in the API, uncommitted.
- **Decisions:** ADR 0010 and ADR 0011 are accepted with their proposed answers (the developer confirmed 2026-11-18): decline only until paid; a conflict is allowed and flagged; edits only after a decline or conflict; the citizen agrees to every edit; partners first as swap candidates; the host may decline an unpaid booking.
- **Done so far (2026-11-18), all PRs open against stacked bases, none merged:**
  - Supplier decline: api#397, mobile#466 (verified on the dev DB; a paid booking is refused).
  - Conflict alerts, a booked-event screen, notification links, blocked days compared by calendar day: api#399, mobile#467.
  - A declining Supplier can say it is busy with another booking: api#401, mobile#468.
  - The Event Foxer can decline an unpaid booking (ADR 0011): api#402, mobile#469 (verified on the dev DB: stranger 403, second decline 409, citizen and Supplier told).
  - Checkout charged a venue line only at `pending`, so a matched (`approved`) venue was left off the invoice: fixed in api#403 against `staging` (test fails on staging, passes with the fix). Needs the owner's review: it changes what citizens pay.
  - ADRs: 0010 accepted on api#386, 0011 accepted on api#400.
  - The `foxpassportrepublic_test` DB was brought up to date (three staging migrations, then the new proposal table); the API suite went from 12 failures to 2466 of 2466 passing.
- **Merge order:** api#397 → #399 → #401 → #402; mobile#466 → #467 → #468 → #469. api#403, #386, #400 are independent.
- **Next steps:**
  1. In the API clone on `feat/event-edit-swap` (stacked on `feat/host-decline-booking`, with api#403 merged in): run `tsc`; the interrupted edit to `event-conflict.service.ts` (casting the proposal status list to `EventEditProposalStatus[]`, plus its import) did apply, so check it compiles.
  2. Add the routes (GET `/event-transactions/:id/replacements?kind=`, POST `/:id/replace`, GET `/proposals?bookingId=`, POST `/proposals/:id/accept|decline|withdraw`), the controller, the RBAC allow-list entries, and specs; update `event-conflict.spec.ts` for `pendingProposalId` and the replaced-line rules.
  3. Verify on the dev DB (apply the migration there first), then the full API suite, then commit and open the PR.
  4. Mobile: "Find a replacement" on the booked-event screen, the candidate list and price, and the citizen's accept or decline on their booking.
  5. Later slices: the replacement deadline and full refund; paid bookings (charge or refund the difference); date changes; auto-booking only matched Suppliers.
- **Working branches:**
  - Library: `docs/eyyannnn-foxpassport-workspace` (no PR).
  - `fox-passport-republic-api`: on `feat/event-edit-swap`, uncommitted: the `EventEditProposal` model (`prisma/schema/event.prisma`, `booking.prisma`, `identity.prisma`), migration `20261118120000_add_event_edit_proposals` (applied to the test DB only, not dev), `src/modules/event-transaction/event-edit.service.ts` (new), `event-conflict.service.ts` (proposal-aware).
  - `fox-passport-republic-mobile`: on `feat/host-decline-booking`, clean.
  - Scratch worktrees, safe to delete: `active_workspace/adr0010-wt`, `adr0011-wt`, `fix-venue-wt` (its `node_modules` is a junction to the API clone's, and it holds a copied, git-ignored `.env`).
- **PR mode:** `auto`. PRs say "part of #372" / "part of #439", no closing keywords, not linked to the shared cards.
- **Issues:** `fox-passport-republic-api#372` (shared with As3l; board not changed), `fox-passport-republic-mobile#439` (board not changed).
- **Blockers and open questions:** api#403 changes what citizens are charged and needs the owner's confirmation. Not tested on a phone. A host's own calendar is still not checked at booking time (ADR 0011 decision 2, first half).
- **Last verified:** 2026-11-18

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
