---
title: LaunchOverlay Ticker Lifecycle Correction
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: []
---

# LaunchOverlay Ticker Lifecycle Correction

Issue: [mobile#722](https://github.com/FORHU/fox-passport-republic-mobile/issues/722).

## Objective and scope

Prevent LaunchOverlay teardown from reading an uninitialized ticker when the launch animation is disabled. Scope is the Mobile Flutter widget and lifecycle regression tests only. D5 changes remain in their existing separate worktree.

## Current source evidence

- `lib/shared/launch/launch_providers.dart` defaults `launchAnimationEnabledProvider` to `false`.
- `LaunchOverlay.initState` returns immediately when `_on` is false, before its lazy `late final Ticker _ticker` is read or initialized.
- `LaunchOverlay.dispose` now disposes the ticker only when `_on` is true, which means `initState` took the animation path and initialized it.
- `lib/bootstrap.dart` overrides the provider to `true` before constructing the production app. Thus the current production bootstrap initializes the ticker; the failing disabled path is present in tests and is a latent runtime defect for any future or alternate disabled runtime configuration.
- The launch animation, auth startup check, and router destination remain outside the intended change.

## Intended correction

A disabled-overlay teardown assertion reproduces the lifecycle boundary; conditional ticker disposal preserves the enabled launch path and avoids lazy ticker creation after State deactivation.

## Collision and integration boundaries

Changes include the widget, its teardown regression test, and generated localization outputs from the committed ARB data to keep clean-staging CI generation consistent. D5 was verified separately in a disposable combined worktree.

```mermaid
sequenceDiagram
  participant App
  participant Overlay as LaunchOverlay
  participant Ticker
  App->>Overlay: create with animation disabled
  Overlay->>Overlay: initState returns before ticker access
  App->>Overlay: remove widget
  Overlay->>Ticker: dispose only if initialized (target behavior)
```
