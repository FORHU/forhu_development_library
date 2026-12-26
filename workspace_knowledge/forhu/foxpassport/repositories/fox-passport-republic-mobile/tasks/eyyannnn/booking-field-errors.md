---
title: Booking forms show what's missing at the field, and one field look
status: done
created: 2026-12-23
updated: 2026-12-28
created_by: eyyannnn
owner: eyyannnn
updated_by: [eyyannnn]
repositories: [fox-passport-republic-mobile]
---

# Booking forms show what's missing at the field, and one field look

**Issues:** FORHU/fox-passport-republic-mobile#790 (in progress). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-23-booking-field-errors](../../../../deliverables/eyyannnn/2026-12-23-booking-field-errors/deliverables.md)

## Objective

From the citizen UI/UX review (2026-12-23), the owner asked to build the fixes: show what's missing at the field instead of only a message at the top; one field style across the booking forms; and the same step layout for venue and item booking.

## Status and resume point

- **Update (2026-12-28):** done. Every PR for this task is merged into `staging` (by rmValdez, 2026-12-23); linked issues closed. Nothing left to do.
- **State:** in progress, waiting for CI and review. [FORHU/fox-passport-republic-mobile#791](https://github.com/FORHU/fox-passport-republic-mobile/pull/791) to `staging` (Closes #790), branch `fix/booking-field-errors` at 5b71d701 (worktree `scratchpad/mobile-fields`, clean). Stacked on #789, which is stacked on #769; merge in that order.
- **Done (2026-12-23):** `item_booking_page.dart`: `_showErrors` set when Next or Book finds something missing; `errorText` on the Place dropdown (`itemBookErrPlace`) and on Street and City (`itemBookErrStreet`, `itemBookErrCity`) when the address is needed (`_needsAddress`: gear delivery or "Somewhere else"); marks clear as the field is filled. The top message stays (`HANDOFF.md`: keep toasts). `_AddressField` and the venue `_NotesField` dropped their own borders and colours for the theme's field. The step layout was already the same in both flows (`ItemStepHeader` and the venue `_Header` match the mockup), so nothing was built for it.
- **Checks (2026-12-23):** format, `gen-l10n`, analyze, feature isolation clean; 4 new tests; full suite 2,918 passed (Flutter 3.47.7).
- **Phone build:** merged into `local/preview-demo` (76aa8c84, with the wallet buttons fix and the dropdown style fix). Analyze clean; booking, rewards, shared and ticket tests 945 passed with Flutter 3.47.7.
- **Next:**
  1. CI on #791, then review and merge after #769 and #789 (not ours to merge).
  2. After it merges into `staging`, the checkpoint closes #790 and marks this `done`.
- **Last verified:** 2026-12-23.
