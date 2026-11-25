---
title: Light/dark theme switch in the landing header — diagrams
status: active
created_by: As3l
updated_by: []
updated: 2026-11-25
---

# Light/dark theme switch in the landing header — diagrams

## Plain-language summary

The FoxPassport site comes in a dark look and a light look. Until now, you could only change it after signing in, from your account menu. The top bar now has a small on/off switch next to Sign In; on a phone it is in the ☰ menu as "Dark mode". When it's on (green, with a moon), the site is dark. Switch it off (sun) and the whole site turns light straight away. Your browser remembers the choice, so the site opens in the same look next time.

## What the visitor sees

```mermaid
flowchart LR
  A[Open FoxPassport] --> B{Dark mode switch}
  B -- On, moon, default --> D[Dark site]
  B -- Off, sun --> L[Light site]
  L -- next visit --> L2[Opens light again]
```

## Where the choice is kept

```mermaid
flowchart LR
  S[Switch in the top bar] --> P[Saved in this browser]
  P --> W[Whole site and maps use that look]
```

## Glossary

| Term | Meaning |
|---|---|
| Theme | The overall look of the site: dark or light |
| Toggle / switch | A small on/off control. Green with a moon means dark; grey with a sun means light |
| Saved in this browser | Remembered on this device and browser, not on your account |
