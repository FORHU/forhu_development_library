---
title: Show that the item booking page scrolls below the calendar
status: active
updated: 2026-11-12
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Show that the item booking page scrolls below the calendar

## Status and resume point

- **State:** done
- **Done so far:** issue #404 created and on the board (In progress, Size S); branch created from `origin/staging` (45851b9) (Luwijiiiiiiii, 2026-11-12). Hero photo 220 → 160 and gap above "When is it?" 24 → 16 in `item_booking_page.dart`; widget test at a 393×818 viewport with a six-row month (fails on the old layout: legend at 769 below Pay bar at 742); analyze clean, 1548 tests pass (Luwijiiiiiiii, 2026-11-12). Other `BookingCalendar` pages checked: not affected (Luwijiiiiiiii, 2026-11-12). `/code-reviewer` passed with no blockers; device check passed; committed `7d0b32d`, pushed, [PR #406](https://github.com/FORHU/fox-passport-republic-mobile/pull/406) opened to `staging` (Luwijiiiiiiii, 2026-11-12)
- **Next steps:**
  1. Review and merge of PR #406 (team lead); #404 closes on merge to `staging`.
  2. Attach the before screenshot to #404 by hand (gh CLI cannot upload images).
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace`; `fox-passport-republic-mobile`: `fix/booking-scroll-peek` (PR #406, open, CI `build_and_test` passed), working tree clean
- **PR mode:** `auto` (visibility: `ready`; no override recorded in project/repo README)
- **Issues:** `fox-passport-republic-mobile#404` (https://github.com/FORHU/fox-passport-republic-mobile/issues/404), board status `Dev - Done`
- **Blockers and open questions:** #404's body still lists a bottom fade, dropped per the design spec (noted in PR #406)
- **Last verified:** 2026-11-12

## Objective

On the item booking page (Services / Gear, "When is it?") the fold lands exactly on the calendar's last row, so 0% of the following content shows and users don't know the page scrolls. Show a peek (~30%) of the next content and a scroll cue.

## Affected repositories

- `fox-passport-republic-mobile`: item booking page layout and a shared scroll-fade widget

## Requirements

- **In scope:** `lib/features/booking/presentation/pages/item_booking_page.dart` layout; a reusable bottom-fade scroll hint in `lib/shared/widgets/`.
- **Out of scope:** `BookingCalendar` cell sizes (stay ≥ 44 px touch targets); other booking pages unless confirmed affected.

## Acceptance criteria

See issue #404: legend and part of the Days stepper visible above the Pay bar on a ~390×840 dp phone with a 6-row month; fade shows while more content is below and hides at the end / when content fits; existing interactions unchanged; analyze clean, tests pass.

## Testing requirements

`flutter analyze` clean; `flutter test` passing; widget test for the fade's show/hide behavior; manual check on a device.

## Dependencies and open questions

None.

## Implementation notes

UX source: `/ui-ux-pro-max` had no verified database match for scroll affordance; approach follows general mobile practice (avoid a "false floor" where a section ends right at the fold). The planned bottom fade was dropped: `docs/mobile-design.md` §2 says "No gradients, glows or blurred blobs." The peek comes from layout alone: on the reporter's phone (list area ~741 dp) the calendar's last row ended 5 dp above the Pay bar; freeing 68 dp shows the legend and about half of the 48 dp Days stepper in a six-row month. Calendar cells stay 44 dp (touch target).

Other `BookingCalendar` users: `booking_flow_page.dart` date step has only the calendar (nothing below to hide); `match_request_page.dart` has intro and chips above, so the fold lands inside the calendar, which already reads as cut off. Not changed.

## QA outcomes

- `flutter analyze`: passed, no issues (2026-11-12).
- `flutter test`: passed, 1548 tests (2026-11-12), including the new peek test in `test/features/booking/item_booking_test.dart`.
- New test against the old layout (220 / 24): failed as expected (legend at 769 dp, Pay bar at 742 dp).
- Device check: passed (developer, 2026-11-12).
- `/code-reviewer`: pass, no blockers (2026-11-12).

## Known limitations

Pending.

## Permanent documentation updated

None yet.
