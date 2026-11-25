---
title: Stripe Webhook Booking States Diagrams & Guide
status: active
updated: 2026-11-25
created_by: Luwijiiiiiiii
updated_by: []
---

# Stripe Webhook Booking States: Diagrams & Plain-Language Guide

## Plain-English summary

When someone pays for a booking, Stripe (our card processor) sends FoxPassport a short message: "paid", "declined", "refunded". FoxPassport reads it and updates the booking. Today it handles "paid" well, but it ignores "declined", and it treats a half refund as a full one. We are fixing those, making sure the same message arriving twice does nothing the second time, and testing every case for real.

## User journey

```mermaid
flowchart TD
  A[Citizen books and pays by card] --> B{What did Stripe say?}
  B -- paid --> C[Payment paid, booking confirmed]
  B -- declined --> D[Payment failed, booking still unpaid]
  D --> E[Citizen tries again] --> B
  C --> F{Refund later?}
  F -- part of it --> G[Payment partly refunded]
  F -- all of it --> H[Payment refunded, a person is told if the booking is still on]
```

## How the pieces connect

```mermaid
flowchart LR
  S[Stripe] -- signed message --> A[FoxPassport API]
  A -- already seen? --> L[(Message log)]
  A -- update --> D[(Bookings and payments)]
```

## Privacy and security

Only messages signed with our Stripe secret are accepted. No card details reach FoxPassport; the messages carry ids and amounts.

## Everyday glossary

| Term | Plain meaning |
|---|---|
| Webhook | A message Stripe sends us when something happens to a payment |
| PaymentIntent | One attempt to charge a card for a booking |
| Partial refund | Only part of the money goes back |
| Idempotency log | Our list of messages already handled, so a repeat is ignored |
| Stripe CLI | A Stripe tool that sends test messages |
