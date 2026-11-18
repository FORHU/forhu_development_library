---
title: Stripe payout setup Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-11-16
created_by: Luwijiiiiiiii
updated_by: []
---

# Stripe payout setup Visual Diagrams & Plain-Language Guide

Companion to [architecture.md](architecture.md) for product owners, QA and anyone new to payments.

---

## 1. What Is This Feature in Plain English?

FoxPassport works like a ticket office that holds the client's money until the Event is over, then pays each Foxer their share. The pricing and the "hold, then pay" rules already exist. This work fixes the pipes that carry the money out:

- **The office didn't hear when a Foxer finished setting up their bank details,** so it kept thinking nobody could be paid. Now it listens on the right channel.
- **Payments could bounce if the client's money hadn't fully arrived yet.** Now each payment to a Foxer is tied to the client's own payment, so it waits for that money instead of bouncing.
- **A bounced payment was forgotten.** Now it's marked with the reason, tried again automatically when the Foxer finishes setup, and an admin can retry it by hand.
- **Retrying must never pay someone twice.** Each payment carries a unique tag; before retrying we check whether the first try actually went through.
- **When a client disputes the charge with their bank (a chargeback),** it's now recorded and shown to admins.

Nobody's amounts change. Foxers, EventFoxers and clients see no new screens in this step.

---

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart TD
  A[Client pays for the Event] --> B[FoxPassport holds the money]
  B --> C[Event happens, booking marked completed]
  C --> D{Has the Foxer finished Stripe setup?}
  D -- yes --> E[Foxer is paid from the client's payment]
  D -- no --> F[Payout waits as 'failed: not set up']
  F --> G[Foxer finishes Stripe setup]
  G --> H[Payout is retried automatically]
  H --> E
  E --> I[Foxer sees it as paid in Earnings]
  C -.-> J{Stripe error?}
  J -- yes --> K[Admin sees it in the failed payouts list and retries]
  K --> E
```

---

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart LR
  Client[Client app] -->|pays| Stripe[(Stripe)]
  Stripe -->|"payment done, chargebacks"| API[FoxPassport API]
  Stripe -->|"a Foxer finished setup"| API
  API -->|"send each Foxer their share"| Stripe
  Stripe -->|bank payout| Foxer[Foxer's bank]
  Admin[Admin] -->|"see failed payouts, retry, see chargebacks"| API
  API --- Ledger[(Payout & dispute records)]
```

---

## 4. Privacy & Access Control (Why Data Is Safe)

```mermaid
flowchart TD
  M[Message claiming to be from Stripe] --> V{Signed with one of our two Stripe secrets?}
  V -- no --> R[Rejected]
  V -- yes --> P[Processed once, even if Stripe sends it again]
  U[Someone opens the admin payout screens] --> Q{Has the admin payment permission?}
  Q -- no --> X[Refused]
  Q -- yes --> Y[Can list and retry; cannot change amounts or who gets paid]
```

---

## 5. Plain-Language Glossary

| Term | Plain meaning |
|---|---|
| Stripe Connect / Express account | The Foxer's own Stripe account where their earnings land before going to their bank |
| Onboarding | The Foxer filling in their ID and bank details on Stripe's page |
| Webhook | Stripe calling FoxPassport to say "this just happened" |
| Connect webhook | The separate line Stripe uses for news about Foxers' accounts |
| Transfer | Moving a Foxer's share from FoxPassport's Stripe balance to theirs |
| `source_transaction` | Tying a transfer to the client's payment, so it waits for that money |
| Idempotency key | A unique tag so the same transfer can't happen twice |
| Chargeback / dispute | The client asking their bank to take the money back |
| Payout `failed` | Not paid yet; now always with a reason and a way to retry |
