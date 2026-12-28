---
title: A package request keeps the price the customer was shown, diagrams
status: in progress
created_by: eyyannnn
updated_by: []
---

# In plain words

A customer asks for a package and is shown a price. If the price goes up before they pay, the app must stop and show the new price first. That safety check needs the price to have been saved. It was saved when the customer asked, but not when the package was too cheap to price at that moment. Now it is also saved when the Event Foxer accepts and the customer is told the price.

```mermaid
flowchart LR
  A[Customer asks] --> B{Priced now?}
  B -- yes --> C[Price saved]
  B -- no --> D[Foxer reprices and accepts]
  D --> C2[Price saved on accept - new]
  C --> E[Customer pays]
  C2 --> E
  E --> F{Price went up?}
  F -- yes --> G[Stop, show the new price]
  F -- no --> H[Booked]
```
