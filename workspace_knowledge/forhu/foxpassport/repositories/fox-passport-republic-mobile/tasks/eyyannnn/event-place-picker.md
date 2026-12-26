---
title: Pick where the event is from a dropdown
status: done
created: 2026-12-23
updated: 2026-12-28
created_by: eyyannnn
owner: eyyannnn
updated_by: [eyyannnn]
repositories: [fox-passport-republic-mobile]
---

# Pick where the event is from a dropdown

**Issues:** FORHU/fox-passport-republic-mobile#787 (in progress). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-23-event-place-picker](../../../../deliverables/eyyannnn/2026-12-23-event-place-picker/deliverables.md)

## Objective

On the phone, the owner found that "Where is the event?" on a service booking was one free-text box, and asked for proper input boxes or a dropdown. They chose a dropdown (venue bookings on those days, saved Places, "Somewhere else…") with address boxes for "Somewhere else".

## Status and resume point

- **Update (2026-12-28):** done. Every PR for this task is merged into `staging` (by rmValdez, 2026-12-23); linked issues closed. Nothing left to do.
- **State:** in progress, waiting for CI and review. [FORHU/fox-passport-republic-mobile#789](https://github.com/FORHU/fox-passport-republic-mobile/pull/789) to `staging` (Closes #787), branch `feat/event-place-picker` at b5be9ef7 (worktree `scratchpad/mobile-place`, clean). The branch is stacked on #769 (`feat/item-booking-steps`, whose address boxes it reuses), so the PR shows #769's commits until #769 merges.
- **Done (2026-12-23):** new `lib/features/booking/presentation/widgets/event_place_field.dart`: `EventPlace` (booking, Place or other; what it sends as `location`), `bookingsOnDays` (shares a calendar day, not cancelled, not the demo ticket), `EventPlaceField` (a `DropdownButtonFormField` with "Your bookings" and "Your places" headers; one booking on those days is chosen automatically). `item_booking_page.dart`: `_placeKey`, `_eventLocation`, the address boxes shared through `_addressFields(venueName:)`, a "Somewhere else" needs a street and city (`itemBookNeedEventAddress`), and travel days reload after a pick or Next. `MyPlace` keeps `addressLine` (`/places/mine` already returns it). The `itemBookLocationHint` string was replaced by the new `itemBookPlace...` strings.
- **Checks (2026-12-23):** format, `gen-l10n`, analyze, feature isolation clean; 4 new tests in `item_booking_steps_test.dart`, 3 in `event_place_test.dart`; full suite 2,914 passed (Flutter 3.47.7).
- **Added (2026-12-23):** the dropdown takes the theme's rounded field (no square outline) and `context.fox.muted` instead of `AppColors` (b5be9ef7; `CLAUDE.md`: new code reads colours from `context.fox`). Booking tests 103 passed.
- **Phone build:** merged into `local/preview-demo` (ecb1f6cc, clean). Analyze clean and 886 booking, shared and ticket tests passed on it with Flutter 3.47.7.
- **Next:**
  1. CI on #789, then review and merge (not ours to merge), after #769.
  2. After it merges into `staging`, the checkpoint closes #787 and marks this `done`.
- **Last verified:** 2026-12-23.
