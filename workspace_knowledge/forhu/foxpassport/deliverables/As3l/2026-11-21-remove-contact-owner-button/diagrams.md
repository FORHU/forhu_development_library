---
title: Remove Contact Owner button — diagrams
created_by: As3l
updated_by: []
updated: 2026-11-21
---

# Remove Contact Owner button: diagrams

## Before and after (venue page, under the map)

```
Before                               After
┌────┐ Listed by Mayor Santos        ┌────┐ Listed by Mayor Santos
│ MS │ [ Contact Owner ]  ← no-op    │ MS │
└────┘                               └────┘
Things to know                       Things to know
```

## How guests contact the owner

```mermaid
flowchart LR
  G[Guest on venue page] --> M[Message Owner<br/>booking panel]
  M --> C[Conversation with owner]
```

## Plain-language summary

The venue page had two ways to "contact the owner". Only one worked: **Message Owner** in the booking panel. The other, **Contact Owner** under the map, did nothing when clicked. It is removed, and the space it left is closed, so guests see only the button that works.
