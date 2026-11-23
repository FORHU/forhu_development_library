# Deliverables: Venue Icon & Remove Shape Drawing

## Tasks

- [x] **API Backend:**
  - [x] Relax boundary requirement in `VenueSvc.createVenue` (`fox-passport-republic-api`)
  - [x] Relax boundary requirement in `VenueSvc.updateVenue` (`fox-passport-republic-api`)
  - [x] Add unit test suite in `tests/venue.remove-shape-drawing.spec.ts`
  - [x] Verify TypeScript and all API tests pass

- [x] **Web App Frontend:**
  - [x] Update `HostVenuesClient.tsx` action to `icon: "domain_add"` and `label: "Add Venue"` (`fox-passport-republic-app`)
  - [x] Update `RepublicShortcutsCard.tsx` to use `Building2` and "Add Venue" (`fox-passport-republic-app`)
  - [x] Update `RepublicShortcutsCard.test.tsx`
  - [x] Replace `VenuePolygonMapPicker` with `LocationMap` in `VenueDetailsForm.tsx`
  - [x] Remove boundary validation requirement from `useVenueBuilder.ts`
  - [x] Remove boundary validation requirement from `useHostVenueEdit.ts`
  - [x] Add unit test suite in `src/__tests__/venue/removeShapeDrawingAndIcon.test.tsx`
  - [x] Verify `pnpm lint`, `pnpm type-check`, and `vitest` pass

- [x] **Review, Commit & PR:**
  - [x] Commit with human author `Reign Mark Valdez`
  - [x] Push branches and open PRs targeting `staging`
  - [x] Verify GitHub Actions CI
