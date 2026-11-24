---
title: Standardize the Take a Tour option — diagrams
status: active
updated: 2026-11-21
created_by: As3l
updated_by: []
---

# Standardize the Take a Tour option — diagrams

## In plain words

At the moment, only the Passport page has a guided tour, and the link that replays it is small and easy to miss. After this change, each of the five main pages (Foxers, Map, Republic, Bookings and Passport) has its own short tour. The button that replays it always sits in the same place: a flag icon in the top bar, next to the notification bell. The tour plays by itself the first time a signed-in person opens each page. After that, the flag button plays it again.

## How the button finds the right tour

```mermaid
flowchart LR
  P[Page opens] --> T["ProductTour mounts<br/>(registers its key)"]
  T --> S[(Current tour key)]
  S --> B["Top-bar flag button<br/>(shown only if a key is set)"]
  B -- click --> R["startTour(key)"]
  R --> T
  T -- first visit, signed in --> A[Plays once on its own]
```

## Where it sits

```
[Fox] FoxPassport   Foxers  Map  Republic  Bookings  Passport   (flag) (bell) (menu)
                                                                  ^ Take the tour
```
