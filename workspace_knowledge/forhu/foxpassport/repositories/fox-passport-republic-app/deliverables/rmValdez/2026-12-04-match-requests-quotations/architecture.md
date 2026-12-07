---
title: Match Requests with Venue, Place and Quotations on Web Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-04
created_by: rmValdez
updated_by: [rmValdez]
---

# Match Requests with Venue, Place and Quotations on Web Feature Architecture

Issue [app#445](https://github.com/FORHU/fox-passport-republic-app/issues/445), phase 6 (web) of epic [api#517](https://github.com/FORHU/fox-passport-republic-api/issues/517). Product decisions: [places-match-requests-stamps.md](../../../../../requirements/places-match-requests-stamps.md). Epic design: [2026-11-26-places-and-match-requests](../../../../../deliverables/rmValdez/2026-11-26-places-and-match-requests/architecture.md). API side: api#525 (match requests) and api#526 (quotations, [design](../../../../fox-passport-republic-api/deliverables/rmValdez/2026-12-03-own-idea-quotations/architecture.md)), both on API `staging`.

---

## 1. Feature Overview & Objectives

The website still sends matches through the legacy `POST /v1/matches`, which creates the Event and charges at once, has no location rule, no Mayor step and no match notifications. This task moves the web match flow to `/v1/match-requests`: agreed first, paid last.

- The match page sends a package (by id), a Venue or a Place. It can't send without a location.
- Own idea at one of the Citizen's Places; the Foxer prices it with a quotation; the Citizen accepts or declines and pays only after accepting.
- Inboxes show every state: waiting for the Mayor, waiting for the Foxer, quotation sent, accepted (ready to pay), paid, declined, expired, cancelled.

## 2. How The New Feature Works

**Citizen (asker)**
1. `MatchConfig` (`/match/[foxerId]`) picks the kind: a Foxer's package (`templateId`), a Venue (`venueId`), or own idea (`placeId` from a Place picker on `GET /v1/places/mine`). Submit is `POST /v1/match-requests`; no payment at this step.
2. A request page (`/match-requests/[id]`, `GET /v1/match-requests/:id`) shows state, history and, when `quoted`, the quotation: lines, totals, note, expiry. Accept (`/quote/accept`) or decline with an optional reason (`/quote/decline`). Cancel before paying (`/cancel`).
3. `accepted`: Pay calls `POST /:id/pay`; the response's `clientSecret` goes to Stripe Elements as the existing checkouts do. Total 0 returns `clientSecret: null` with the Event and Booking made; the API doesn't confirm the booking (as the legacy flow), so the request stays `accepted`: the web shows the booking link, not "paid".

**Foxer and Mayor (answerers)**
4. Inbox (`GET /v1/match-requests/inbox`) lists requests the user must answer, as Foxer or as Mayor. Accept or decline with a reason: `/mayor-response` or `/foxer-response` (`{ accept, reason }`).
5. A `venue` or `own_idea` request accepted by the Foxer goes to `awaiting_quote`. The Foxer builds a quotation from their own services and gear (`{ kind, listingId, quantity, price }` lines, note) and sends it (`POST /:id/quote`). Declined or expired quotations return the request to the Foxer, who can send a new one.

## 3. How It Collides & Integrates With The Project

- **Legacy flow:** `src/shared/api/matches.ts` (`createMatch`, `acceptMatch`, `declineMatch`, `getMyMatches`) and the passport match tab / `usePassport` (`/event-templates/matches/*`, `ClientMatchRequest`) stay for matches made before the move. The web stops creating new legacy matches; whether the passport tab also lists new requests or links to the new inbox is decided in phase 1 (see section 7).
- **`MatchConfig.tsx` (1,312 lines):** submit and payment code changes (around lines 970–1010, `createMatch` then `clientSecret`). The style picker already knows a style's kind (`package`, `venue`, `gear`, `service`) and ids; `gear` and `service` styles have no request kind in v1 and need a decision (own idea with a Place, or not offered).
- **Places (app#444, To-Do, rmValdez):** app#444 owns Place management on web. This task adds only a picker over `GET /v1/places/mine` with a link to create one; app#444 reuses the picker. No Place editing here.
- **Notifications:** the API sends match-request notifications; the web notification router must send them to `/match-requests/[id]`. Type names: Pending (read from the API notification module in phase 1).
- **Creator dashboard:** `PendingRequests` / `MobilePendingRequests` read `useClientMatchRequests` (legacy). They move to the new inbox or show both; phase 1 decision.
- **Payment:** reuse the Stripe Elements setup of `CheckoutClient` / `VenueCheckoutClient`; no new payment code paths.
- **Address privacy:** show only what the API returns for the viewer; never derive a Place address client-side.

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  subgraph Web["fox-passport-republic-app"]
    MC["MatchConfig\n/match/[foxerId]"] --> PP["PlacePicker"]
    MC --> API["features/match/api/matchRequests.ts"]
    RP["Request page\n/match-requests/[id]"] --> API
    IB["Inbox (Foxer / Mayor)"] --> API
    QB["Quotation builder"] --> API
    RP --> ST["Stripe Elements (existing checkout)"]
    PP --> PL["places api (/v1/places/mine)"]
  end
  API --> MR["/v1/match-requests"]
  PL --> PA["/v1/places"]
  ST --> SP["Stripe"]
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  participant C as Citizen (web)
  participant A as API
  participant M as Mayor
  participant F as Foxer (web)
  C->>A: POST /match-requests (kind, venue/place/template)
  alt Venue Mayor is not the Foxer or partner
    A-->>M: notify
    M->>A: POST /:id/mayor-response
  end
  F->>A: POST /:id/foxer-response {accept}
  opt venue or own idea
    F->>A: POST /:id/quote {lines, note}
    C->>A: POST /:id/quote/accept
  end
  C->>A: POST /:id/pay
  A-->>C: clientSecret (or paid when total 0)
  C->>C: Stripe Elements confirms
```

## 5. Data Contracts & Interfaces

From API `staging` (`src/modules/match-request/match-request.controller.ts`, `prisma/schema/match-request.prisma`):

| Call | Body | Notes |
|---|---|---|
| `POST /v1/match-requests` | `foxerId`, `kind` (`package`/`venue`/`own_idea`), `templateId?`, `venueId?`, `placeId?`, `startAt`, `endAt?`, `guestCount` (1–10000), `note?` (≤2000) | Exactly one location rule enforced by the API |
| `GET /mine`, `GET /inbox`, `GET /:id` | | `GET /:id` includes quotations (not for the Mayor) |
| `POST /:id/mayor-response`, `/foxer-response` | `accept`, `reason?` (≤500) | |
| `POST /:id/quote` | `lines[]` (`kind` `service`/`asset`, `listingId`, `quantity?`, `price`), `note?`; ≤50 lines | Venue line added by the API |
| `POST /:id/quote/accept`, `/quote/decline` | decline: `reason?` | |
| `POST /:id/cancel`, `/:id/pay` | | `pay` → `{ matchRequestId, …, total, clientSecret }` |

States: `awaiting_mayor`, `awaiting_foxer`, `awaiting_quote`, `quoted`, `accepted`, `paid`, `declined`, `expired`, `cancelled`. Quotation: `sent`, `accepted`, `declined`, `expired` (72 h), with snapshot `itemsTotal`, `platformFeeAmount`, `processingFeeAmount`, `totalAmount`.

Web types live in `src/features/match/types/`. Response shapes (read from API `staging`, 2026-12-04):

- **Every read** (`VIEW_INCLUDE`): the request's fields plus `client` and `foxer` (`id`, `name`, `imgId`), `mayor` (`id`, `name`), `template` (`id`, `name`), `venue` (`id`, `name`, `city`), `place` (`id`, `name`, `city`; never the address), `booking` (`id`, `status`, `totalAmount`). `state` reads `paid` once the booking is `confirmed`, `active` or `completed`.
- **`GET /:id`** adds `history[]` (`fromState`, `toState`, `actorId`, `note`, `createdAt`, oldest first) and `quotes[]` (newest first, with `lines[]` and each line's `service`/`asset`/`venue` `{ id, name }`); `quotes` is empty for the Mayor.
- **`pay`** returns `{ matchRequestId, eventId, bookingId, total, clientSecret }`.
- **Notifications:** one type, `MATCH_REQUEST_STATE_CHANGED`, `metadata: { link: "/user/passport", matchRequestId }`. The web's `getNotificationLink` follows `metadata.link`, so today they open the passport page.

## 6. Security, Permissions & Access Control

- All calls are authenticated with the Better Auth session through the shared axios client; no custom headers.
- The API decides who may act; the web hides actions the viewer can't take but never relies on that.
- All match-request and payment views are dynamic and uncached (repo rule: booking, checkout, payment status).
- Prices shown are the quotation's snapshot; the web never recomputes a total it charges.

## 6b. Only Event Foxers receive match requests (rmValdez, 2026-12-04)

Requirement 13a. Checked 2026-12-04:

| Where | Today | Needed |
|---|---|---|
| API `MatchRequestSvc.submit` | Any existing account can be the Foxer (only "not yourself") | Refuse a Foxer without `eventFoxer` (API fix, own issue) |
| API legacy `POST /v1/matches` | Same: no role check | Stays legacy; the web stops using it |
| Web `FoxerProfile` | "Match with …" on every Foxer profile (Provider, Venue Foxer too) | Button only for Event Foxers |
| Web `MatchConfig` | Handles Providers and Venue Foxers (own venues, gear) | Event Foxer only; anyone else gets "not available" |
| Web passport Matches tab | Mixes supplier invitations with legacy Citizen matches | Supplier invitations stay; match requests go to their own page |
| Mobile | Legacy `/matches` | mobile#534 |

## 7. Decisions (phase 1, rmValdez, 2026-12-04)

| Decision | V1 |
|---|---|
| Where match requests live | A new, dedicated inbox: `/match-requests` (list) and `/match-requests/[id]` (one request) |
| Legacy Passport Matches | Read-only, for old matches, until retired |
| Gear and service styles in `MatchConfig` | Hidden. Not sent as own idea: that would lose what was asked for |
| Request types offered | Package, Venue, Own idea at a Place |
| Web notification (`MATCH_REQUEST_STATE_CHANGED`) | Opens `/match-requests/[id]` from `matchRequestId`; the page relies on the API's access check (404 for anyone not on the request) |
| Mobile notification | Keeps the Passport for now; deep link later |

The request page is the single source of truth for the new workflow: the Citizen and the Event Foxer see the same record, with the actions their role allows (only Citizens send, only Event Foxers receive, api#608). Gear and services can return later as quotation lines, which carry real listings, providers and prices.
