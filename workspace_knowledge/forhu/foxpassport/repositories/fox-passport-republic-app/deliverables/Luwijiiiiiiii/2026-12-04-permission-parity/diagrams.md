---
title: Permission list parity with the API, checked in CI (diagrams)
status: in review
updated: 2026-12-04
created_by: Luwijiiiiiiii
updated_by: []
---

# Diagrams: permission list parity

## Plain-language summary

The app keeps a copy of the list of permission names the API uses. When the API adds a name, the app's copy must follow. A test compares the two, but until now it only ran on developers' laptops, so GitHub never noticed when they drifted apart. Now GitHub fetches the API's list and runs the comparison on every app change.

## CI flow after the change

```mermaid
flowchart LR
  A[Checkout app] --> B[Install] --> C[Lint] --> D[Validate] --> E[Build]
  E --> F["Checkout API permissions.ts only<br/>(main for main, staging otherwise)"]
  F --> G["Test<br/>API_REPO_DIR=.ci/...<br/>REQUIRE_API_PARITY=1"]
  G -->|lists match| H[Green]
  G -->|drift or file missing| I[Red, names the difference]
```
