---
title: Bottom nav position Architecture
status: active
updated: 2026-12-18
created_by: eyyannnn
updated_by: []
---

# Bottom nav position: architecture

`fox-passport-republic-mobile` (mobile#711, PR #712). One widget: `lib/shared/widgets/fox_bottom_nav.dart`.

- Before: `SafeArea` (bottom inset) + 16 under the bar.
- After: `SafeArea(bottom: false)` for the sides; bottom padding `FoxBottomNav.gapBelow(context)` = `max(edgeGap 40, viewPadding.bottom + 4)`.
- Followers: the Home Map button is placed from the shell's bottom padding (`extendBody`), so it moves with the bar; `FoxBottomNav.overlap` (120) still clears the tallest case (64 + 52).
- Used by `MainLayout` (citizen) and `SpaceLayout` (role spaces).
