---
title: Booking field errors, architecture
status: in progress
created_by: eyyannnn
updated_by: []
---

# Architecture

- **Marks:** the page keeps one flag, set when Next or Book finds something missing. Each needed field computes its own `errorText` from that flag and whether it is empty, so the theme's `errorBorder` and `errorStyle` draw the mark. No new widgets.
- **Field look:** fields stop setting `border`, `cursorColor` and colours, so `FoxInputTheme` (rounded, `inputBorder`, `ink` focus, `danger` error) applies everywhere.
- **Kept:** the top message (`showTopToast`), as `HANDOFF.md` keeps existing toasts.
