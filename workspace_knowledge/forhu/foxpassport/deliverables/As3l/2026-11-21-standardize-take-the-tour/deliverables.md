---
title: Standardize the Take a Tour option — deliverables
status: active
updated: 2026-11-21
created_by: As3l
updated_by: []
---

# Standardize the Take a Tour option — deliverables

1. **Engine.** In `ProductTour.tsx`, add the mounted-tour store, `useMountedTourKey()` and `TourHeaderButton`.
2. **Header.** Render `TourHeaderButton` in `LandingHeader`, next to the bell.
3. **Passport.** Remove the welcome-card replay link and update the sign-off copy.
4. **Foxers.** Add `foxersTour.ts`, the markers and the mount in `SearchClient.tsx`.
5. **Map.** Add `mapTour.ts`, the markers and the mount in `VenuesMapPageClient.tsx`.
6. **Republic.** Add `republicTour.ts`, the markers in `page.tsx` and `RepublicMobileControlBar.tsx`, and the mount.
7. **Bookings.** Add `bookingsTour.ts`, the markers and the mount in `BookingListClient.tsx`.
8. **Tests.** Extend `productTour.test.tsx` with three cases for the header button:
   - it is hidden when no tour is mounted;
   - it appears when a tour is mounted, and clicking it starts the tour;
   - it is hidden again once the tour unmounts.
9. **Checks.** Run `pnpm type-check`, `lint`, `validate`, `test` and `build`.
10. **Visual check.** Signed in, at 1440px and 390px, on all five pages.
11. **Review and PR.** Run `/code-reviewer`. Because PR mode is `auto`, then commit, push and open a PR to `staging` that closes #366.
