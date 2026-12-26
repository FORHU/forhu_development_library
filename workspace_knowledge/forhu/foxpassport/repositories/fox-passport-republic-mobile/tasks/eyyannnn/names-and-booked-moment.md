---
title: Same names for people, and a moment when you're booked
status: done
created: 2026-12-23
updated: 2026-12-28
created_by: eyyannnn
owner: eyyannnn
updated_by: [eyyannnn]
repositories: [fox-passport-republic-mobile]
---

# Same names for people, and a moment when you're booked

**Issues:** FORHU/fox-passport-republic-mobile#782 (in progress). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-23-names-and-booked-moment](../../../../deliverables/eyyannnn/2026-12-23-names-and-booked-moment/deliverables.md)

## Objective

From the citizen-side rating (2026-12-23): the same person was "owner", "Supplier" or "Provider", and the booked screens ended on a still check mark. The owner chose (2026-12-23) the names for citizen screens: gear or service → **the Provider**; event package → **your host** for the Event Foxer, **Suppliers** for the rest; venue booking → **the venue**. Provider and Foxer screens are unchanged.

## Status and resume point

- **Update (2026-12-28):** done. Every PR for this task is merged into `staging` (by rmValdez, 2026-12-23); linked issues closed. Nothing left to do.
- **State:** in progress, waiting for CI and review. [FORHU/fox-passport-republic-mobile#784](https://github.com/FORHU/fox-passport-republic-mobile/pull/784) to `staging` (Closes #782), branch `feat/names-and-booked-moment` at 7260f512 (worktree `scratchpad/mobile-names`, clean).
- **Done (2026-12-23):** citizen strings changed and `...Host` variants added (`bookOverCapacityHost`, `bookNotesTitleHost`, `bookRequestSentSubHost`, `bookReqDeliveredBodyHost`), picked when the package has a host. Agreement messages either side can send are neutral. "Host commission" in the price breakdown. New `lib/shared/widgets/booked_check.dart` on the booked, item booked and payment success screens (circle in, tick drawn, ring once, one light vibration; still with Reduce Motion; a fix made the vibration fire once when Reduce Motion is on). Tests that expected the old words updated.
- **Checks (2026-12-23):** format, `gen-l10n`, analyze, feature isolation clean; new `booked_check_test.dart` (3) and `citizen_names_test.dart` (5); full suite 2,905 passed.
- **Added (2026-12-23): one short tap.** Paying tapped twice (payment dialog, then "You're booked"). The check now uses `selectionClick`, the lightest haptic, and "You're booked" skips its tap after the dialog (`BookedCheck.vibrate`, `BookingConfirmedView.vibrate`, `_celebrated` in `booking_flow_page.dart`); a free booking with no dialog still taps once. New test in `booking_visibility_test.dart` counts exactly one tap. Analyze, format, isolation clean; full suite 2,907 passed. PR body updated.
- **Phone build:** merged into `local/preview-demo` (7d971099, then the tap fix at 986ea5df, tested with Flutter 3.47.7: booking, shared and ticket tests 879 passed; import conflict with #769 resolved by keeping both). Booking, ticket, shared and review tests passed on it with Flutter 3.47.7 (872).
- **Next:**
  1. CI on #784, then review and merge (not ours to merge). Overlaps #769 (`item_booking_page.dart`) and #770 (`itemPassSupplierCancelled`, same text); whichever merges second needs `staging` merged in.
  2. After it merges into `staging`, the checkpoint closes #782 and marks this `done`.
- **Last verified:** 2026-12-23.
