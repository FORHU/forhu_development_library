---
title: Suppliers decline a booked event, Event Foxers edit it (epic api#371)
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Suppliers decline a booked event, Event Foxers edit it

Saved at the project level: API (api#372, co-assigned with As3l), mobile (mobile#439), web (app#318, not mine). Parent epic: [api#371](https://github.com/FORHU/fox-passport-republic-api/issues/371), written by yzaBellaSP.

## Status and resume point

- **State:** planned, **blocked on decisions**. Nothing built, no issue moved. Read and planned only.
- **Done so far:** (2026-11-16) read the epic and both sub-issues; checked the booking code (`bookFromTemplate`, `TransactionStatusSvc` `ALLOWED_TRANSITIONS`, `AvailabilitySvc.reserve`, the shared inbox, ADR 0003); drafted **ADR 0010** (status: proposed) at `docs/adr/0010-event-booking-supplier-decline-and-edits.md` in the API clone, **uncommitted, not pushed**, on the local branch `docs/adr-event-booking-supplier-decline-and-edits`. The developer said **not** to commit or open a PR for it; it stays as a local draft. (eyyannnn, 2026-11-16)
- **Next steps:** 1) the developer or the owner sends the five open decisions to the epic author (proposed answers are in the ADR draft and in the architecture note); 2) agree the api#372 split with As3l; 3) once decisions 1 and the item-1 question are answered, build item 1 (unmatched Suppliers start `pending_provider_confirmation`) and item 2 (decline transitions); 4) items 3 and 4 and mobile#439 follow the API.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request: none); `fox-passport-republic-api`: `docs/adr-event-booking-supplier-decline-and-edits` exists locally with the untracked ADR file (not pushed). The API clone is currently on `fix/hiring-quantity-max`, and the untracked ADR file is in its working tree; do not stage it.
- **PR mode:** `auto` (default). No PR opened.
- **Issues:** `fox-passport-republic-api#372` (board: not changed), `fox-passport-republic-mobile#439` (board: To-Do, not changed).
- **Blockers and open questions:** the epic's five open decisions (how late a matched Supplier may decline; what happens if a declined Supplier is never replaced; whether the Event Foxer may edit when nothing went wrong; who must agree to an edit; swap candidates). Plus: the issue text and the code disagree on item 1 (an unmatched venue is `pending` in the code, not `pending_provider_confirmation`), and item 1 would block citizens from paying until an unmatched Supplier confirms (checkout blocks on that status, and a 24-hour sweep rejects it).
- **Last verified:** 2026-11-16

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

Pending (nothing built).
