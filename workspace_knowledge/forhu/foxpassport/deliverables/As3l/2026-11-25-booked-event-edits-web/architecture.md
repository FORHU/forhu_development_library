---
title: Booked-event decline, conflicts and edits on web (app#318) Feature Architecture
status: active
updated: 2026-11-25
created_by: As3l
updated_by: []
---

# Booked-event decline, conflicts and edits on web: architecture

Web sub-issue [app#318](https://github.com/FORHU/fox-passport-republic-app/issues/318) of epic api#371. It builds on the API sub-issue api#372 (closed) and copies the behaviour of mobile#439 (closed). It also adds an API date-change slice, which has no issue yet (the developer declined to create one on 2026-11-25). The epic's own design is in [eyyannnn's epic architecture](../../eyyannnn/2026-11-16-event-booking-supplier-decline/architecture.md) and in API ADR 0010 and ADR 0011.

## 1. Overview

- **Purpose:** Suppliers (Providers and Mayors) can decline a booked event on web. The Event Foxer sees which event has a conflict and with which Supplier, and repairs it: they swap the Supplier or change the date. The citizen agrees on web.
- **Scope:** `fox-passport-republic-app` (all four features). `fox-passport-republic-api` (date change only, since swaps, declines and conflicts are already on `staging`).

## 2. How it works

### API on `staging` (checked 2026-11-25)

| Use | Endpoint |
|---|---|
| Supplier list (Provider and Mayor) | `GET /event-transactions/provider` returns `{assets, services, venues}`. Each row has `status`, `booking:{status}`, `rejectionReason`, `<kind>:{name,images}` |
| Decline | `PATCH /event-transactions/:id/review` with `{type, action:"decline", cause:"busy"\|"other"}`. Only from `pending`/`approved`, and only while the booking is unpaid |
| Conflicts | `GET /event-transactions/needs-attention` and `GET /event-transactions/event/:eventId`. Each supplier has `reason` (`declined`/`date_blocked`/`unavailable`), `cause`, `pendingProposalId`, `replaceBy`; the event has `declinableBookingId` and `editableBookingId` |
| Swap | `GET /:txId/replacements?kind=` (candidates, price before fees), then `POST /:txId/replace` `{kind,itemId,note?}`, which returns a proposal with `currentPrice/proposedPrice/priceDelta` incl. fees and posts plain text to the event inbox |
| Citizen | `GET /booking/:id/replacement`, `GET /proposals?bookingId=`, `POST /proposals/:id/accept\|decline\|confirm-payment`; the host uses `withdraw` |
| Host decline | `POST /bookings/:id/decline` `{cause}` while the booking is unpaid |

Notification links: host notifications go to `/creator-dashboard/events?eventId=<id>`, citizen notifications to `/booking/<bookingId>`.

### New on the API: date change

`event_edit_proposals` gains `type` (`swap`|`reschedule`) and the proposed and previous start and end dates. The rules:

- **When:** any time the booking is `pending|confirmed`, with the old and new start both at least 48 h away. This was the developer's decision on 2026-11-25; it amends ADR 0010 decision 3.
- **Event length:** kept; the end date follows the new start.
- **Busy lines:** if any line is busy on the new date, the proposal is refused. Lines that already need replacing are skipped.
- **Price:** agreed prices are kept (`priceDelta = 0`).
- **On accept:** the event's and the booking's dates move. Partners stay booked; every other line goes to `pending_provider_confirmation` with a 24 h deadline.

The new routes are `GET /event-transactions/event/:eventId/reschedule-preview?startAt=` and `POST /event-transactions/event/:eventId/reschedule`.

### Web components

- `features/event/api/bookedEvents.ts` and `hooks/useBookedEvent.ts`.
- `components/booked/`:
  - `NeedsAttentionSection`
  - `BookedSuppliersPanel`
  - `ReplacementPickerDialog`
  - `RescheduleDialog`
- `features/booking/components/EventProposalCard.tsx`, with `api/eventProposals.ts` and `hooks/useEventProposals.ts`.
- Shared types in `src/shared/types/eventEdit.ts`.
- `ConfirmDialog` gains an optional `secondaryAction`.

## 3. How it collides with the project

- **Architecture rule:** `pnpm validate` forbids feature-to-feature imports. Types live in `shared/`, and the Suppliers page (app layer) composes `features/event` with `features/messages` (`InboxMessageButton`, "Open event chat").
- **Shared `ConfirmDialog`:** the new prop is optional, and all five checks are run.
- **Links:** `creator-dashboard/events` ignores `?eventId=` today. It now redirects to `/creator-dashboard/suppliers/<eventId>`. Mobile keeps the same API link.
- **Caching:** everything stays `no-store`, client-side react-query with `pollWhileVisible`. The citizen keys start with `user-bookings`, so the `bookings` socket topic refreshes them.
- **API compatibility:**
  - `GET /proposals` hides reschedules unless the request asks `?include=reschedule`, so older mobile builds keep working.
  - `editProposals` in the conflict read is filtered to swaps.
- **Risks:**
  - On a paid booking, a non-partner may decline the new date. The existing 48 h replacement and full-refund rules cover this.
  - The API assumes one live booking per event, so propose asserts it.
  - Timezones: times are sent as full ISO strings, because blocked days compare by calendar day.

## 4. Flow

```mermaid
sequenceDiagram
  autonumber
  actor S as Supplier (Provider/Mayor)
  actor H as Event Foxer
  actor C as Citizen
  participant W as Web
  participant A as API
  S->>W: Decline (busy/other) in Marketplace Requests
  W->>A: PATCH /event-transactions/:id/review
  A-->>H: SUPPLIER_DECLINED / EVENT_CONFLICT
  H->>W: Suppliers page: marker, Find a replacement or Change date
  W->>A: POST /:txId/replace or /event/:id/reschedule
  A-->>C: EVENT_EDIT_PROPOSED / EVENT_RESCHEDULE_PROPOSED + inbox message
  C->>W: /booking/:id proposal card: Accept (pay difference if any)
  W->>A: POST /proposals/:id/accept (+ confirm-payment)
  A-->>H: EVENT_EDIT_ACCEPTED, and new or re-confirming Suppliers are told
```

## 5. Security

- The API checks every actor inside its services. Only the row's Supplier may decline, and only the event owner may read the event or propose a change; the owner may also withdraw. Only the citizen may accept or decline.
- The web only hides actions; it never relies on that for authorisation. An Organizer gets a 404 from the booked-event read, so the panel stays hidden.
