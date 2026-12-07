---
title: Smooth on low-end Android phones, diagrams and plain-language guide (mobile#585)
status: active
updated: 2026-12-07
created_by: eyyannnn
updated_by: []
---

# Diagrams (mobile#585)

```mermaid
flowchart LR
  A[Tap the app] --> B[Framework starts, about 0.9 s]
  B --> C[First screen is built, about 4.3 s]
  C --> D[First frame shown, about 5.3 s]
```

## In plain words

- On a cheap phone the app takes about five seconds to show its first screen. Almost all of that is the app drawing its first screen, not starting up.
- We changed three small things (where fonts come from, when payments get ready, and the size of video cover photos). They are sensible, but they did not make this first screen faster.
- Next we find out exactly what the first screen is doing for four seconds, and fix that.
