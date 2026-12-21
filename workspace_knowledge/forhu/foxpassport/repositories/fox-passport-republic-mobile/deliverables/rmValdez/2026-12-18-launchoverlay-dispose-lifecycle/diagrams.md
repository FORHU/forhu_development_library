---
title: LaunchOverlay Lifecycle - Plain Language and Flow
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: []
---

# LaunchOverlay Lifecycle - Plain Language and Flow

## What this changes

The launch animation owns a timer-like ticker only when the animation is enabled. When it is disabled, there is no ticker to clean up. The bug is that cleanup currently tries to stop an object that was never created. The fix will make cleanup match what was actually started.

## Lifecycle

```mermaid
flowchart TD
  A[Overlay starts] --> B{Animation enabled?}
  B -->|Yes| C[Create and run ticker]
  B -->|No| D[Show app screen directly]
  C --> E[Overlay removed]
  D --> E
  E --> F{Ticker created?}
  F -->|Yes| G[Dispose ticker]
  F -->|No| H[Finish teardown]
  G --> H
```

## User impact

The normal production bootstrap enables the animation. Tests and a future disabled configuration use the direct-to-screen path. Correct cleanup keeps both paths safe while leaving authentication and the router in charge of the first screen.
