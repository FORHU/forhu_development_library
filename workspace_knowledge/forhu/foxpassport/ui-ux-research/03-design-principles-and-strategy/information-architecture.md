---
title: FoxPassport Information Architecture Principles
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
---

# Information Architecture

> **Phase:** Day 3 — Phase 3 (`Planned`)

Defines how FoxPassport organizes Experiences (Packages), Venues, Places, Providers, Saved Collections, Bookings, Republic Feed, and Passport so Citizens immediately understand where things live.

## Web model (proposal)

Treat these as user-facing concepts with clear relationships, while keeping current Web destinations intact:

- **Discover:** Packages/experiences, events, venues, places, and providers. Search and map are ways to explore these objects, not separate product concepts.
- **Evaluate:** A detail page should help a Citizen understand what is offered, who provides it, where it happens, availability, and the next valid action.
- **Save:** Saved items and collections should retain each item's type and source context so Citizens can return without ambiguity.
- **Book:** Booking, match requests/quotations, payment, and booking status should read as stages in one journey. Clearly distinguish a request, a confirmed booking, and payment awaiting resolution.
- **Participate:** Republic community content and Passport/rewards are ongoing engagement areas, separate from transactional booking tasks.

This is a concept map, not a proposal to rename routes or reorganize current navigation. Exact labels, grouping, and hierarchy require route-by-route Web review and owner confirmation.

## Validation needed

- Map existing Web routes and page labels to these concepts; flag mismatches without creating routes.
- Confirm whether collections are represented as favorites/wishlists in current Web behavior.
- Confirm account/role boundaries for Foxer tools and Citizen destinations.
- Reference-product comparison remains pending until Truffle materials are confirmed.
