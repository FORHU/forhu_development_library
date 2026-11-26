---
title: Provider categories: main categories with subcategories (architecture)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Provider main categories with subcategories (api#503)

## Design

- Catalog tree: `listing` → main category (`categories.isGroup = true`) → subcategory. Nothing deeper. Venue categories stay directly under `listing`.
- `categories.retiredAt`: no longer offered for new picks; still valid for Providers who hold it (`ProviderSpecialtySvc.check(..., alreadyHeld)`) and still named on profiles.
- Migration `20261127100000_provider_category_groups` (additive): two columns; 9 main categories; existing specialties moved under them (slugs unchanged, three renamed: decorations → Event styling, furnitures → Tables & chairs, design → Invitations & signage; mc → MC & host; service_staff → Waiters & service staff); 27 new subcategories; equipment and entertainment retired. Mix is a venue type, untouched.
- `GET /categories/provider-specialties`: each entry adds `group: {slug, name, icon} | null`; sorted by main category then name, ungrouped last; retired left out. Existing `slug`/`name` unchanged, so older clients keep working.
- `GET /categories/provider-groups` (new, public): the main categories.
- Approving a suggestion takes optional `group` (main category slug); without it the specialty goes under `listing`, listed ungrouped.
- Catalog writes: parent is a root or a main category under `listing`; a main category only under `listing`; a row with children can't go under a main category.
- Browse list (`GET /categories`): `group` is still the root (`event` | `listing`); adds `isGroup` and `retired`. Main categories have no listings, so the public list (in-use only) doesn't show them.

## Collisions and follow-ups

- Listing forms still validate service categories against the `ServiceCategory` enum, so a Provider approved for a new subcategory (Photo booth, Tents...) can't yet list under it: separate task.
- Mobile and web grouped picker; admin web: pick a main category when approving a suggestion.
- The list needs team agreement (rmValdez, As3l, yzaBellaSP).
