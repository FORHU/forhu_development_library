---
title: Suppliers decline a booked event, Event Foxers edit it Diagrams & Plain-Language Guide
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# Plain-language guide

**Summary.** When someone books an event, the venue and the equipment and service providers in it are booked automatically. Today none of them can back out, and nobody is told if a provider's calendar later clashes with the event. The plan is to let a provider decline, to warn the event organiser when something clashes, and to let the organiser swap a provider or change the date, with the customer agreeing in the event's chat before anything changes. Nothing is built yet: five rules still need a decision, for example how late a provider can back out and what happens if nobody replaces them.

```mermaid
flowchart LR
  A[Event booked] --> B{A provider declines or a clash appears}
  B --> C[Organiser is told]
  C --> D[Organiser proposes a swap or a new date]
  D --> E[Customer agrees]
  E --> F[Change applied, price adjusted]
```

**Glossary.** *Supplier*: a venue owner or a provider of equipment or services. *Event Foxer*: the organiser of the event. *Matched*: a supplier the organiser has already agreed to work with.
