---
title: Bookings calendar month grid (app#373) - architecture
status: active
updated: 2026-11-20
created_by: As3l
updated_by: []
---

# Bookings calendar month grid (app#373) - architecture

## How it works today

- The bookings list (`BookingListClient.tsx`) shows `MonthStrip` above the agenda. It is the only place that uses it.
- `MonthStrip.tsx` draws two layouts:
  - `lg` and wider: every day of the month in one row (`grid-flow-col auto-cols-fr`), with a weekday letter over each day. The letters repeat as "S M T W T F S" with no break between weeks, which is the issue in the screenshot. At 1024px each of the 28-31 columns is about 29px wide, so the number chip (`min-w-7`), the booked-day pill and the today chip are cramped.
  - Below `lg`: a 7-column month grid with the weekday header shown once and leading blank cells.
- Booked days are buttons that call `onPick(ids)`. The parent uses this to jump the agenda to that day. Empty days are plain spans.

## Change (app only, `MonthStrip.tsx`)

- Remove the strip. Use the 7-column month grid on every screen size.
- At `lg` the card becomes two columns: on the left the title, booked-days count, month controls and legend; on the right the grid, capped at 26rem. Below `lg` these stack as they do today.
- All day cells, booked or not, use one fixed-height base (`h-14`), so rows and columns line up. Day buttons get a visible keyboard focus outline.
- Props, `onPick`, aria labels, `statusInk.ts` helpers and the legend content stay the same.

## Collisions and integration

- No open app PRs touch `src/features/booking/components/` (checked 2026-11-20).
- **Auth and caching:** no change. This is a client-only layout change.

```mermaid
flowchart LR
  L[BookingListClient] --> M[MonthStrip]
  M --> H["Header: month, count, prev / This month / next"]
  M --> G["7-column grid: weekday header + day cells"]
  M --> K["Legend + note"]
  G -- "booked day click" --> P["onPick(ids) -> agenda jumps"]
```
