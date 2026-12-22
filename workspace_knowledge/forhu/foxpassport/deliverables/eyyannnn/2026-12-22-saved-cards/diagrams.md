---
title: Saved cards, diagrams
status: in progress
created_by: eyyannnn
updated_by: []
---

# In plain words

```mermaid
flowchart LR
  A[Pay] --> B{Saved card?}
  B -- yes --> C[Pick it and pay, no typing]
  B -- no --> D[Type the card]
  D --> E{Save this card for next time?}
  E -- ticked --> F[Stripe keeps the card for this person]
  E -- not ticked --> G[Paid, nothing kept]
  F --> H[Next time it is listed at Pay and in the wallet]
```

Stripe keeps the card itself; FoxPassport only remembers which Stripe customer belongs to which person, and shows the card's brand, last 4 digits and expiry.
