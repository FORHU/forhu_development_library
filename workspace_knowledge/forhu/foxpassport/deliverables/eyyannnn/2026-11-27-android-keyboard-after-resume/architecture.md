---
title: Android keyboard after switching apps, architecture
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Android keyboard after switching apps: architecture (mobile#285)

## Likely cause (not confirmed on a phone)

A text field keeps its focus while the user is in another app. On return, tapping it again does not ask Android for the keyboard, because Flutter still treats the field as focused with the keyboard open.

## Change

- `lib/shared/widgets/release_focus_on_background.dart`: `ReleaseFocusOnBackground`, a `WidgetsBindingObserver` that calls `FocusManager.instance.primaryFocus?.unfocus()` on `hidden` or `paused`, on Android only.
- `inactive` alone (notification shade, system dialog, permission prompt) keeps the focus.
- Wired once at the app root: `MaterialApp.router(builder: ...)` in `lib/app.dart`, so it covers every screen, signed in or not.

## Not ruled out

If a phone still shows the bug with this change: `FlutterFragmentActivity` (needed by Stripe), `taskAffinity=""`, or a plugin holding the window (Stripe, scanner, screen brightness).

## Collisions

- `lib/app.dart` gets one import and a `builder:`; no open PR of eyyannnn's touches it.
