---
title: Token perks Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-11-18
created_by: eyyannnn
updated_by: []
---

# Token perks, in plain words

## What this is

Think of Tokens as arcade tickets. Today you can swap them for discounts. Perks let you swap them for something real at an event or venue: a free welcome drink, a starter, a bring-a-friend pass. The host, the venue or FoxPassport puts a perk on the shelf, a citizen buys it with Tokens, and staff at the door check a code on the citizen's phone and hand over the perk. Nothing here is built yet; this is the plan from the design.

## What a citizen sees

```mermaid
flowchart TD
  A["Open Rewards, Perks tab"] --> B["Pick a perk"]
  B --> C["Choose which booking it is for"]
  C --> D["Confirm: use 500 Tokens?"]
  D --> E["A code appears, changing every 30 seconds"]
  E --> F["Show it to staff at the door"]
  F --> G["Staff mark it used. Done."]
  E -.->|"never used for 30 days"| H["Tokens come back"]
  C -.->|"booking cancelled"| H
```

## What a host and venue staff see

```mermaid
flowchart LR
  Host["Host: add a perk, say what it is, what it is worth, how many"] --> Shelf["Perk appears for people booked on that event"]
  Shelf --> Citizen["Citizen buys it with Tokens"]
  Citizen --> Staff["Venue staff scan the code"]
  Staff --> Ok["Valid: give it, mark used"]
  Staff --> Used["Already used: do not give it"]
```

## Why a code that changes

A normal QR code can be screenshotted and shared. This one changes every 30 seconds and can only be marked used once, so a copy is useless and nobody can use the same perk twice.

## Who pays

The host or venue pays for their own perks, not the platform fee. If a host cancels the event or takes a perk down, everyone who bought it gets their Tokens back. FoxPassport's own perks (like early access) are paid for by FoxPassport, so each has a monthly limit per person.

## Glossary

| Word | Meaning |
|---|---|
| Perk | Something real you get with Tokens, not a discount. |
| Token | The points currency already in the app. 5 Tokens is about 1 peso. |
| Redeem | Spend Tokens to get a perk and its code. |
| Live code | The code that changes every 30 seconds. |
| Mark as used | Staff confirm they gave the perk; it can never work again. |
| Returned | Tokens given back when a perk expires unused or the booking or event is cancelled. |
