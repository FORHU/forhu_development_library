# Architecture: Fix Back Button Functionality in Preview Page

## Overview
This architectural design addresses **app#408 (FE – Fix Back Button Functionality in Preview Page)**:
- **Issue Summary:** When viewing or previewing a venue or listing (e.g. from the creator studio or direct navigation), the top-left `< Back` button fails to return to the previous page or does nothing if opened in a new tab or if browser history lacks an internal referrer.
- **Root Cause Analysis:**
  1. In `VenueDetailClient.tsx`: `handleBack` was hardcoded to `() => router.back()`. When opened via `window.open(..., '_blank')` or in a new window/tab, `window.history.length === 1`, rendering `router.back()` a complete no-op.
  2. Bypassed `smartBack`: While `BackButton.tsx` supports `smartBack(router, fallback)`, passing custom `onClick={onBack}` in `VenueNavHeader` bypassed `smartBack`, dropping all fallback route recovery.
  3. Studio Preview Discrepancy: `VenueCreationClient` uses `VenuePreviewModal` (modal overlay with "Close Preview"), whereas `VenueEditClient` previously relied on `window.open('/venues/' + id, '_blank')`, leaving users stranded without working navigation back to their editor.

## Solution Architecture

### 1. Enhanced `smartBack` Navigation Utility
Update `src/shared/lib/navigation.ts`:
- Check if opened via `window.opener` with `window.history.length <= 1`: attempt `window.close()` to cleanly return to the calling tab. If `window.close()` is ignored/blocked by the browser, seamlessly fall back to `router.push(fallback)`.
- If `window.history.length > 1` and `document.referrer` matches `window.location.origin`: call `router.back()`.
- Otherwise: navigate directly to `fallback`.

### 2. Context-Aware Fallback in `VenueDetailClient`
Update `src/features/venue/components/VenueDetailClient.tsx`:
- Compute `fallback`:
  - If `isOwner`: `/creator-dashboard/venues/${venue.id}/edit` (or `/creator-dashboard`).
  - Otherwise: `/venues/map`.
- Use enhanced `smartBack(router, fallback)` in `handleBack`.

### 3. Integrated In-Context Preview in `VenueEditClient`
Update `src/app/creator-dashboard/venues/[id]/edit/_components/VenueEditClient.tsx`:
- Introduce `VenuePreviewModal` overlay just like `VenueCreationClient`, bound to `isPreviewOpen` state.
- Clicking "Preview Venue Page" in `RevenueProjector` toggles `isPreviewOpen(true)`, rendering live in-memory changes with a prominent "Close Preview" button.
- Preserves all unsaved user progress without risking tab loss or navigation state reset.

## Impacted Files
- `src/shared/lib/navigation.ts`
- `src/features/venue/components/VenueDetailClient.tsx`
- `src/app/creator-dashboard/venues/[id]/edit/_components/VenueEditClient.tsx`
- `src/__tests__/venue/previewBackButton.test.tsx` (new test suite)
