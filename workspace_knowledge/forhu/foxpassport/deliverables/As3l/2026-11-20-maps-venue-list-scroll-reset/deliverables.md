---
title: Maps page venue list stops jumping to the top (app#363) — deliverables
status: active
updated: 2026-11-20
created_by: As3l
updated_by: []
---

# Maps page venue list stops jumping to the top (app#363) — deliverables

1. **Map events** (`VenuesMap.tsx`):
   - Add a `reason` to `onViewportChange`.
   - Tag the `flyToVenue` / `flyToInitial` moves as `"selection"`.
   - Mark the `moveend` that comes right after a resize as `"resize"`.
2. **List** (`VenuesMapPageClient.tsx`):
   - Remove the auto-pagination sentinel.
   - Ignore moves that aren't `"user"`.
   - Add `listBoundsRef` and the stale-response guard.
   - Page near-me results on the client.
   - Restore the list's scroll position on the mobile toggle.
3. **Test:** add `src/features/venue/components/__tests__/VenuesMapPageClient.test.tsx`, which covers Previous/Next, pinned-location bounds, near-me paging, ignored reasons, and stale responses.
4. **Verification:** run `pnpm type-check`, `pnpm lint`, `pnpm validate`, `pnpm test`, and `pnpm build` from the uppercase `C:\` cwd. `build` runs because a shared UI component changed.
5. **Delivery:** PR to app `staging`, linked to #363 (PR mode `auto`). Then the browser check.

## Acceptance criteria

- [ ] Scrolling to the bottom of the list loads nothing and doesn't move the list.
- [ ] Next loads the next page and Previous loads the previous one, only when clicked.
- [ ] Selecting a venue (card or pin) and closing it leaves the list where it was.
- [ ] On a phone: scroll the list, switch to Map, switch back to List, and the list is at the same position.
- [ ] Resizing the browser window doesn't reset the list.
- [ ] With Near me on and more than 12 results, Next and Previous show only near-me venues.
- [ ] With a searched location pinned, Next and Previous stay inside that location.
- [ ] Panning or zooming the map still refreshes the list to page 1 of the new area.
