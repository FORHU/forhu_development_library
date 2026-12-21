---
title: One price from quote to payment, explained
status: active
created_by: rmValdez
updated_by: [rmValdez]
updated: 2026-12-21
---

# One price from quote to payment, explained

Before, the website guessed the price and the server worked out the real one. They could disagree. Now the website asks the server, shows that answer, and books exactly that.

```mermaid
sequenceDiagram
  actor Citizen
  participant Page as Booking page
  participant API
  Citizen->>Page: Picks dates and items
  Page->>API: What does this cost?
  API-->>Page: Quote: rate, periods, fee, total
  Citizen->>Page: Proceed to Payment
  Page->>API: Book this, at the total shown
  API->>API: Work out the price again
  alt Same total
    API-->>Page: Booked, with its stored total
    Page-->>Citizen: Checkout
  else The price changed
    API-->>Page: Not booked, here is the new quote
    Page-->>Citizen: Shows the old and new price
  end
```

Once booked, the price stays with the booking:

```mermaid
flowchart LR
  Q[Quote] --> B[Booking keeps its price]
  B --> P[Payment and invoice]
  B --> R[Refunds]
  B --> F[Foxer payout]
  F --> I[Investor share]
  L[Foxer changes the listing price] --> N[New quotes only]
  B --> C[Changing a booking]
  C -->|What stays| B
  N -->|Only what is added| C
```
