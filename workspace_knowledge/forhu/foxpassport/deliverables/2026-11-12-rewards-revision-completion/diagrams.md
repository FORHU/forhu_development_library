---
title: Rewards Revision Completion Plain-Language Guide
status: active
updated: 2026-11-12
created_by: eyyannnn
updated_by: []
---

# Rewards Revision Completion: Plain-Language Guide

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/2026-11-12-rewards-revision-completion/diagrams.md`.
For anyone who is not reading the code. The wider guide is [2026-11-11-rewards-revision/diagrams.md](../2026-11-11-rewards-revision/diagrams.md).

## 1. In plain English

Think of a coffee shop loyalty card. The old FoxPassport had levels and ranks, like a gym with belts. We are replacing that with something simpler: **Tokens** you earn for doing things, like stamps you can spend, and **Paws** that show how well a Foxer is rated, like stars on a restaurant. Most of it is already built. This week we finish the last parts, check that everything really works on a phone, and fix what we find.

## 2. What a citizen sees

```mermaid
flowchart LR
  A[Open the app] --> B[Do something: book, verify, log in daily]
  B --> C[Progress bar on Milestones]
  C --> D{Step reached?}
  D -- No --> B
  D -- Yes --> E[Tap Claim]
  E --> F[Tokens added to Wallet]
  F --> G[Spend Tokens on a voucher]
```

## 3. How the pieces connect

```mermaid
flowchart LR
  P[Phone app] --> G[Server: checks who you are]
  G --> E[Rewards engine]
  E --> L[(Token ledger)]
  AD[Admin settings] --> E
  AD --> LOG[(Change log)]
```

## 4. Why nobody can claim twice

```mermaid
flowchart TD
  C[Tap Claim] --> Q{Already claimed?}
  Q -- Yes --> N[Nothing is paid]
  Q -- No --> R{Step reached?}
  R -- No --> N
  R -- Yes --> Y[Pay Tokens once and mark claimed]
```

## 5. The week at a glance

| Day | Goal |
|---|---|
| Mon 16 | Merge the missing catalog change, finish the Foxer card, close Stage 1 |
| Tue 17 to Wed 18 | Build milestones, challenges and badges on the server |
| Wed 18 to Thu 19 | Build their screens; admin settings |
| Thu 19 to Fri 20 | Try everything on a phone, fix, hand over for review |

## 6. Glossary

| Word | Meaning |
|---|---|
| Token | The reward points a citizen earns and spends (was Coins) |
| Paws | A Foxer's rating, shown as five paws |
| Milestone | A goal with steps at 1, 5, 10, 25 and 50 |
| Challenge | A shorter goal that pays Tokens when done |
| Claim | Tapping to collect a reward you have earned |
| Ledger | The permanent record of every Token earned or spent |
| Staging | The shared test version of the app before it goes live |
