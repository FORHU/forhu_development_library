---
title: Sign In button in Light Theme (app#367) — diagrams
status: active
updated: 2026-11-21
created_by: As3l
updated_by: []
---

# Sign In button in Light Theme (app#367) — diagrams

## Plain-language summary

In light mode, pointing at **Sign In** made the button turn white and its text turn white too, so the word disappeared. The button now flips to a dark pill with white text, the mirror of what it does in dark mode.

## Before and after (light mode, on hover)

```mermaid
flowchart LR
  subgraph Before
    A[White wipe slides up<br/>pinned to real white] --> B[Label: text-black<br/>swapped to white]
    B --> C[White on white:<br/>label invisible]
  end
  subgraph After
    D[Button: hover:bg-white<br/>swapped to ink] --> E[Label: hover:text-black<br/>swapped to white]
    E --> F[White on ink:<br/>readable]
  end
```
