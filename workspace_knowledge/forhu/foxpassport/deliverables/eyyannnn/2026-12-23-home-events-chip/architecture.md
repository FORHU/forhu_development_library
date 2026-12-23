---
title: Home Events chip, architecture
status: done
created_by: eyyannnn
updated_by: []
---

# Architecture

- **API:** `events` joins the feed categories. A post counts for Events when it is about an event made from a public, published package, or when it is about nothing in particular and its author owns such a package (the same owner rule as the other categories). The map adds the public package pins for Events, which it already showed under All.
- **Mobile:** Events is a Home category like the others, so the reels, the map and the shared choice need no new code paths. The free events strip reuses `FreeEventsRow` from `lib/shared/public_events`.
- **Order:** the API must be deployed first; an older API refuses the `events` category.
