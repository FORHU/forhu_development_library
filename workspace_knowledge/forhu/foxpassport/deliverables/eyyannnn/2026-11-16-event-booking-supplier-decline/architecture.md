---
title: Suppliers decline a booked event, Event Foxers edit it Architecture
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# Supplier decline and booked-event editing: architecture notes

Epic api#371, sub-issues api#372, mobile#439, app#318. The full design draft is ADR 0010 in the API clone (local, uncommitted); this note keeps the findings and the proposed decisions in the library.

## What the code does today (checked 2026-11-16)

- `bookFromTemplate` books every Supplier at once: it reserves all calendars, then writes escrow rows. Assets and services start `pending` whatever their `matched` flag; venues use it (matched is `approved`, unmatched is `pending`). `matched` exists on `EventTemplateAsset`, `EventTemplateService` and `EventTemplateVenue`.
- `TransactionStatusSvc` is the only writer of those row statuses. It has `confirm`, `reject`, `expire` from `pending_provider_confirmation`, and `cancel` from `pending` or `approved`. Nothing lets a Supplier leave `pending` or `approved`.
- `pending_provider_confirmation` blocks checkout, and a 24-hour sweep rejects it.
- A Mayor can block a booked day (`VenueSvc.addBlockedDate` checks no bookings) and nobody is told.
- No route edits a booked event. ADR 0003 deferred event bookings.
- `AvailabilitySvc` exposes only `reserve` (how a swap frees the old reservation must be verified).

## Proposed decisions (awaiting the epic author)

1. A matched Supplier may decline until the booking is paid; after that, only through the cancellation and refund policy.
2. A replacement deadline (suggest 48 to 72 hours), then the citizen may cancel with a full refund. A conflict is allowed but flagged, not refused.
3. The Event Foxer edits only after a decline or a conflict.
4. The citizen always agrees, and a price increase needs their approval first. A new Supplier goes through `pending_provider_confirmation`.
5. Swap candidates: matched Suppliers first; a Marketplace listing only once its owner confirms.

## Risks

- Item 1 changes what citizens experience (cannot pay until an unmatched Supplier confirms).
- A declined row after payment must never still be paid out (ADR 0002 and 0006 to re-check).
- Idempotent apply step for an agreed edit.

```mermaid
flowchart LR
  A[Citizen books the event] --> B[Suppliers booked: matched automatically, unmatched need to confirm]
  B --> C{A Supplier declines or a clash appears}
  C --> D[Event Foxer is told which event and which Supplier]
  D --> E[Event Foxer proposes a swap or a new date, in the event chat]
  E --> F[Citizen agrees, availability and price re-checked, change applied]
```
