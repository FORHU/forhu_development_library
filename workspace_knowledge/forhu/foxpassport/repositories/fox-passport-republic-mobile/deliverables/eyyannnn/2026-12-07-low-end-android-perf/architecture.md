---
title: Smooth on low-end Android phones, architecture (mobile#585)
status: active
updated: 2026-12-07
created_by: eyyannnn
updated_by: []
---

# Smooth on low-end Android phones (mobile#585)

## Findings from the code (read, not yet all measured)

- Fonts are fetched at runtime: `GoogleFonts` in 9 places, none bundled.
- Stripe's setup is awaited before the first screen (`bootstrap`).
- Three video posters (`Image.network`) decode at the photo's own size; the app's other cached images already cap it (`decodeWidthFor`).
- The home and search pages draw a 3D globe in a hidden WebView (`globe_hero.dart`, `places_globe.dart`).
- R8 and resource shrinking are already on for release builds (the Flutter Gradle plugin enables both); nothing to do.

## The quick-win patch (saved, not committed)

Bundle the 9 font files the app uses in `google_fonts/` (listed in `pubspec.yaml`; the `google_fonts` package finds them by name; debug and profile refuse a runtime fetch so a missing weight shows up); set Stripe's key at once and start its setup without waiting; cap the three posters' decode size. Saved as `quickwins.patch` in the session scratchpad; applied, uncommitted, in the worktree `fox-passport-republic-mobile-perf` (branch `perf/low-end-android`, from `staging`).

## Measurement (realme RMX3231, Android 11, 1.8 GB, 32-bit ARM, profile build, `flutter run --profile --trace-startup`, five first launches each with the app's data cleared)

| | Baseline | After the quick wins |
| :--- | :--- | :--- |
| First frame, per run (ms) | 5608, 5300, 5193, 5201, 5175 | 5482, 5693, 5455, 5170, 5169 |
| Average | about 5.30 s | about 5.39 s |

The quick wins did **not** change the time to the first frame. Framework start-up is about 0.9 s; about 4.3 s goes to building the first screen (the welcome carousel on a fresh install), with one janky frame of about 4.3 to 4.6 s in 5 of the 10 runs. No bundled-font error appeared in the after runs.

## Next

Trace the first frame (DevTools timeline on the phone, Impeller on and off) to find what takes the 4.3 s; likely the welcome carousel's painting or shader compilation, which is a guess until traced. Memory and download size were not measured; the fonts add about 0.9 MB.

## Collision analysis

The patch touches `bootstrap.dart`, three Republic widgets and `pubspec.yaml`; none overlap the invitation or notification branches.
