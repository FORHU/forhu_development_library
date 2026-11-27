---
title: Closed days in venue creation, architecture
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Closed days in venue creation: architecture (mobile#506)

- `VenueDraft.closedDays`, sent as `blockedDates` only when chosen, so an update never replaces a venue's own closed days.
- Saved venue: `SpacesRepository.venueDays` reads `/venues/:id/unavailable-dates` (`dates` minus `blockedDates` = booked). `toggleDay` calls `blockDay`/`unblockDay` at once, optimistically, and reverts on failure (`daysFailed`).
- `StudioStep.availability` with `_AvailabilityStep`: a month grid (first weekday from `MaterialLocalizations`), `Key('day-YYYY-MM-DD')`, past and booked days not tappable.
- Not done: weekly opening days, hours and time slots. The API's `operatingHours` is used by the web for included items, and booking doesn't check hours.
- Collisions: merges cleanly with #546 to #550; the tests sit apart from #548's.
