---
title: Match Requests with Venue, Place and Quotations on Web Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-04
created_by: rmValdez
updated_by: []
---

# Match Requests with Venue, Place and Quotations on Web Visual Diagrams & Plain-Language Guide

For anyone on the team, technical or not. Design: [architecture.md](architecture.md).

---

## 1. What Is This Feature in Plain English?

Today, asking a Foxer for an experience on the website charges you straight away, before the Foxer has even said yes. After this change it works like asking a caterer for a quote: you ask, the Foxer (and the venue's owner, if it isn't theirs) agrees, the Foxer sends a price for your own idea, and you pay only once you've agreed to that price. Every request must say where it happens: one of the Foxer's packages, a venue, or one of your own places.

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart TD
  A[Citizen opens a Foxer's match page] --> B{What do they want?}
  B -->|A Foxer's package| C[Pick the package]
  B -->|A venue| D[Pick the venue]
  B -->|My own idea| E[Pick one of my places]
  C --> F[Send request - nothing paid]
  D --> F
  E --> F
  F --> G{Venue owned by someone else?}
  G -->|Yes| H[Venue owner says yes or no]
  G -->|No| I[Foxer says yes or no]
  H --> I
  I -->|Package| L[Ready to pay]
  I -->|Venue or own idea| J[Foxer sends a price]
  J --> K{Citizen agrees?}
  K -->|Yes| L
  K -->|No| J
  L --> M[Citizen pays - booking made]
```

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart LR
  W[Website pages: match page, request page, inbox] --> S[FoxPassport server: request rules and prices]
  S --> D[(Requests, prices, places)]
  W --> P[Card payment - Stripe]
  S --> N[Notifications to Foxer, venue owner, Citizen]
```

## 4. Privacy & Access Control (Why Data Is Safe)

```mermaid
flowchart TD
  A[Someone opens a request] --> B{Signed in?}
  B -->|No| X[Sign in first]
  B -->|Yes| C{Are they the Citizen, the Foxer or the venue owner?}
  C -->|No| Y[Not shown]
  C -->|Venue owner| Z[Sees the request, not the price]
  C -->|Citizen or Foxer| V[Sees request and price]
```

The server decides who sees what; the website only shows what it is given. A place's address is shown only to people allowed to see it.

## 5. Plain-Language Glossary

| Term | Meaning |
|---|---|
| Match request | Asking a Foxer for an experience. Nothing is paid when you ask. |
| Mayor | The owner of a venue. If the venue isn't the Foxer's, they say yes first (within 72 hours). |
| Place | Your own location (a home, a park spot) for your own idea. |
| Quotation | The Foxer's price for your idea, made of their real services and gear. Valid 72 hours. |
| Accepted | The price is agreed; you can pay. It isn't booked until you pay. |
| Paid | The booking exists and the event is on. |
