---
title: Homepage venue count, venue Share and Save buttons
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Homepage venue count, venue Share and Save buttons

## Status and resume point

- **State:** done (merged into `staging`: `app#250` (2026-11-09); archived by rmValdez, 2026-12-10)
- **Done so far:** Found the causes and wrote the plan; created issue #249 and the branch (As3l, 2026-11-09). Implemented the hero count (`useVenueCount`), Share (`navigator.share`, then clipboard with a toast), and Save (`useFavorites`, which now accepts `onSuccess`). Added `src/__tests__/ui/venueNavHeader.test.tsx`. Ran `/code-reviewer`: filled the heart icon when saved and hid the icon text from screen readers (As3l, 2026-11-09)
- Committed the app changes, pushed them, and opened [PR #250](https://github.com/FORHU/fox-passport-republic-app/pull/250) to `staging` (`Closes #249`, not merged) (As3l, 2026-11-09)
- PR #250 CI "Lint, Build & Test" passed in 3m46s (As3l, 2026-11-09)
- **Next steps:** check in the browser on dev once it's merged and deployed, or locally against the dev API: the hero number matches the map, Share in Chrome and Firefox, Save while logged in and out. Then mark the task done
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/venue-count-share-save` (pushed, working tree clean; PR #250)
- **Issues:** `fox-passport-republic-app#249` (https://github.com/FORHU/fox-passport-republic-app/issues/249), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Fix two Medium QA failures:
1. The homepage hero says "66 venues are on the map", while `/venues/map` shows a total of 101.
2. On desktop, the venue page Share button does nothing.

The Save button next to Share is also wired up, at the developer's request.

## Affected repositories

- `fox-passport-republic-app`: the landing hero count, and the venue detail header buttons.

## Requirements

- **In scope:**
  - The hero shows the API `total` for located venues, using the same `/venues` bounds query as the map.
  - Share uses `navigator.share`, falls back to copying the link to the clipboard with a "Link copied" toast, and falls back again to an error toast that shows the URL.
  - Save toggles the venue's favorite through the existing `useFavorites` hook in `src/shared/hooks/useFavorites.ts`.
- **Out of scope:**
  - Share and Save on mobile. Both buttons are `hidden sm:flex`.
  - `MobileVenueDetail.tsx`. Nothing imports it.

## Acceptance criteria

- The hero count equals the total on `/venues/map` at first load.
- Share opens the native share menu, or copies the link and shows "Link copied".
- Save toggles the wishlist and shows the saved state. Guests get a login prompt.
- type-check, lint and tests pass.

## Testing requirements

`pnpm type-check`, `pnpm lint`, `pnpm test`, and a manual browser check.

## Dependencies and open questions

None.

## Implementation notes

- The hero's count used to come from `useVenues(80)` after `filterLandingVenues`. That list is capped at 80 and filtered by coordinates and by distance from the median.
- The map shows `resp.total` from `fetchVenuesByViewport`, with the first viewport fitted to all venues.

## QA outcomes

Run on 2026-11-09:
- `pnpm type-check`: passed.
- `pnpm lint`: passed. 0 errors; the 89 warnings are in files this task didn't touch.
- `pnpm test`: passed (107 files, 753 tests), including the new `venueNavHeader.test.tsx` (4 tests).
- `pnpm validate`, `pnpm build`: skipped. This is a localized change with no routing, caching or layer-boundary changes, and `features/venue` already imports `@/shared/hooks/useFavorites`.
- Dev API check: `/venues` with world bounds returns `total: 129`, the same as the unbounded total. The map's first viewport is fitted to the 50 newest venues, and today that box contains all 129. So both pages should read 129. QA's 101 came from earlier data.
- PR #250 CI (`ci.yml`, "Lint, Build & Test"): passed. This includes the production build that was skipped locally.
- Browser check: pending.

## Known limitations

- The map's "of N" is the count for the current viewport, by design. The first viewport fits the 50 newest venues. If older venues ever sit outside that box, the map's first count will be lower than the homepage total.
- Share and Save are still hidden on phones (`hidden sm:flex`).

## Permanent documentation updated

None yet.
