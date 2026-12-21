---
title: Exploration — Experience Discovery
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
---

# Design Exploration: Experience Discovery

> **Phase:** Day 4 — Phase 4 (`Planned`)

Explore more intuitive, engaging ways for Citizens to discover Packages, Venues, Places, Free/Public Events, and Providers across Browse, Search, and Map views.

## Web concept (hypothesis)

Keep current Browse, Search, Packages/Events, Venue/Place, and Map destinations. Improve discovery within those pages by making browsing context visible, keeping search/filter state understandable, and showing a useful next step when filters return no results. Do not add or remove routes as part of this concept.

### Candidate interaction sequence

1. Citizen enters an existing discovery route.
2. Page states what is being browsed and exposes search, category, date, and location context where supported.
3. Results show enough information to compare options, including selected date/location context and a clear indication when availability is only confirmed later in reservation.
4. Selecting a result opens its existing detail route; returning to results should preserve useful search context where technically supported.

### Evidence and open questions

- Source/test review found that package browse date can display the selected date without filtering results; current copy indicates availability is confirmed during reservation. Runtime behavior and user comprehension are not verified.
- API availability/conflict regression suites passed 88/88 for the reviewed UX-01/02/09 paths. This confirms covered rules in those suites, not the visual accuracy of every discovery card.
- Validate empty states, filter persistence, result comparison, and map/list transitions in an authorized Web session at desktop and narrow widths.
- Reference-derived ideas remain pending until the Truffle page/screens are confirmed.
