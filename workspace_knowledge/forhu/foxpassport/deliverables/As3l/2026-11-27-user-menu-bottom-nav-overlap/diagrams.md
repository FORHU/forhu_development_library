---
title: User menu Log out hidden behind the mobile bottom nav Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-11-27
created_by: As3l
updated_by: []
---

# User menu Log out hidden behind the mobile bottom nav Visual Diagrams & Plain-Language Guide

## 1. In plain English

On phones and tablets, the menu that opens from the top-right button was taller than the space it had. Its last item, **Log out**, ended up hidden behind the floating bar at the bottom of the screen. The menu now stops just above that bar, and if it has more items than fit, you scroll inside it.

## 2. Layout before and after

```mermaid
flowchart TB
  subgraph Before
    H1[Header] --> M1[Menu: ... Sync Account]
    M1 --> L1[Log out — hidden under the bottom bar]
    N1[Bottom bar] -.covers.-> L1
  end
  subgraph After
    H2[Header] --> M2[Menu, scrolls: ... Sync Account, Log out]
    M2 --> G2[gap]
    G2 --> N2[Bottom bar]
  end
```
