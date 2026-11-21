---
title: End date no longer overwrites the start date (app#365) — architecture
status: active
updated: 2026-11-21
created_by: As3l
updated_by: []
---

# End date no longer overwrites the start date (app#365) — architecture

## How it works today

`src/shared/components/ui/DateRangePicker.tsx` renders two text inputs, Start and End, each with a calendar icon, plus one popup calendar (`CompactDatePicker`). It is used by venue booking (`app/booking/_components/VenueBookingClient.tsx`), `features/booking/components/BookingConfigurationClient.tsx` and `features/match/components/MatchConfig.tsx`.

Four defects:

1. **The calendar doesn't know which field opened it.** Both icons call the same `openCalendar`. `handleClick` guesses the target from state:
   - start and end both set → any click resets the **start** and clears the end;
   - start set, end empty, clicked day earlier than the start → it becomes the new **start**.

   So picking from the End calendar can change the start, which is the reported bug.
2. **One-day shift on blur.** `parseDisplay` uses `toISOString()`, which is UTC. In UTC+8, leaving the Start input that shows "Nov 29, 2026" stores `2026-11-28`.
3. **Typed end before start isn't rejected.** It is passed to the parent. `VenueBookingClient` then silently sets end = start.
4. **"Today" is the UTC date**, so before 8 am in the Philippines, yesterday can still be picked.

## Change (app only, one shared component)

- `DateRangePicker` tracks `activeField: "start" | "end"`. Each icon opens the calendar for its own field, and the calendar opens on that field's month.
- Start mode: sets the start. Clears the end only if it now falls before the start or the range crosses an unavailable day. Then switches to End mode, and the popup stays open.
- End mode: never calls `onStartChange`. Days before the start are disabled. With no start yet, it sets only the end and switches to Start mode.
- `parseDisplay` builds `YYYY-MM-DD` from local date parts. A typed end before the start reverts and isn't sent. A typed start after the end clears the end.
- `todayStr` is built from local date parts.
- Clicking a day never closes the calendar, so the range stays visible and can be adjusted. It closes with a **Done** button, **Escape**, or a click outside (requested by As3l, 2026-11-21).

## Collisions and integration

- PR #342 (today marker, app#314) touched the same file. It merged to `staging` on 2026-11-18, and this branch starts after it.
- The props API is unchanged, so the three consumers need no edits. `VenueBookingClient`'s end < start snap stays as a safety net.
- No API, caching or auth impact.
