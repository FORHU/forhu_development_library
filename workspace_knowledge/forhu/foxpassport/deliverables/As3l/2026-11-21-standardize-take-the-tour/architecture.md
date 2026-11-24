---
title: Standardize the Take a Tour option — architecture
status: active
updated: 2026-11-21
created_by: As3l
updated_by: []
---

# Standardize the Take a Tour option — architecture

Issue: [`fox-passport-republic-app#366`](https://github.com/FORHU/fox-passport-republic-app/issues/366). Repository: `fox-passport-republic-app`. Branch: `feat/standardize-take-the-tour`.

## Starting point

- One tour engine already exists: `src/shared/components/ui/ProductTour.tsx`. It provides:
  - `ProductTour`: a spotlight walkthrough that plays once on the first visit, for signed-in users only. The "seen" flag is stored in localStorage per user and per tour key. A bottom bar holds Skip, Back and Next, and Esc and the arrow keys work. It has a phone layout, and it skips any step whose `data-tour` target is not visible.
  - `TourReplayButton`: a small text link that calls `startTour(key)`.
- Of the five top-nav pages, only Passport (`/user`) has a tour, and its replay link sits inside the welcome card. Foxers (`/search`), Map (`/venues/map`), Republic (`/republic`) and Bookings (`/booking`) have no tour.
- All five pages render the shared top bar, `src/shared/components/layout/LandingHeader.tsx`.

## Design

1. **Mounted-tour store** (in `ProductTour.tsx`):
   - A module-level `mountedKey` plus listeners, read through `useMountedTourKey()` (`useSyncExternalStore`, server snapshot `null`).
   - `ProductTour` sets its key on mount and clears it on unmount, but only while the key is still its own.
2. **`TourHeaderButton`** (in `ProductTour.tsx`):
   - A round icon button. It uses the `tour` icon, has `aria-label` and `title` set to "Take the tour", and matches the size of the bell.
   - Clicking it calls `startTour(mountedKey)`.
   - It renders nothing when no tour is mounted.
3. **Header placement:** `LandingHeader` renders `<TourHeaderButton />` before `<NotificationBell />`, inside the signed-in group.
   - Result: the button sits in the same place on every page, on desktop and mobile.
   - It only appears on pages that mount a tour.
   - Signed-out visitors never see it, which matches the decision that tours are for signed-in users only.
4. **Page tours:** each page gets a colocated steps file, `data-tour` markers and one `<ProductTour>`.
   - A step can target an element that exists twice, once for phones and once for desktop. Both copies get the same marker, and the engine picks the visible one.

| Page | Tour key | Steps file |
|---|---|---|
| Passport | `citizen-dashboard` (unchanged) | inline in `app/user/_components/UserDashboardClient.tsx` |
| Foxers | `foxers` | `app/search/_components/foxersTour.ts` |
| Map | `venues-map` | `features/venue/components/mapTour.ts` |
| Republic | `republic` | `app/republic/republicTour.ts` |
| Bookings | `bookings` | `features/booking/components/bookingsTour.ts` |

On Passport, the replay link inside the welcome card is removed, and the last step now points people to the button in the top bar.

## Collision analysis

- PR [app#387](https://github.com/FORHU/fox-passport-republic-app/pull/387), listing-card contrast, is open and touches the card markup in `VenuesMapPageClient.tsx` and in `/search`. This task only adds `data-tour` attributes and one component mount, so any conflicts should be small and in different lines.
- The creator dashboard keeps its own `TourReplayButton`. It does not use `LandingHeader` and is out of scope.
- No API, caching or auth changes.

## Risks

- **Pages that render before their data:** a tour that starts while the page is still loading could point at nothing. Each tour has at least one target that is always rendered, such as the page header or search box, and steps that can't be shown are skipped.
- **Map on a phone:** only the list view or the map view is visible at a time. Steps for the hidden view are skipped, and the List/Map toggle step explains how to switch.
