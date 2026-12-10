---
title: Calendar Role Colours Across Web & Mobile (app#526) — Diagrams & Guide
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: []
---

# Calendar Role Colours Across Web & Mobile (app#526) — Diagrams & Guide

## In Plain Words

People who wear more than one hat on FoxPassport (for example, running a venue, supplying gear, and coordinating events) previously saw multiple roles drawn in the exact same colour on their calendar. Now every role has its own unmistakable colour — gold for bookings, coral for hosted events, violet for organizing, blue for venues, and emerald green for supplying — tuned to stay crisp in both dark and light mode, with matching legends on both the website and mobile app.

```mermaid
flowchart LR
  Tokens["Shared Night Out Role Palette (Light & Dark)"]
  Tokens --> Guest["My bookings — Gold (#7A5600 / #FFD76B)"]
  Tokens --> Host["Events I host — Coral (#A8222D / #FFB3B5)"]
  Tokens --> Org["Organizing — Violet (#5B47C9 / #C9BEFF)"]
  Tokens --> Venue["At my venues — Blue (#1F4FBF / #A9C2FF)"]
  Tokens --> Sup["Supplying — Green (#137A4A / #7FE8B4)"]

  Guest & Host & Org & Venue & Sup --> Web["Web CalendarView (legend, month, week/day, agenda, modal)"]
  Guest & Host & Org & Venue & Sup --> Mobile["Mobile CalendarView (legend chips, day dots, cards, sheet)"]
```
