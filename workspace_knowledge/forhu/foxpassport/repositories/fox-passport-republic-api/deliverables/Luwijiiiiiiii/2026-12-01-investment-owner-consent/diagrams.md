---
title: Investment owner consent Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-01
created_by: Luwijiiiiiiii
updated_by: []
---

# Investment owner consent Visual Diagrams & Plain-Language Guide

---

## 1. What Is This Feature in Plain English?

Think of a shop owner and an investor. Today an investor can write "I get 10% of this shop's
takings" on a form, and the till starts paying them, without the shop owner ever signing.
After this change the investor's offer waits until the owner signs it. Until then the owner
keeps everything. Offers already in place also wait for the owner's signature.

---

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart TD
  A[Investor offers money to a Venue or Event, asking for a share] --> B[Owner gets a notification]
  B --> C{Owner decides}
  C -->|Accept| D[Investor is told; share starts on the next paid booking]
  C -->|Decline| E[Investor is told; offer is closed]
  C -->|No answer yet| F[Owner keeps 100% of every payout]
```

---

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart LR
  Investor --> Offers[Investment offers]
  Owner[Venue Mayor or Event Owner] -->|accepts or declines| Offers
  Booking[Guest pays for a booking] --> Payouts
  Payouts -->|asks: accepted offers only| Offers
  Payouts --> OwnerMoney[Owner's payout]
  Payouts --> InvestorMoney[Investor's share]
```

---

## 4. Privacy & Access Control (Why Data Is Safe)

```mermaid
flowchart TD
  R[Someone tries to accept an offer] --> Q1{Do they own the Venue or Event it targets?}
  Q1 -->|No| X[Refused]
  Q1 -->|Yes| Q2{Are they the investor who made it?}
  Q2 -->|Yes| X
  Q2 -->|No| OK[Accepted and recorded with their name and the time]
```

---

## 5. Plain-Language Glossary

| Term | Plain English |
| :--- | :--- |
| Revenue share | The part of each payout the investor receives |
| Owner | The Venue's Mayor, or the Event's Owner |
| Accept / consent | The owner's signature on the offer |
| Pending | Offered but not signed; pays nothing |
| Proposal | A formal offer an investor sends; accepting one counts as signing |
