---
title: Date picker — static today marker, opaque popover — architecture
created_by: As3l
updated_by: []
updated: 2026-11-18
---

# Date picker — static today marker, opaque popover — architecture

Task: [date-picker-today-marker](../../../tasks/As3l/date-picker-today-marker.md) · Issue: fox-passport-republic-app#314

## Cause

All in `src/shared/components/ui/DateRangePicker.tsx` (`CompactDatePicker`, the portalled calendar):

- Today's cell was `ring-1 ring-white/70 rounded-full animate-pulse`. The pulse loops forever, has no `motion-reduce` opt-out, and the bright ring competed with the selected (lime) date.
- The panel was `bg-black/95`. Light theme swaps `--color-black` to `#ffffff` (`src/app/globals.css`, `.light` block), so the panel became 95% white and the page behind showed through. It was 95% in dark too, just less visible.
- The popover's one-shot `animate-in fade-in zoom-in-95` had no reduced-motion opt-out. The loading-grid pulse already had `motion-reduce:animate-none`.

## Design

| Part | Before | After |
|---|---|---|
| Today's cell | `ring-1 ring-white/70 rounded-full animate-pulse` | `ring-1 ring-inset ring-white/30 rounded-full` + `aria-current="date"` |
| Panel | `bg-black/95` | `bg-surface shadow-xl` (opaque: `#14161B` dark, `#ffffff` light; same token as `SessionTimeoutModal`) |
| Popover open animation | `animate-in fade-in zoom-in-95 duration-150` | same + `motion-reduce:animate-none` |
| Loading grid | `animate-pulse … motion-reduce:animate-none` | unchanged |

`ring-white/30` becomes ink at 30% in light theme (the white/black swap), so one class works in both themes. The selected cell is a solid `bg-accent` fill, so it stays the clear focus. When today is selected, only the selected style applies (unchanged logic).

## Collision analysis

- Consumers: `features/match/components/MatchConfig.tsx`, `features/booking/components/BookingConfigurationClient.tsx`, `app/booking/_components/VenueBookingClient.tsx`. No props or behaviour change; all get the fix.
- The panel is portalled to `document.body`, so no ancestor `.light [class~="bg-white"]` override reaches it.
- Dark theme: the panel goes from near-black to `#14161B` (the app's standard surface), slightly lighter than before and matching other modals.
- No routing, caching, auth, or API impact.
