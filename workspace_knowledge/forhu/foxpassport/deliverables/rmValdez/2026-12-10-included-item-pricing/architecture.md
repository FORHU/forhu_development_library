---
title: Included items have no price and are never add-ons (api#494) - architecture
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Architecture: included items vs add-ons (api#494, api#495, api#496)

## Where the data lives

The venue builder (web Venue Studio, create and edit) keeps two lists in
`useVenueBuilderStore`: `includedItems` ("Standard Features") and `addonItems`
("Monetized Add-ons"). Both are sent to the API inside
`operatingHours.studioResources` (free-form JSON), and their names also fill the
venue's category arrays (`spaceType`, `amenities`, `techAv`, `staffing`).

No server code reads `studioResources` prices: no booking or checkout charges a
venue add-on today. The rule protects the data so a later add-on charge can't
double-charge an Included item.

Mobile does not send `studioResources`, so only the web is affected.

## Rules

1. An Included item's price is 0.
2. An item is in one list only. "Same item" means the same `id`, or the same
   name (trimmed, case ignored).

## Web (api#495)

- `addIncludedItem` stores the item with `value: 0` and removes it from the add-ons.
- `addAddonItem` removes it from the Included list (the host can price it again).
- `updateIncludedItem` always keeps `value: 0`.
- `FeatureDropZone` hides the price input for Included items and shows "Included".
- Editing an older venue: hydration goes through the same store actions, so a
  stored price on an Included item is cleared on load and the next save passes
  the API rule.

## API (api#496)

`venue.controller.ts` validates `operatingHours` with `operatingHoursJoi()` on
create and update: a non-zero `value` on an Included item, or an item in both
lists, is refused with 400 and a message naming the item. `operatingHours`
without `studioResources` is unchanged. Rejecting (rather than silently
stripping) was chosen so a client bug shows up instead of being hidden.

## Collisions

- Another session works on `fix/draft-no-price` in the shared app clone; this
  task uses separate worktrees (`_wt-app-included`, `_wt-api-included`).
