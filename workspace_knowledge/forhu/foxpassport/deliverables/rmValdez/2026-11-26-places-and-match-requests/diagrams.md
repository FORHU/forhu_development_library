---
title: Diagrams - Places, match requests, Provider coordination and passport stamps
status: proposed
updated: 2026-11-26
created_by: rmValdez
updated_by: []
---

# Diagrams: Places, match requests, Provider coordination and passport stamps

Companion to [architecture.md](architecture.md). Proposal for review; nothing is built.

## In plain words

Every FoxPassport experience happens somewhere. That somewhere is either a **Venue** (a business that rents out space, with an owner we call the Mayor) or a **Place** (somewhere private, like a home or a garden, that costs nothing). Strangers only ever see a Place's name and city; the street address goes only to the people actually taking part. A Citizen can ask a Foxer for an experience directly; they only pay once everyone needed has said yes and the price is agreed. When the Citizen attends, they get one passport stamp for that experience, showing where it was (name and city).

## 1. Database relationships

```mermaid
erDiagram
  USER ||--o{ PLACE : "creates"
  USER ||--o{ VENUE : "is Mayor of"
  EVENT_TEMPLATE ||--o| PLACE : "held at (or)"
  EVENT_TEMPLATE ||--o{ EVENT_TEMPLATE_VENUE : "venue line (or)"
  EVENT_TEMPLATE_VENUE }o--|| VENUE : "uses"
  EVENT ||--o| PLACE : "held at (or)"
  EVENT ||--o{ EVENT_VENUE_TRANSACTION : "venue line (or)"
  EVENT_VENUE_TRANSACTION }o--|| VENUE : "books"
  EVENT ||--o{ BOOKING : "has"
  EVENT ||--o{ EVENT_LOCATION_CHANGE : "history"
  BOOKING ||--o| PASSPORT_STAMP : "attended gives"
  PASSPORT_STAMP }o--|| EVENT : "of"
  PASSPORT_STAMP }o--o| VENUE : "at (or)"
  PASSPORT_STAMP }o--o| PLACE : "at (or)"
  MATCH_REQUEST }o--|| USER : "client / foxer"
  MATCH_REQUEST }o--o| EVENT_TEMPLATE : "package"
  MATCH_REQUEST }o--o| VENUE : "venue"
  MATCH_REQUEST }o--o| PLACE : "place"
  MATCH_REQUEST ||--o| MATCH_QUOTE : "quotation"
  MATCH_REQUEST ||--o| EVENT : "becomes, once paid"
```

Rules: an event or package has a venue line **or** a Place, never neither. A stamp names a Venue **or** a Place, and there is one stamp per Citizen per Event.

## 2. Booking a package (Venue or Place)

```mermaid
flowchart TD
  A[Event Foxer or Provider builds a package] --> B{Location}
  B -- Venue --> C[Venue line: Mayor accepts or partner joins]
  B -- Place --> D[Place picked or created, private address]
  C --> E[Suppliers accept, admin reviews]
  D --> E
  E --> F[Published: public sees name + city only]
  F --> G[Citizen books and pays]
  G --> H[Booking confirmed: Citizen now sees full address]
  H --> I[Event day: check-in]
  I --> J[One passport stamp: name, city, date, Venue/Place]
```

## 3. Match request

```mermaid
stateDiagram-v2
  [*] --> submitted: Citizen picks package, venue or own idea + Place
  submitted --> awaiting_mayor: venue whose Mayor is not a partner
  awaiting_mayor --> expired: no answer in 72 h
  awaiting_mayor --> declined: Mayor declines
  awaiting_mayor --> awaiting_quote: Mayor accepts (venue / own idea)
  awaiting_mayor --> accepted: Mayor accepts (package price known)
  submitted --> awaiting_quote: venue or own idea, no Mayor step
  submitted --> accepted: package, Citizen confirms price
  awaiting_quote --> quoted: Foxer sends quotation
  quoted --> accepted: Citizen accepts quotation
  quoted --> expired: quotation expires
  accepted --> paid: payment succeeds, Event and Booking confirmed
  submitted --> declined: Foxer declines
  quoted --> declined: Citizen declines
  paid --> [*]
  declined --> [*]
  expired --> [*]
```

No money moves before `accepted`. A decline or expiry before payment has nothing to refund.

## 4. Passport stamp lifecycle

```mermaid
flowchart LR
  A[Booking confirmed] --> B{Checked in?}
  B -- no, event ends --> C[No stamp; admin review settles money only]
  B -- yes --> D{Stamp for this Citizen + Event exists?}
  D -- yes --> E[Nothing: one per Citizen per Event]
  D -- no --> F[Stamp with snapshot: type, name, city, date]
  F --> G[Milestones: experiences, cities, venues or private places]
  F -. refund, fraud .-> H[Reversed per reward rules]
```

## 5. Who sees a Place's address

```mermaid
flowchart TD
  V[Viewer asks for an event at a Place] --> Q{Who?}
  Q -- creator, confirmed guest, Event Owner, Event Coordinator, accepted Supplier, admin --> F[Full address, pin, notes]
  Q -- anyone else, pending guest, public lists, stamps, profiles --> P[Name and city only]
```

## 6. Provider responsibilities on one event

```mermaid
flowchart LR
  EO[Event Owner: builds or accepted it, sets prices, paid commission]
  EC[Event Coordinator: Provider with coordination specialty, appointed]
  S1[Photographer: supplier line]
  S2[DJ: supplier line]
  S3[Caterer: supplier line]
  EO --> EC
  EO --> S1
  EO --> S2
  EO --> S3
```

A Provider delivering one service is a supplier line, never the Event Owner.
