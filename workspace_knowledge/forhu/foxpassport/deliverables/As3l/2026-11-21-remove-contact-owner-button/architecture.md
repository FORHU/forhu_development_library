---
title: Remove Contact Owner button — architecture
created_by: As3l
updated_by: []
updated: 2026-11-21
---

# Remove Contact Owner button: architecture

Issue: [app#364](https://github.com/FORHU/fox-passport-republic-app/issues/364).

## Current state

- `HostBio` in `src/features/venue/components/detail/VenueExtras.tsx` ("Listed by …" under the venue map) renders a **Contact Owner** `<button>` with no `onClick`, link or form. It does nothing.
- The working contact path is **Message Owner** in `src/features/venue/components/detail/BookingWidget.tsx`.

## Change

- Delete the button and its `flex` wrapper from `HostBio`.
- The text column's optional lines (`Joined …`, reviews, description) each carry `mb-4`, and the heading carries `mb-1`. That margin was spacing before the button. Without the button it would leave a gap at the bottom of the section. Add `[&>*:last-child]:mb-0` to the text column so whichever line is last has no bottom margin.

## Collision analysis

- `BookingWidget.tsx`: not touched. Message Owner behaviour is unchanged.
- No test, route, API, cache tag or auth path refers to the button.
- `HouseRules` text "Contact owner for specific rules" in the same file is copy, not a control, and stays.

## Rendering, caching, auth

None affected. Markup-only change in a presentational component.
