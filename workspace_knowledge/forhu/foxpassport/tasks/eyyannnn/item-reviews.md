---
title: Citizens can review gear and service bookings
status: done
created: 2026-12-23
updated: 2026-12-28
created_by: eyyannnn
owner: eyyannnn
updated_by: [eyyannnn]
repositories: [fox-passport-republic-api, fox-passport-republic-mobile]
---

# Citizens can review gear and service bookings

**Issues:** FORHU/fox-passport-republic-api#886 (closed, merged to staging), FORHU/fox-passport-republic-mobile#780 (closed, merged to staging). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-23-item-reviews](../../deliverables/eyyannnn/2026-12-23-item-reviews/deliverables.md)

## Objective

The citizen booking audit (2026-12-23) found that a review can only name an event or venue `Booking`, so gear (`AssetBooking`) and service (`ServiceBooking`) bookings can never be rated. The owner asked to build it the same day.

## Status and resume point

- **Update (2026-12-28):** done. Every PR for this task is merged into `staging` (by rmValdez, 2026-12-23); linked issues closed. Nothing left to do.
- **State:** done. API #887 and app #781 merged into `staging` (by rmValdez, 2026-12-23); #886 and #780 closed.
  - API: [FORHU/fox-passport-republic-api#887](https://github.com/FORHU/fox-passport-republic-api/pull/887) to `staging` (Closes #886), branch `feat/item-reviews` at ee51a0dc (worktree `scratchpad/api-itemreviews`, clean).
  - App: [FORHU/fox-passport-republic-mobile#781](https://github.com/FORHU/fox-passport-republic-mobile/pull/781) to `staging` (Closes #780), branch `feat/item-reviews` at 12e52357 (worktree `scratchpad/mobile-itemreviews`, clean).
- **Done (2026-12-23):**
  - API: `Review.assetBookingId` and `Review.serviceBookingId` (nullable, unique, cascade) with migration `20261223100000_item_booking_reviews` (adds only). `createReview` takes exactly one booking id; `checkItemBooking` checks the owner, over (`completed`, or a paid booking whose `endDate` / `scheduledDate` passed), not pending, cancelled or disputed, one review, and the target (listing or its Provider; the listing by default). Gear and service reads include `review { id, rating }`.
  - App: Rate it on the item pass (citizen, over, not reviewed) opens the shared "How was it?" sheet, then Reviewed. `ItemBookingRecord.reviewed` and `canReview()`. `ReviewsRepository.create(itemKind:)`. The sheet moved to `lib/shared/reviews/write_review_sheet.dart` (one feature isolation baseline line dropped).
- **Checks (2026-12-23):**
  - API: prettier, eslint, `tsc` clean; RBAC 173. 17 new tests. Full suite 5,039 passed, 3 failed under load (`rbac.route-matrix`, `voice-private-chats`), both 719/719 alone. The first two runs failed 138 files with ECONNREFUSED because Docker Desktop was not running; started it and applied the migration to the local test database.
  - App: format, `gen-l10n`, analyze, feature isolation clean; 11 new tests; full suite 2,908 passed.
- **Local preview:** API `local/preview-reels` merged it, and the migration is applied to the local database. The user's dev server was no longer running and was not restarted by Claude. Phone `local/preview-demo` e035d993 merged it with #769 (item pass conflict with #770 resolved by keeping Rate it above the Message buttons); ticket, booking and review tests passed on that commit with Flutter 3.47.7 (297). Homebrew Flutter 3.50.1 fails many unrelated ticket tests ("an animation is still running after the widget tree was disposed").
- **Next:**
  None.
- **Last verified:** 2026-12-23.
