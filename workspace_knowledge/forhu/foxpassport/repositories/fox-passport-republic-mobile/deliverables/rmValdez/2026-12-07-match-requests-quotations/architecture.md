---
title: Match Requests with Venue, Place and Quotations on Mobile Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-07
created_by: rmValdez
updated_by: []
---

# Match Requests with Venue, Place and Quotations on Mobile Feature Architecture

Issue [mobile#534](https://github.com/FORHU/fox-passport-republic-mobile/issues/534), phase 6 (mobile) of epic [api#517](https://github.com/FORHU/fox-passport-republic-api/issues/517). The web did the same in app#445 ([architecture](../../../../fox-passport-republic-app/deliverables/rmValdez/2026-12-04-match-requests-quotations/architecture.md)); its API contract (section 5) and decisions (section 7) apply here and are not repeated.

---

## 1. Feature Overview & Objectives

The app still sends matches through the legacy `POST /v1/matches` (creates the Event at once, no location, no Mayor step, no quotation). This moves it to `/v1/match-requests`: agreed first, paid last.

- Ask an Event Foxer for one of their packages, one of their Venues, or an own idea at one of the Citizen's Places.
- One request page for everyone on it: Citizen, Event Foxer, venue Mayor, each with the steps the API allows them.
- The Event Foxer prices a Venue or own-idea request with a quotation from their own services and gear; the Citizen accepts or declines and pays only after accepting.

---

## 2. How The New Feature Works

- **Send** (`MatchRequestPage`, foxer feature): the offer chips become package (event template) and venue offers; gear and services are not offered (web decision). "My own idea" needs a Place from `GET /v1/places/mine`. Only an Event Foxer (`roleType` has `eventFoxer`) can be asked. Sent → the request page.
- **Lists** (`/match-requests`, new `match_requests` feature): "Sent" (`GET /mine`) and "To answer" (`GET /inbox`, as Event Foxer or Mayor).
- **Request page** (`/match-requests/:id`): state, what/where/when/guests, note, quotation (lines, fees, total, expiry), history; actions by viewer and state: Mayor and Foxer accept/decline with reason; Foxer sends a quotation; Citizen accepts/declines the quotation, pays, cancels before paying.
- **Pay:** `POST /:id/pay` → `clientSecret` → the existing `PaymentGateway` (Stripe sheet) → `POST /bookings/:bookingId/confirm` with the payment intent id, which the API verifies with Stripe and which settles the booking (payment-settlement rule, api#587). Total 0: no card; the booking exists.
- **Entry points:** Bookings → Requests shows the new requests above the legacy ones; Event Foxer and Venue "More" pages link to "Match requests"; the `MATCH_REQUEST_STATE_CHANGED` notification opens the request page (`metadata.matchRequestId`).

---

## 3. How It Collides & Integrates With The Project

- **Legacy matches** (`lib/shared/matches/match_request_item.dart`, `GET /matches/my`, `MatchRequestCard`): kept read-only for requests made before; nothing new is created there. `FoxerRepository.sendMatch` is replaced.
- **Feature isolation:** models, repository and providers live in `lib/shared/matches/` because the foxer, tickets and match-request features all use them; pages in `lib/features/match_requests/`.
- **mobile#581 / mobile#582** (uncommitted in the main clone, `test/e2e-integration-suite`): edit several `spaces` pages. This task touches only `event_more_page.dart` and `venue_more_page.dart` there, which #581 does not, and works in its own worktree (`active_workspace/_wt-match-requests-mobile`).
- **Places (mobile#533):** no Place management on mobile yet; the picker lists existing Places and says where to add one.
- **Mock backend:** the new endpoints have no mock handlers; with `useMock` the request screens show their error state.

---

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  subgraph Mobile[fox-passport-republic-mobile]
    MP[foxer: MatchRequestPage] --> REPO
    TK[tickets: Requests segment] --> REPO
    MR[match_requests: list, request page, quotation sheet] --> REPO
    REPO[shared/matches: MatchRequestsRepository + providers] --> API[ApiService]
    REPO --> GW[PaymentGateway: Stripe sheet]
    NT[notifications: link] --> MR
  end
  API --> V1["/v1/match-requests, /v1/places/mine, /v1/service, /v1/asset, /v1/bookings/:id/confirm"]
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  participant C as Citizen (app)
  participant A as API
  participant F as Event Foxer (app)
  participant S as Stripe
  C->>A: POST /match-requests
  F->>A: POST /:id/foxer-response {accept}
  opt venue or own idea
    F->>A: POST /:id/quote {lines, note}
    C->>A: POST /:id/quote/accept
  end
  C->>A: POST /:id/pay
  A-->>C: bookingId, total, clientSecret
  C->>S: payment sheet
  C->>A: POST /bookings/:bookingId/confirm {transactionId: pi_…}
```

---

## 5. Data Contracts & Interfaces

As the web's section 5. Mobile adds only the confirm call: `POST /v1/bookings/:id/confirm` `{ amount, method: "stripe", transactionId }`, as `PaymentsRepository` already does.

---

## 6. Security, Permissions & Access Control

- Session by `AuthInterceptor` (Bearer); nothing new.
- The API decides every step; the app hides steps the viewer can't take.
- Amounts shown and charged are the API's (quotation snapshot, `pay` total); the app computes none.
- A Place's address is never shown: the API returns only name and city.
