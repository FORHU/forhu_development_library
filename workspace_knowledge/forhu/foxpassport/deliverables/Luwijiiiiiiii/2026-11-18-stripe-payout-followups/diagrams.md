---
title: Stripe payout follow-ups Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-11-18
created_by: Luwijiiiiiiii
updated_by: []
---

# Stripe payout follow-ups: Diagrams & Plain-Language Guide

## 1. Plain-English Summary

When a client pays for a booking, FoxPassport holds the money and later sends each Foxer their share through Stripe. Last week's work made that safe. This work closes the last gaps:

- **No "send ₱0" attempts.** Some bookings produce a share of ₱0. Stripe refuses those, and they used to pile up in the admin's problem list. Now they're never created.
- **No paying a cancelled booking.** If a booking was cancelled at the exact moment its payout was being sent, the money could still go out. Now the payout is pulled back automatically.
- **Ready for the live Stripe account.** New Stripe accounts only accept the newer way of signing up Foxers ("Accounts v2"). Sign-up now uses it.
- **Admins can see and fix problems.** The admin console gets a Payouts page (payouts that didn't go through, with a Retry button) and a Chargebacks page (clients disputing a charge with their bank, with the deadline to respond).
- **Foxers can set up payouts on their phone.** Before, the app sent them to the website, where they usually weren't signed in.

## 2. User Journey: setting up payouts on the phone

```mermaid
flowchart TD
  A["Foxer opens Earnings"] --> B{"Payouts set up?"}
  B -- "Yes" --> C["Green 'Ready' card"]
  B -- "No" --> D["Taps 'Set up payouts'"]
  D --> E["Stripe's secure form opens inside the app"]
  E --> F["Enters bank and ID details"]
  F --> G["Closes the form, back in the app"]
  G --> H["App checks again: card shows 'Ready' once Stripe confirms"]
```

## 3. How the pieces connect

```mermaid
flowchart LR
  Phone["Mobile app"] --> API["FoxPassport server"]
  Web["Admin console (web)"] --> API
  API --> Stripe["Stripe"]
  Stripe -- "Foxer finished sign-up" --> API
  API --> DB[("Payout records")]
```

## 4. Safety: who can do what

```mermaid
flowchart TD
  R["Request"] --> S{"Signed in?"}
  S -- "No" --> X["Refused"]
  S -- "Yes" --> P{"Has the permission?"}
  P -- "Retry payout: payments manager" --> OK1["Allowed and logged"]
  P -- "See chargebacks: dispute resolver" --> OK2["Allowed"]
  P -- "Set up payouts: Foxer roles, own account only" --> OK3["Allowed"]
  P -- "No" --> X
```

## 5. Everyday Glossary

| Term | Plain English |
| --- | --- |
| Payout | A Foxer's share of a booking, sent from FoxPassport's Stripe balance to theirs |
| Transfer | Stripe's word for sending that money |
| Reversal | Pulling a transfer back |
| Onboarding | The Foxer giving Stripe their bank and ID details so they can be paid |
| Accounts v2 | Stripe's newer way of creating those Foxer accounts; new Stripe accounts require it |
| Chargeback | A client asks their bank to undo a card payment; FoxPassport has a deadline to answer |
| Not onboarded | The payout waits until the Foxer finishes onboarding, then goes out on its own |
