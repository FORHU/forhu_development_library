---
title: Suppliers decline a booked event, Event Foxers edit it (epic api#371)
status: active
updated: 2026-11-19
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Suppliers decline a booked event, Event Foxers edit it

Saved at the project level: API (api#372, co-assigned with As3l), mobile (mobile#439), web (app#318, not mine). Parent epic: [api#371](https://github.com/FORHU/fox-passport-republic-api/issues/371), written by yzaBellaSP.

## Status and resume point

- **State:** in progress. The decline half is merged into `staging`. Slice 1 of editing a booked event (replacing a Supplier on an unpaid booking) is in open PRs: api#406, mobile#472 (not merged).
- **Decisions:** ADR 0010 and ADR 0011 are accepted with their proposed answers (the developer confirmed 2026-11-18): decline only until paid; a conflict is allowed and flagged; edits only after a decline or conflict; the citizen agrees to every edit; partners first as swap candidates; the host may decline an unpaid booking. Added 2026-11-19 (code review): accepting is refused, and the proposal ends, if the price moved since it was proposed.
- **Merged into `staging` (found 2026-11-19):** api#397, #399, #401, #402, #403, #386, #400; mobile#466–#469. Issues api#372 and mobile#439 stay open (PRs say "part of"; later slices remain).
- **Done 2026-11-19:**
  - API, [api#406](https://github.com/FORHU/fox-passport-republic-api/pull/406): proposal model and migration; replacements, propose, proposals, accept / decline / withdraw routes; RBAC allow-list; booked-event read is proposal-aware. New `tests/event-edit.spec.ts` (27), `event-conflict.spec.ts` updated. `tsc`, eslint, RBAC check pass. Full suite after merging `staging`: 2763 passed, 4 failed on timeouts in unrelated auth / bidding / video specs, which pass rerun alone (67/67). Verified end to end on a throwaway copy of a booked event in the local dev DB (deleted afterwards). Migration applied to local dev and test DBs (test DB also got staging's four new migrations).
  - Mobile, [mobile#472](https://github.com/FORHU/fox-passport-republic-mobile/pull/472): "Find a replacement" sheet and withdraw on the booked-event screen; proposal card with Accept / Decline on the citizen's ticket. `flutter test` 1815 passed, analyze and format clean, no new cross-feature imports. CI passed.
- **Next steps:**
  1. Confirm api#406 CI (was pending at checkpoint); triage if it fails.
  2. Try both sides on a phone against a local API.
  3. Slice 2: the replacement deadline and the citizen's full-refund cancel.
  4. Later: paid bookings (charge or refund the difference); date changes; auto-booking only matched Suppliers.
  5. Review follow-ups (not blocking): candidate list does up to 20 locked availability checks; Tickets makes one proposals request per unpaid package ticket; the new Supplier's notification has no link; the citizen isn't told of a withdrawal.
- **Working branches:**
  - Library: `docs/eyyannnn-foxpassport-workspace` (no PR).
  - `fox-passport-republic-api`: `feat/event-edit-swap`, pushed, clean; PR #406 to `staging`.
  - `fox-passport-republic-mobile`: `feat/event-edit-swap`, pushed, clean; PR #472 to `staging`.
  - Scratch worktrees, safe to delete: `active_workspace/adr0010-wt`, `adr0011-wt`, `fix-venue-wt`.
- **Gotcha:** run the API's vitest from PowerShell with the `C:\` path; from the Bash tool's lowercase `c:\` every `vi.mock` silently misses. The full API suite takes ~25 minutes and some auth specs time out under load.
- **PR mode:** `auto`. PRs say "part of #372" / "part of #439", no closing keywords, not linked to the shared cards.
- **Issues:** `fox-passport-republic-api#372` (shared with As3l; board not changed), `fox-passport-republic-mobile#439` (board not changed).
- **Blockers and open questions:** Not tested on a phone. A host's own calendar is still not checked at booking time (ADR 0011 decision 2, first half).
- **Last verified:** 2026-11-19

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
