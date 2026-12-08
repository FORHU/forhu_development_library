---
title: Fox Stamp Band Overflow Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Fox Stamp Band Overflow Feature Architecture

## 1. Feature Overview & Objectives

Fix app#495: long Venue or Place names overflow the fox stamp's band on the web (seen on dev: "CASA VERANDA TAGAYTAY", "ORCHID HERITAGE GARDEN"). Every name must stay inside the band in whichever font the browser draws it.

## 2. How The New Feature Works

`FoxStamp` (`src/shared/components/FoxStamp/FoxStamp.tsx`) picks the name's font size from an estimate of its width, and squeezes it with `textLength` when even the smallest size (11) is too wide.

- **Before:** the estimate assumed 0.62 em per capital (Arial Narrow) and ignored `letterSpacing={1}`.
- **Measured (2026-12-08, Chromium on Windows):** without Arial Narrow or Roboto Condensed, `font-weight: 800` is drawn in Arial Black: A 0.778, M 0.944, W 1.0 em. Names of about 18 to 26 letters were estimated to fit at size 21 but were 335 to 373 units wide in a 286-unit text area.
- **After:** a per-character width table taken from those measurements, with 4% safety and the letter spacing counted. A name the estimate says fits now fits in any of the band's fonts; with Arial Narrow it simply leaves a little more room.

## 3. How It Collides & Integrates With The Project

- One shared component, used by the passport grid, the mobile-width passport, the stamps page, and public profiles; all get the fix with no change of their own.
- No API, data, caching or routing change. `estimateWidth` is newly exported for tests only.
- Mobile is not affected: its band uses `FittedBox(fit: BoxFit.scaleDown)`, which measures the real text.

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  A[Stamp data: Venue or Place name] --> B[FoxStamp]
  B --> C[estimateWidth: per-letter widest-font table]
  C --> D{Fits at a size from 11 to 21?}
  D -- yes --> E[font-size only]
  D -- no --> F[size 11 + textLength 286]
```

### 4.2 Runtime Sequence Diagram

Pure render: no requests, no state. The size is computed once per render from the name.

## 5. Data Contracts & Interfaces

`FoxStampProps` unchanged. New export: `estimateWidth(text, size)`.

## 6. Security, Permissions & Access Control

None: presentation only.
