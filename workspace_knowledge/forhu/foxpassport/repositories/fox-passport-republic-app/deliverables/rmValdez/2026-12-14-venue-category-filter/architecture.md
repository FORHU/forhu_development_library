---
title: Venue category filter — architecture
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## How it works

Both server and browser pass the selected venue category to the existing list route. Omit the filter for all and normalize the API category name. A successful empty result clears old cards.

## Integration

Uses existing authorization and database structures. No new routes or permission grants. [Flow](diagrams.md) · [Acceptance criteria](deliverables.md)
