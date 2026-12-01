---
title: A booking's payment follows its server total (drafted)
status: active
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# A booking's payment follows its server total (drafted)

## Status and resume point

- **State:** planned (issue drafted on 2026-12-01, not created; nothing written)
- **Done so far:**
  - Read in code, not reproduced: the payment amount and currency come from the app and are not compared with the booking's total. Keep details out of public issues, PRs, commits and branch names (eyyannnn, 2026-12-01)
  - Every booking payment found in web and mobile asks for the full total; no deposit screen found (eyyannnn, 2026-12-01)
- **Next steps:**
  1. eyyannnn answers: create the issue as drafted? Pesos everywhere, or does the team decide?
  2. Create the issue (`bug`, assigned to eyyannnn, To-Do), reproduce on a throwaway database with Stripe mocked, then branch on top of `fix/booking-status-rules` (api#556) and scaffold the deliverables.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: none yet
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** none yet
- **Blockers and open questions:** currency is Pending: the API's balance and web use pesos, mobile sends the listing's currency, and gear and services default to USD in the database. Deposits: draft requires the full total unless the team plans them. A wrong amount is refused, compared in centavos.
- **Last verified:** 2026-12-01

## Objective

The server decides what a booking's payment is for and how much it is, for event, venue, gear and service bookings.

## Drafted acceptance criteria

- A payment can be started only by the citizen who made the booking, for a booking that is open and has something left to pay.
- Amount and currency come from the server: the total minus what is paid. A different amount is refused with a clear message.
- An event or venue booking is confirmed only when its payments cover its total, both when the app reports the payment and when Stripe does.
- A payment that doesn't cover the total is recorded and flagged for a person; the booking is not confirmed.
- Starting a payment again reuses the open one. Suppliers' lines are approved only when the booking is confirmed.
- Waiting rules, event checkout, invoices, price differences and refunds work as now.
- Web and mobile flows checked; HTTP and webhook tests for each rule and kind of booking.

## Affected repositories

- `fox-passport-republic-api`
- `fox-passport-republic-mobile`: only if the currency rule changes what it sends (Pending)
