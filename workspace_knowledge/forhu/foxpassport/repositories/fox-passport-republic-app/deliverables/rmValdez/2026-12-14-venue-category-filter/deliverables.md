---
title: Venue category filter — deliverables
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## [app #553](https://github.com/FORHU/fox-passport-republic-app/issues/553)

1. Confirm the issue on staging.
2. Both server and browser pass the selected venue category to the existing list route. Omit the filter for all and normalize the API category name. A successful empty result clears old cards.
3. Check src/features/venue/hooks/__tests__/useVenuesByCategory.test.ts.
4. Record evidence in the [release tracker](../../../../../release-tracker.md). Seek owner review for any code changes.

## Acceptance

Changing a category uses the real list endpoint. Venue cards support the list response and server-rendered data.
