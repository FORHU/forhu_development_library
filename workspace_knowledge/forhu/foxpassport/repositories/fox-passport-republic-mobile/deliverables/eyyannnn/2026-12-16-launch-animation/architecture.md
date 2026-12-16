---
created_by: eyyannnn
updated_by: []
updated: 2026-12-16
---

# Launch animation: architecture

Issue: mobile#684. PR: mobile#685. Design: artifact "FoxPassport loading animation", page "Keyhole reveal (picked)" (https://claude.ai/artifact/YZqgBkaBFB21T743cB6wVv).

## Design

- **Where it sits:** `LaunchOverlay` wraps the router's output in `MaterialApp.builder`. The router still decides the first screen (Welcome, Log in or Home), and the keyhole simply opens onto it. Because it lives above the router, it plays once per cold start.
- **Timing:** `LaunchTimeline` and `LaunchClock` (`lib/features/launch/domain`) are pure code holding the canvas numbers:
  - draw 0.15 s + 1.1 s
  - slow-down from 80%
  - fill 0.25 s, keyhole opens 0.2 s, zoom 0.7 s to x60
  - caption at 2.5 s, error at 10 s
- **Drawing:** `LaunchPainter` draws:
  - the coral with the keyhole cut out
  - the coral plug in the keyhole
  - the four outline groups, drawn partially with `PathMetric.extractPath`
  - the white fill
  - a non-scaling white rim

  The mark's paths are in `FoxMarkPaths`, on the same 512 grid as the icon.
- **Ready signal:** `AuthController.startupCheck` is the saved-session refresh. It is null when done, or a `NetworkFailure` when offline. `retryStartupCheck()` backs Try again.
- **Shared flag:** `lib/shared/launch/launch_providers.dart`:
  - `launchAnimationEnabledProvider` is on only from `bootstrap`, so widget tests are unaffected.
  - `launchRevealedProvider` holds the Welcome reel until the keyhole opens.

  It lives in `shared/` because of the feature-isolation rule.
- **Native launch screens:** `LaunchScreen.storyboard` and Android `launch_background` are plain #D1323F. Android 12+ (`values-v31`, `values-night-v31`) has an empty splash icon.

## Collisions and behaviour changes

- **Offline:** `refreshAuth` no longer signs out on `NetworkFailure`; the cached user stays. Any other failure still signs out.
- **Welcome reel:** `welcome_page.dart` waits for `launchRevealedProvider`, and `_resume` waits until the reel has started.
