---
title: Bookings calendar month grid (app#373) - diagrams
status: active
updated: 2026-11-20
created_by: As3l
updated_by: []
---

# Bookings calendar month grid (app#373) - diagrams

## Plain-language summary

On a wide screen, the calendar on the bookings page showed the whole month in one long row. Weeks ran into each other and the days were squeezed together. It now looks like a normal wall calendar on every screen: seven columns with the day names once at the top, and one row per week. On a computer the calendar sits to the right of the month name and its controls, so it doesn't take up more space. Tapping a day with bookings still jumps to those bookings.

## Before and after

```
Before (desktop):
 S M T W T F S S M T W T F S S M T W T F S S M ...
 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 ...

After (desktop):
 NOVEMBER 2026        < >     Su Mo Tu We Th Fr Sa
 2 days with bookings          1  2  3  4  5  6  7
                               8  9 10 11 12 13 14
 * Cancelled or refunded      15 16 17 18 19 (20)21
                              22 23 24 25 26 27 28
                              29 30
```

## Glossary

| Term | Plain meaning |
| :--- | :--- |
| Month grid | The usual calendar layout: 7 columns (one per weekday), one row per week. |
| Booked day | A day with at least one booking. It has a shaded background and coloured dots, and you can tap it. |
| Breakpoint | The screen width where the layout changes, for example from phone to desktop. |
