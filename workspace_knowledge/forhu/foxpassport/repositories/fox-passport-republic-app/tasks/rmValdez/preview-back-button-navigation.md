---
title: Fix Back Button Functionality in Preview Page
status: active
updated: 2026-11-24
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Fix Back Button Functionality in Preview Page

## Status and resume point

- **State:** in progress
- **Done so far:** Scaffolding deliverables and analyzing root cause (rmValdez, 2026-11-24).
- **Next steps:**
  1. Implement smartBack improvements in `src/shared/lib/navigation.ts`.
  2. Update `VenueDetailClient.tsx` to use `smartBack` with contextual fallback.
  3. Update `VenueEditClient.tsx` to include `VenuePreviewModal` overlay.
  4. Add unit test suite in `src/__tests__/venue/previewBackButton.test.tsx`.
  5. Run tests, lint, and open PR to staging.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `fix/preview-back-button-navigation` (PR: https://github.com/FORHU/fox-passport-republic-app/pull/412); clean working trees.
- **PR mode:** `auto`
- **Issues:** `fox-passport-republic-app#408` (https://github.com/FORHU/fox-passport-republic-app/issues/408), board status `In progress`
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
