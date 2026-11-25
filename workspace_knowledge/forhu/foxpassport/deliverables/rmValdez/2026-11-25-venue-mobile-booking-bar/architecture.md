---
title: Architecture - One booking bar on the venue page on phones (app#424)
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: []
---

# Architecture: One booking bar on the venue page on phones (app#424)

## Current state

Below `lg`, `VenueDetailClient` rendered two fixed booking bars that overlapped: a floating one (2026-07-27) and the full-width footer (2026-08-26).

## Change

The floating bar is removed. The footer already has the price, rating, Custom Experience and Book Now.

## Collision analysis

- Desktop unchanged. No API or caching change.
- The floating bar was hidden for a price of 0; the footer already showed then, and still does.
