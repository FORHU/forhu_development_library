---
title: Default header on Notifications and booking/checkout — diagrams
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Default header on Notifications and booking/checkout — diagrams

## Plain-language summary

Opening Notifications, or going through a booking or checkout, used to swap the top bar for an old one with different tabs and no menu. Now these pages show the same top bar as the rest of the app: the same tabs, the bell, and the ☰ menu.

## Before and after

```
Before (Notifications, booking, checkout)
┌ FoxPassport   [Explore] [Bookings] [Notifications]          (avatar) ┐

After (same as /republic, /search, /booking)
┌ FoxPassport   Foxers  Map  Republic  Bookings  Passport    🔔  ☰    ┐
```

```mermaid
flowchart LR
  subgraph shared
    H[LandingHeader]
  end
  L[features/landing re-export] --> H
  N[features/notifications] --> H
  B[features/booking] --> H
  A[app pages] --> H
```
