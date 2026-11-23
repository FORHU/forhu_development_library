# Architecture: Venue Icon Replacement & Remove Shape Drawing

## Overview
This architectural design addresses two related venue setup usability issues:
1. **app#402 (FE – Replace Venue Creation Icon with a More Appropriate Icon):**
   - The venue creation action button previously used `polyline` (which resembles a share icon or drawing tool) and the label "Draw & Add Venue".
   - Replace with a clear venue creation icon (`domain_add` in Material Symbols, `Building2` in Lucide) and the label "Add Venue".
2. **api#438 (FE/BE – Remove Shape-Drawing Function from Venue Address Setup):**
   - Remove mandatory polygon/shape-drawing from venue location setup.
   - Users provide location via address, country, province, city, barangay, and pinpoint coordinates.
   - Replace `VenuePolygonMapPicker` in `VenueDetailsForm` with `LocationMap` displaying the pinned venue location without polygon drawing tools, vertices, or drawing instructions.
   - Relax backend requirement in `VenueSvc.createVenue` and `VenueSvc.updateVenue` that previously blocked publishing without a polygon boundary.
   - Keep existing venue boundaries backward-compatible (render read-only on `LocationMap` if present).

## Impacted Repositories & Files

### `fox-passport-republic-api`
- `src/modules/venue/venue.service.ts`:
  - In `createVenue`: Only validate boundary and check overlap if `data.boundary` is provided. Do not require boundary to publish.
  - In `updateVenue`: Only validate and check overlap if `resolvedBoundary` exists. Do not throw if boundary is absent.
- `tests/venue.remove-shape-drawing.spec.ts`:
  - Unit tests verifying venues can be created and published with address/coordinates alone.

### `fox-passport-republic-app`
- `src/features/dashboard/components/HostVenuesClient.tsx`:
  - Update action to `icon: "domain_add"` and `label: "Add Venue"`.
- `src/features/republic/components/RepublicShortcutsCard.tsx`:
  - Replace `PenTool` with `Building2` and label "Add Venue".
- `src/features/republic/components/__tests__/RepublicShortcutsCard.test.tsx`:
  - Update tests to assert "Add Venue".
- `src/features/venue/components/venue-builder/VenueDetailsForm.tsx`:
  - Replace `VenuePolygonMapPicker` with `LocationMap` showing the pin at `(lat, lng)`.
- `src/features/venue/hooks/useVenueBuilder.ts`:
  - Remove mandatory boundary check from required fields.
- `src/features/venue/hooks/useHostVenueEdit.ts`:
  - Remove mandatory boundary check before publishing.
- `src/__tests__/venue/removeShapeDrawingAndIcon.test.tsx`:
  - Unit tests verifying venue validation passes without boundary and icon renders appropriately.
