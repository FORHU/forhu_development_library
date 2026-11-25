---
title: Listings take the Provider subcategories (architecture)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Listings take the Provider subcategories (api#506, mobile#524)

## API (PR api#507, stacked on api#505)

- `AssetCategory` +9 (lighting, led_screens, stage_truss, special_effects, tents, linens_tableware, generators_power, backdrops_props, gowns_suits); `ServiceCategory` +18 (photo_booth ... guest_shuttles). Migration `20261127110000_listing_subcategories`: `ADD VALUE IF NOT EXISTS` only.
- Create and edit validate with `Object.values(enum)`, so they accept the new values with no other change; a value of the other kind is still refused.
- Performers: solo_performer, dancers, kids_entertainers.
- `provider-specialties` adds `listingKind` (`asset` | `service` | null), from enum membership; a newly approved suggestion has none until it is added to an enum.
- Fees: no rule for the new category, so the item-type rule applies.

## Mobile (PR mobile#525, stacked on mobile#523)

- `ProviderSpecialty.listingKind`, `fullName`; `listingCategoryOptions` (catalog subcategories of the kind, then `other`; fixed lists for an API without `listingKind`; existing category kept).
- Listing studio dropdown labelled "Main category · Subcategory".

## Order

api#505 → api#507; mobile#523 → mobile#525. Either app PR works without its API PR (fixed lists).
