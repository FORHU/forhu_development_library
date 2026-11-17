---
title: User menu — one icon per row; remove My Bookings — diagrams
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# User menu — one icon per row; remove My Bookings — diagrams

## Plain-language summary

In the menu that opens from the ☰ button, "Trips" and "My Bookings" had the same suitcase icon, so they looked like the same thing. A few other rows also shared an icon with another row. Now every row has its own icon. "My Bookings" is removed from the menu, because Bookings is already one tap away in the top bar, the phone's bottom bar, and the dashboard menu's "Go to" list.

## Before and after

```
Before                          After
My Dashboards                   My Dashboards
  👥 Foxers                       👥 Foxers
  🪙 Partner Foxer Hub            🤝 Partner Foxer Hub
  🛡 Admin Dashboard              🛡 Admin Dashboard
👤 My Public Passport           🪪 My Public Passport
♡  Wishlists                    ♡  Wishlists
💼 Trips (Soon)                 🧳 Trips (Soon)
💼 My Bookings                  —  removed (Bookings is in the top bar)
📅 Calendar                     📅 Calendar
…                               …
🛡 Verification                 ✅ Verification
🪙 Currency                     🪙 Currency
```

## Where Bookings lives after the change

```mermaid
flowchart LR
  A[Desktop page] --> T[Top bar: Bookings]
  B[Phone] --> N[Bottom nav: Bookings]
  C[Creator dashboard / admin] --> G[☰ menu → Go to → Bookings]
  T & N & G --> P["/booking"]
```
