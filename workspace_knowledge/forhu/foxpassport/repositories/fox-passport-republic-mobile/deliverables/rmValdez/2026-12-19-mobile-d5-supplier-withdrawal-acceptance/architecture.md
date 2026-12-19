---
title: Mobile D5 Supplier Withdrawal Price Review Architecture
status: active
updated: 2026-12-19
created_by: rmValdez
updated_by: []
---

# Mobile D5 Supplier Withdrawal Price Review Architecture

## Purpose and scope

Show a Citizen when a Supplier has withdrawn from a booked event package, present the server's revised price, and require the Citizen to accept it before the booking can continue. This task is limited to the Mobile client and its existing API contract.

## How it works

1. `EventPackage` filters withdrawn suppliers out of the included items and counts them so the event details page can explain that an item is no longer available.
2. `TicketCard` requests the booking's supplier-withdrawal review through `TicketsRepository`.
3. The review card shows the item and server-provided revised total. A revised total enables the accept action; a manual-review response explains that the host must check the price and offers no action.
4. Acceptance posts to the booking endpoint. Realtime booking invalidations and the successful response refresh ticket/review state.

The API remains authoritative for the total, whether review is automatic, and whether acceptance is allowed. Mobile does not calculate or modify booking prices.

## Integration and collision analysis

- **UI:** the review card is rendered with existing booking actions. Current `staging` adds an independent add-items action; both are retained.
- **API contract:** D5 adds two withdrawal review routes; `staging` adds item-booking and schedule-conflict routes. All four remain in `ApiEndpoints`.
- **Event data:** withdrawn package rows are excluded from selectable items but counted for an availability notice. Existing current-staging event layout is preserved.
- **Localization:** D5 strings and staging strings are merged in `app_en.arb`; generated files are produced by `flutter gen-l10n`.
- **Security and financial integrity:** client displays API totals and sends only acceptance. Server authorization and price validation remain authoritative.

## Runtime flow

```mermaid
sequenceDiagram
  actor Citizen
  participant Ticket as TicketCard
  participant Review as Price review card
  participant API as Booking API
  Citizen->>Ticket: Open booking
  Ticket->>API: Fetch supplier withdrawal review
  API-->>Review: Item, revised total or manual review
  alt revised total is available
    Review-->>Citizen: Show total and accept action
    Citizen->>Review: Accept updated price
    Review->>API: POST acceptance
    API-->>Ticket: Updated booking state
  else host review is required
    Review-->>Citizen: Explain that the host must check the price
  end
```

## Boundaries

- Mobile does not set prices, substitute suppliers, or permit payment before API approval.
- PR targets `staging`; owner review is required and this task does not authorize a merge or deployment.
