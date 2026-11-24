---
title: Checkout Stripe payment form follows the theme — diagrams
created_by: As3l
updated_by: []
updated: 2026-11-18
---

# Checkout Stripe payment form follows the theme — diagrams

## Plain-language summary

In the Light theme, the card payment box at checkout stayed dark. The card number, expiry, security code and country boxes showed as dark panels on a white page. The box is supplied by Stripe, our payment provider, and it was always told to use its dark style. Now it is told which theme you picked, so it is light in Light mode and dark in Dark mode. If you switch theme while you are on the checkout page, the box changes straight away, and anything you already typed stays. Dark mode looks exactly as before.

## Before and after (Light mode)

```
Before                               After
┌ white page ────────────────┐       ┌ white page ────────────────┐
│ ┌ dark box ──────────────┐ │       │ ┌ white box ─────────────┐ │
│ │ Card number  (light    │ │       │ │ Card number  (dark     │ │
│ │ text on dark)          │ │       │ │ text on white)         │ │
│ └────────────────────────┘ │       │ └────────────────────────┘ │
└────────────────────────────┘       └────────────────────────────┘
```

## Who gets the fix

```mermaid
flowchart LR
  H[One shared colour rule for Stripe] --> V[Venue checkout]
  H --> E[Event checkout]
  H --> I[Asset / service checkout]
```

## Glossary

| Term | Meaning |
|---|---|
| Stripe Payment Element | The card-details box Stripe draws inside our checkout page |
| Appearance | The colours and style we ask Stripe to use for that box |
| Theme | The Light or Dark look picked from ☰ |
