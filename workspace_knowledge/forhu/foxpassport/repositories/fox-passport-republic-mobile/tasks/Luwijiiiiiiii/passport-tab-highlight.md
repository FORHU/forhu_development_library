---
title: Center profile tab labels inside their press highlight
status: active
updated: 2026-11-11
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Center profile tab labels inside their press highlight

## Status and resume point

- **State:** done
- **Done so far:**
  - Issue created and put on the board (In progress, XS) (Luwijiiiiiiii, 2026-11-11)
  - Fix applied in `_TabBar` (`citizen_profile_page.dart`); `flutter analyze` clean; full `flutter test` passed (1613) (Luwijiiiiiiii, 2026-11-11)
  - Developer accepted the fix and marked the task done; committed, pushed, and opened [PR #386](https://github.com/FORHU/fox-passport-republic-mobile/pull/386) to `staging` (Luwijiiiiiiii, 2026-11-11)
- **Next steps:**
  1. Review and merge of PR #386; close #384 on merge.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace`; `fox-passport-republic-mobile`: `fix/passport-tab-highlight` (pushed, clean), PR #386 open (awaiting review), CI `build_and_test` in progress at checkpoint
- **PR mode:** `auto` (visibility: `ready`; default, not recorded in the README)
- **Issues:** `fox-passport-republic-mobile#384` (https://github.com/FORHU/fox-passport-republic-mobile/issues/384), board status `Dev - Done`
- **Blockers and open questions:** None. If the first tab's 10px inset looks wrong in review, cancel it out with a negative offset on the row.
- **Last verified:** 2026-11-11

## Objective

Pressing a tab on the Passport page or a citizen profile shows a grey highlight with the label flush left and 20px of empty space on the right. The label should be centred in the highlight.

## Affected repositories

- `fox-passport-republic-mobile`: the `_TabBar` widget in `lib/features/profile/presentation/pages/citizen_profile_page.dart` (used by both the Passport page and citizen profiles)

## Requirements

- **In scope:** the tab's tap area and padding inside `_TabBar`.
- **Out of scope:** tab overflow (#105) and other tab bars.

## Acceptance criteria

- The gap between tabs is outside each tab's tap area.
- Each tab has equal padding on both sides, so its label is centred in the press highlight.
- The lime underline still sits only under the selected tab's label.
- `flutter analyze` is clean and `flutter test` passes.

## Testing requirements

`flutter analyze`, `flutter test`, and a check on a device.

## Dependencies and open questions

None.

## Implementation notes

Cause: `margin: right 20` was set on the `Container` inside the `InkWell`, so the gap was part of the tap area and the highlight covered it. Fix: removed the margin, wrapped the tab in `Padding(horizontal: 10)` inside the `InkWell`, and gave the `InkWell` an 8px rounded highlight. The underline stays on the inner `Container`, so it still spans only the label.

## QA outcomes

- `flutter analyze`: passed (no issues).
- `flutter test test/features/profile test/features/passport`: passed (94).
- Full `flutter test`: passed (1613).
- Check on a device: accepted by the developer when marking the task done.

## Known limitations

The first tab now starts 10px further in from the left than before.

## Permanent documentation updated

None.
