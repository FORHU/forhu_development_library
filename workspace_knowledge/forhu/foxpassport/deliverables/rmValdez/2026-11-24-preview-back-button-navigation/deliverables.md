# Deliverables: Fix Back Button Functionality in Preview Page

## Implementation Tasks

### Phase 1: Navigation Logic Enhancement
- [ ] Update `src/shared/lib/navigation.ts` to support popup/tab opener detection with fallback recovery.
- [ ] Update `src/features/venue/components/VenueDetailClient.tsx` to use `smartBack` with contextual fallback (`/creator-dashboard/venues/${venue.id}/edit` for owner, `/venues/map` for others).

### Phase 2: Venue Studio Edit Preview Alignment
- [ ] Update `src/app/creator-dashboard/venues/[id]/edit/_components/VenueEditClient.tsx` to include `VenuePreviewModal` overlay component.
- [ ] Connect `onPreview` to open `VenuePreviewModal`, displaying current form state and allowing one-click return to the editor without losing progress.

### Phase 3: Automated Testing & Verification
- [ ] Add unit test suite in `src/__tests__/venue/previewBackButton.test.tsx` verifying:
  - Back button calls `smartBack` with appropriate fallback.
  - In-context modal preview displays correctly and closes cleanly.
- [ ] Run `pnpm test` and `pnpm lint` to ensure zero regressions and passing CI.

### Phase 4: Staging Integration
- [ ] Commit and push branch `fix/preview-back-button-navigation`.
- [ ] Open PR to `staging` referencing `Closes #408`.
