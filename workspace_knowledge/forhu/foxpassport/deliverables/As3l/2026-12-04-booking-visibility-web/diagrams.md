---
title: Who can come? (private or public) when booking on the web Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Who can come? (private or public) when booking on the web Visual Diagrams & Plain-Language Guide

## 1. In plain English

When someone books an event on the website, they can choose who may come:

- **Private**, the default: only the people they invite.
- **Public**: anyone on FoxPassport can find the event and join it for free. They give it a name and a description, and say how many open spots strangers can take.

The guests they invite and the open spots together can never be more than the number of people they booked for.

Before a public event can be paid for, the venue owner has to agree. So for a public event, the button reads "Send request" instead of "Proceed to Payment". The booker then waits for the owner's answer on their booking page.

The phone app already works this way. The whole feature stays hidden until the team decides to switch public events on.

## 2. Booking a public event

```mermaid
flowchart LR
  B[Citizen books a package or venue] --> W{Who can come?}
  W -->|Private| P[Proceed to Payment]
  W -->|Public| F[Name, description, open spots]
  F --> R[Send request]
  R --> S{Saved?}
  S -->|Yes| K[Booking page: Public, waiting for the venue owner]
  S -->|No| T[Message: try again. Nothing typed is lost]
  T --> R
```

## 3. Glossary

| Term | Meaning |
|---|---|
| Private | Only the people the booker adds can see and come. |
| Public | Anyone on FoxPassport can find the event and join it. |
| Open spots | Places left for people the booker doesn't know. |
| Room | The booked guests minus the people already on the guest list: the most open spots possible. |
| Agreement | The venue owner saying yes to a public event. Payment waits for it. |
| `PUBLIC_EVENTS` | The setting that switches the whole feature on. It is off until the team agrees. |
