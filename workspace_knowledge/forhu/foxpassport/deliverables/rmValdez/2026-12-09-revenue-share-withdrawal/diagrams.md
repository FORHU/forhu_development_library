---
title: Revenue share withdrawal (api#630) — diagrams
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: []
---

# Revenue share withdrawal — diagrams

In plain words: a venue or event owner who accepted an investor's share can now end it. The investor keeps earning for 30 more days (for bookings paid before then) and is told twice: when the owner withdraws, and when the share ends. It can't be undone, and money already paid out stays paid.

```mermaid
flowchart LR
  A[Accepted share] -->|Owner clicks Withdraw and confirms| B[Withdrawn: ends in 30 days]
  B -->|Investor notified with end date| B
  B --> C{Booking paid before end?}
  C -->|yes| D[Investor still gets the share]
  C -->|no| E[Owner keeps it all]
  B -->|End date reached, hourly job| F[Investor told it ended]
```
