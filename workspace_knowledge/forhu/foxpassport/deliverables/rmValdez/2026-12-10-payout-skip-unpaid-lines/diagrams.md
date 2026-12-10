---
title: Event payouts skip declined and replaced lines (api#660) - diagrams
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Diagrams: event payouts skip declined and replaced lines

## In plain words

When an event is finished, FoxPassport pays each provider who took part.
Before this fix, a provider who said no, or who was swapped for someone else,
was still paid, and so was the person who replaced them: the platform paid
twice for one job. Now only providers whose part the customer is actually
paying for are paid.

```mermaid
flowchart LR
  E[Event completed] --> L{Each provider's line}
  L -->|agreed or still in progress| P[Paid, as before]
  L -->|declined| X[Not paid]
  L -->|replaced| X
  L -->|replacement| P
```
