---
title: Fix Back Button Functionality in Preview Page
status: done
updated: 2026-11-24
created_by: rmValdez
updated_by: []
owner: rmValdez
completed_at: 2026-11-24
---

# Fix Back Button Functionality in Preview Page

## Status and resume point

- **State:** done
- **Done so far:**
  - Enhanced `smartBack` in `src/shared/lib/navigation.ts` to detect popups/tabs with `window.opener` and safely close or fallback, avoiding dead buttons (rmValdez, 2026-11-24).
  - Updated `VenueDetailClient.tsx` to route owner back to `/creator-dashboard/venues/:id/edit` and guests to `/venues/map` (rmValdez, 2026-11-24).
  - Integrated `VenuePreviewModal` directly inside `VenueEditClient.tsx` for seamless in-context preview with live form inputs and a "Close Preview" button (rmValdez, 2026-11-24).
  - Aligned `EventDetailView.tsx` preview back buttons with `smartBack` (rmValdez, 2026-11-24).
  - Added unit test suite `src/__tests__/venue/previewBackButton.test.tsx` (5/5 tests passing) (rmValdez, 2026-11-24).
  - Opened PR #412, verified CI passing, and merged into `staging` (rmValdez, 2026-11-24).
- **Next steps:** Next prioritized issue or feature task.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `staging` (PR #412 merged); clean working trees.
- **PR mode:** `auto`
- **Issues:** `fox-passport-republic-app#408` (https://github.com/FORHU/fox-passport-republic-app/issues/408), closed (merged to staging)
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-24

## Objective

Fix the navigation behavior of the Back button in the Preview page and Venue details view so users can reliably return to the previous step/page in their creation/editing flow without page resets, errors, or dead buttons.

## Affected repositories

- `fox-passport-republic-app`: Web frontend navigation, venue details header, and venue editor preview modal.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-11-24-preview-back-button-navigation/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-11-24-preview-back-button-navigation/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-11-24-preview-back-button-navigation/diagrams.md)

## Requirements

- **In scope:**
  - Enhance `smartBack` to handle popup/new tab opener scenarios and safe fallback navigation.
  - Fix `handleBack` in `VenueDetailClient.tsx` to use `smartBack` with owner vs guest fallback routes.
  - Integrate `VenuePreviewModal` into `VenueEditClient.tsx` for immediate in-context preview of live form values.
- **Out of scope:**
  - Modifying backend venue schemas or unrelated event/booking routes.

## Acceptance criteria

1. Back button on `/venues/[id]` reliably navigates back to the previous screen when history exists, or to the appropriate studio/map fallback if opened directly or without history.
2. In the Venue Edit studio, clicking "Preview Venue Page" opens a live in-context preview modal with a working "Close Preview" button that preserves all unsaved form edits.
3. All automated tests pass with clean TypeScript checks and ESLint.
