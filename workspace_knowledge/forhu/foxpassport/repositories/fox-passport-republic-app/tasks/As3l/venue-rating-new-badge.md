---
title: Venue rating badge shows "New" for unreviewed venues
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Venue rating badge shows "New" for unreviewed venues

## Status and resume point

- **State:** done (merged into `staging`: `app#252` (2026-11-09); archived by rmValdez, 2026-12-10)
- **Done so far:** Found the causes and wrote the plan. Created issue #251 (board `In progress`, size S) and the branch from `staging` (As3l, 2026-11-09)
- Implemented the fix (As3l, 2026-11-09):
  - Added `src/features/venue/hooks/useVenueReviewSummary.ts` (`summarizeReviews` plus the hook, which reuses `VenueReviews`' default query key).
  - `VenueReviews` header and bars are gated on the count: "New" / "No reviews yet" at 0, nothing while loading.
  - `VenueHero`, `BookingWidget` and the mobile footer read the summary.
  - Added `src/__tests__/ui/venueRatingBadge.test.tsx` (13 tests).
- Checks (As3l, 2026-11-09): validate, type-check and tests (762) pass. Lint has 0 errors, and its 89 warnings are in files this task doesn't touch. `/code-reviewer`: pass, no blockers
- Committed (8030e316), pushed, and opened [PR #252](https://github.com/FORHU/fox-passport-republic-app/pull/252) to `staging` (`Closes #251`, not merged). Status: Open (awaiting review). CI "Lint, Build & Test" passed in 2m37s (As3l, 2026-11-09)
- **Next steps:** browser check, on dev once it's merged and deployed or locally against the dev API:
  - `/venues/seed-venue-partner-villa-tagaytay` shows "New" in the title line, booking widget, `#reviews` and mobile bar.
  - `/venues/seed-venue-garden-gazebo` shows "★ 5 · 1 review" with no "New" flash.
  - Then mark the task done.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/venue-rating-new-badge` (pushed, working tree clean; PR #252)
- **Issues:** `fox-passport-republic-app#251` (https://github.com/FORHU/fox-passport-republic-app/issues/251), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Fix the Medium QA failure "Rating badges are accurate". The Tagaytay Villa page has no reviews, but it shows "★ 0" and "Guest favorite" with "0 reviews". It should show "New" / "No reviews yet".

## Affected repositories

- `fox-passport-republic-app`: the venue detail page (reviews header, title line, booking widget, mobile booking footer).

## Requirements

- **Rule:** decide on the review count, never on `rating === 0`. A real review rated 0 still shows "0".
- **In scope:**
  - `VenueReviews` (`detail/VenueExtras.tsx`):
    - With no reviews: "New" / "No reviews yet", with no star, no "Guest favorite" and no rating bars.
    - While loading: no header.
  - `VenueHero`, `BookingWidget` and the mobile footer:
    - Read the count and average from the venue's reviews.
    - Use the same React Query key as `VenueReviews` (`["venue-reviews", id, "most_helpful"]`), so no extra request is made.
    - Show "New" at 0 and no chip while loading.
- **Out of scope:**
  - The mobile (Flutter) app.
  - The API. Its venue payload has no rating or review count, and the reviews list is capped at 200 with no total. Returning a `count` was considered and dropped.
  - `src/shared/lib/server/data.ts`, which coerces the missing `rating`/`reviews` to 0 and is used by cards and lists elsewhere.

## Acceptance criteria

- A venue with no reviews shows "New" / "No reviews yet" everywhere on its page, with no star rating and no "Guest favorite".
- A venue with a real 0-rated review shows "0" normally.
- Reviewed venues show their real average and count, with no "New" flash while loading.
- type-check, lint and tests pass.

## Testing requirements

`pnpm type-check`, `pnpm lint`, and `pnpm test` (new `src/__tests__/venue/venueRatingBadge.test.tsx`), plus a manual browser check.

## Dependencies and open questions

None.
