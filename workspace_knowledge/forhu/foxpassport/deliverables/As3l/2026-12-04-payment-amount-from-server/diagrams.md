---
title: Web checkout pays what the booking is due Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Web checkout pays what the booking is due Visual Diagrams & Plain-Language Guide

## 1. In plain English

When someone pays for a booking on the website, the amount now comes from the server, not from the page. If part of a booking is already paid, the booking page shows how much is left, and there's a button to pay the rest. If the payment can't go through (it's already paid, or the price doesn't match), the person sees the server's message as it is.

## 2. Paying a booking

```mermaid
flowchart LR
  C[Citizen opens checkout] --> S[Server works out what's due]
  S -->|amount and currency| P[Checkout shows it and takes the card]
  S -->|refused| M[Server's message is shown]
  P --> F{Did it cover the booking?}
  F -->|yes| OK[Booking confirmed]
  F -->|no| D[Booking page: Left to pay, Pay the rest]
  D --> C
```

## 3. Glossary

| Term | Meaning |
|---|---|
| Due / left to pay | The booking's total less what's already paid. |
| Payment intent | Stripe's record of one payment the citizen is about to make. |
| Half-paid booking | A booking with a payment that didn't cover the total. It stays pending. |
