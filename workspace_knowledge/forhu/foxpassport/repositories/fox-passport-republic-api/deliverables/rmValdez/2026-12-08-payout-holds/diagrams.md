---
title: Payout Holds Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Payout Holds Visual Diagrams & Plain-Language Guide

## 1. What Is This Feature in Plain English?

If something about a payment looks like fraud or breaks the rules, an admin can press "pause" on the money going out to someone. The money they've earned stays recorded exactly as it was; it just isn't sent until the admin lifts the pause. It can't pull back money that has already started on its way.

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart LR
  A[Admin sees a concern] --> B[Pause one payout or the whole account, with a reason]
  B --> C[Payee sees "On hold" on that payout]
  C --> D[Admin lifts the pause]
  D --> E[Payout is sent once]
```

## 3. High-Level System Architecture (How The Pieces Fit Together)

A list of pauses sits beside the payouts. Before any money is sent, the system checks that list.

## 4. Privacy & Access Control (Why Data Is Safe)

Only full administrators can pause or release. The payee is told a payout is on hold, never why.

## 5. Plain-Language Glossary

| Term | Meaning |
|---|---|
| Payout | Money FoxPassport sends a Foxer or investor for their share |
| Hold | A pause on sending a payout, with a reason only admins see |
| Release | Lifting the pause so the payout is sent |

## 6. Decisions (approved by rmValdez, 2026-12-08: options 1 as recommended, 2 no notification, 3 any authorized admin)

1. **Separate hold table (recommended) vs. a new `held` payout status.** The table leaves payout rows untouched and keeps a full history of holds; a status would be simpler to query but rewrites the payout row.
2. **Tell the payee?** Recommended: show "On hold" on the payout only, no notification. Alternative: a notification saying a payout is paused, contact support (never the reason).
3. **Who can release?** Recommended: any admin, recorded in the audit. Alternative: only the admin who placed it.
