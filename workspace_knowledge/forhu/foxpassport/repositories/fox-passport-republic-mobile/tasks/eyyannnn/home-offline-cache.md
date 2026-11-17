---
title: Cache the last Home view for offline (mobile#108)
status: planned
updated: 2026-11-17
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Cache the last Home view for offline (mobile#108)

## Status and resume point

- **State:** planned, paused by the user ("later"). Nothing built.
- **Done so far:** read Home's data sources (categories, events row and the anywhere row, venues, Foxers, gear and services rows, packages; notifications count and onboarding steps) and the tickets cache (`TicketsCache`: JSON in StorageService, read when the server cannot be reached, offline note). Tickets already work offline; the rest of Home does not. (eyyannnn, 2026-11-17)
- **Plan:** a `CatalogCache` keyed by query (kind, city, limit), saved after a successful short Home read and read when unreachable; categories and packages likewise; not notifications or onboarding. A saved-at note on Home when any row came from the copy; entries older than a few days dropped; sign-out clears it. One PR, about six files plus tests. Unknown to confirm: whether `CatalogItem` already converts to and from JSON.
- **Next steps:** the user decides the scope (Home rows only) and accepts stale content with a note; then build.
- **Working branches:** none yet. Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#108`, board `To-Do`.
- **Blockers and open questions:** the user's go-ahead on the scope.
- **Last verified:** 2026-11-17 (read-only).
