---
title: Stripe webhook acknowledges Checkout payment intents (api#413), diagrams
status: active
updated: 2026-11-20
created_by: Luwijiiiiiiii
updated_by: []
---

# Diagrams and plain-language guide (api#413)

## Plain-English summary

When someone pays, Stripe sends our server a note saying "this payment went through." Some of those notes are about event tickets or sponsorships paid on Stripe's own checkout page, and those payments are already recorded by a different note. Our server tried to match each one to a booking, found nothing, and answered "bad request." Stripe then re-sent the same note for three days and could eventually switch off our notifications. Now the server recognizes these notes, says "got it," and moves on.

**User impact:** nothing visible changes for users. The Stripe Dashboard stops showing failed deliveries, and Stripe no longer risks disabling the endpoint.

## What happens to a payment note

```mermaid
flowchart TD
  A[Stripe: payment went through] --> B{Is it about a booking?}
  B -- Yes --> C[Record the payment and confirm the booking]
  B -- No, checkout page payment --> D[Note it in the log; already recorded elsewhere]
  C --> E[Answer Stripe: OK]
  D --> E
```

## System view

```mermaid
flowchart LR
  Stripe -->|signed note| Gate[Signature check]
  Gate --> Engine[Payment handler]
  Engine -->|booking payments only| DB[(Bookings and payments)]
```

## Security

The check that proves a note really came from Stripe is unchanged. Notes without a booking cause no database reads or writes.

## Glossary

| Term | Plain meaning |
| :--- | :--- |
| Webhook | A note Stripe sends our server when something happens |
| Payment intent | Stripe's record of one attempt to take a payment |
| Checkout | Stripe's own hosted payment page |
| 200 / 400 | "Got it" / "I couldn't handle this" |
