---
title: Date picker — static today marker, opaque popover — diagrams
created_by: As3l
updated_by: []
updated: 2026-11-18
---

# Date picker — static today marker, opaque popover — diagrams

## Plain-language summary

In the calendar that opens from a Start or End date field, today's date had a circle that blinked all the time. It looked like something was loading and pulled the eye away from the date you picked. Now today has a faint, still circle, and your picked date (the green one) is the one that stands out. In the light theme the calendar was also slightly see-through, so words from the page behind showed through it. It is now solid in both themes. If you turn on "reduce motion" on your device, the calendar no longer animates when it opens.

## Before and after

```
Before                                After
 15  (16)  17  18  19 [20]  21        15  (16)  17  18  19 [20]  21
      ^ blinks forever                     ^ faint, still
 panel 95% opaque: page text          panel fully opaque
 shows through in light theme
```

## Who gets the fix

```mermaid
flowchart LR
  P[Shared DateRangePicker] --> M[Match: The Logistics]
  P --> B[Booking configuration]
  P --> V[Venue booking]
```
