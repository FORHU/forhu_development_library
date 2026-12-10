---
title: Event page lists exactly the saved package lines (app#527) - architecture
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Architecture: saved package lines with their status (app#527)

## Principle

The saved package is the authority for what a Citizen can book. The builder's
Preview and the Citizen's event page read the same saved package, through the
same code, with the same status rule.

## Data (no API change)

`GET /event-templates/:id` returns `templateVenues`, `templateServices` and
`templateAssets`. Each line has its item (or `null` while no Supplier holds
it), `matched`, `matchRequestStatus` (`pending`, `accepted`, `secured`,
`declined`, `expired`), `isOptional`, `description` and, for gear, `quantity`.
A replacement reuses the line: a new Supplier resets it to `pending`.

## Web

- `shared/lib/packageStanding.ts` → `lineAnswer(line)`: the one answer rule,
  already used by the Event Foxer's status page. A line not `matched` joined at
  once (accepted); `secured` counts as accepted; an unknown status is `other`.
- `app/event/[eventId]/_hooks/packageContents.ts`:
  - `packageContents(template)`: every saved line → `InclusionItem` with
    `status`: `confirmed` (accepted), `awaiting` (waiting or unknown),
    `toConfirm` (no item, declined or expired: the provider, picture and venue
    city are hidden, and the name is the line's description or "A service" /
    "Gear" / "A venue").
  - `heldVenue(template)`: the first venue line not declined or expired, for
    the header, map and share image.
- `EventInclusions`: "Awaiting confirmation" / "Provider to be confirmed".
- `useEventDetail`: the builder store is no longer read; Preview (`?preview=1`)
  loads the saved draft, which every Preview button saves first.

## Coordination with app#469

The package builder's "what the package contains" view should call
`packageContents` on the saved draft instead of mapping its own store.
