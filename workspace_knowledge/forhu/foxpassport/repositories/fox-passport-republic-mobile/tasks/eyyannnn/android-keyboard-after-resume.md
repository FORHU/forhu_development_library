---
title: Android keyboard not appearing after switching apps (mobile#285)
status: active
updated: 2026-11-18
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Android keyboard not appearing after switching apps (mobile#285)

## Status and resume point

- **State:** blocked on a device. Code read only; no change made, because the cause cannot be confirmed without reproducing it.
- **Done so far:** read the app's lifecycle and focus code and the Android setup. (eyyannnn, 2026-11-18)
  - Nothing in `lib/` touches the keyboard on resume: no `unfocus`, no `SystemChannels.textInput`. Resume handlers exist only in `main_layout.dart` (offers reward moments), `welcome_page.dart` and `videos_page.dart` (pause and play), and none touches focus.
  - `MainActivity` extends `FlutterFragmentActivity` (needed for Stripe's payment sheet); manifest has `windowSoftInputMode="adjustResize"`, `launchMode="singleTop"`, `taskAffinity=""`, and the usual `configChanges`. Nothing unusual stands out.
  - Not ruled out: the `FlutterFragmentActivity` host, `taskAffinity=""`, or a plugin that holds the window across a switch (`flutter_stripe`, `mobile_scanner`, `screen_brightness`, `webview_flutter`, social sign-in). None is a confirmed cause.
- **Next steps:** (1) reproduce on an Android phone (issue steps) and note the phone, Android version and keyboard app; (2) try the same with a minimal screen to see whether any text field fails or only some; (3) test candidates one at a time (a resume hook that clears focus and the text input connection, then `FlutterFragmentActivity` vs `FlutterActivity` on a build without Stripe).
- **Working branches:** mobile: `fix/android-keyboard-after-resume` (from `origin/staging`, no commits). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#285`, board `In progress`.
- **Blockers and open questions:** an Android device, and whether it happens on every phone or one keyboard app.
- **Last verified:** 2026-11-18 (read-only).

## Objective

Tapping a text field after returning from another app shows the Android keyboard.

## Affected repositories

- `fox-passport-republic-mobile`.
