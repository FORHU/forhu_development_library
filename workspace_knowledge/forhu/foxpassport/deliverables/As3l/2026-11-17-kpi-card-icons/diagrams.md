---
title: KPI card icons — diagrams
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# KPI card icons — diagrams

## Plain-language summary

The small pictures in the corner of each summary card on the host dashboard were drawn almost transparent, so they looked switched off. They now appear in full colour on a soft coloured square, and the earnings card shows a money icon instead of a camera.

## Card layout

```
Before                              After
┌───────────────────────────┐       ┌───────────────────────────┐
│ Total Earnings      (▒▒)  │       │ Total Earnings      [ $ ] │
│ ₱12,400             (▒▒)  │       │ ₱12,400                   │
│ ↗ 0% from last month      │       │ ↗ 0% from last month      │
└───────────────────────────┘       └───────────────────────────┘
  ▒ = large camera icon at 20%        [ $ ] = full-colour payments
      opacity (looks disabled)              icon in a 10% tinted badge
```

## Data flow

```mermaid
flowchart LR
  A[KPI_DATA<br/>icon, iconColor, iconBg] --> B[KPICards]
  C[foxerStats] --> B
  B --> D[HostDashboardClient<br/>/creator-dashboard]
```
