---
title: Photo carry-over and outlines, architecture
status: in progress
created_by: eyyannnn
updated_by: []
---

# Architecture

- **Carry-over:** `ListingHero` wraps the photo on the card and on the page with `Hero(tag: listingPhotoTag(item))`. A per-route registry (an `Expando` keyed by `ModalRoute`) lets only the first copy of a tag on a screen be a `Hero`, so a listing shown twice never causes a duplicate-tag error.
- **Landing:** venue and event pages show `DetailLoading(item: ...)` while they load, with the same `ListingHero` photo, so the photo lands on a photo rather than a spinner.
- **Outlines:** built on the existing `SkeletonPulse` and `SkeletonBox`; no new animation code.
- **Collisions:** item pages also changed by #769, #770, #781, #784 (different parts).
