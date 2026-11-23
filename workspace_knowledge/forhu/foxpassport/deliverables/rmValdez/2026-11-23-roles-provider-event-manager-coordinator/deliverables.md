---
title: Roles, Providers Subsection, Event Manager & Event Coordinator Deliverables & Execution Plan
status: done
updated: 2026-11-23
created_by: rmValdez
updated_by: []
---

# Roles, Providers Subsection, Event Manager & Event Coordinator Deliverables & Implementation Plan

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/rmValdez/2026-11-23-roles-provider-event-manager-coordinator/deliverables.md`.  
Functional deliverables breakdown and step-by-step phased execution plan for `app#396`, `app#397`, and `api#429`.

---

## 1. Deliverables Breakdown

1. **Deliverable 1 (API — `api#429`, `app#397`):** Remove `"Event Coordinator"` from `VenueController.getCatalog` staffing presets and sanitize `staffing` in `VenueSvc.createVenue` / `VenueSvc.updateVenue` so `"Event Coordinator"` cannot be assigned as venue staff.
2. **Deliverable 2 (Web App — `app#396`, `app#397`, `api#429`):**
   - Rename `organizer` display label to **Event Coordinator** and `eventFoxer` display label to **Event Manager** across `ROLE_BADGE`, `roleCatalog.ts`, `FoxerApplicationClient.tsx`, `HostApplicationClient.tsx`, and `MayorApplicationClient.tsx`.
   - Separate **Providers** (**Provider** and **Event Coordinator**) into their own dedicated subsection in `OnboardingClient.tsx`, distinct from main roles (**Venue Foxer** and **Event Manager**).
   - Hide **Investor / Partner Foxer** from `roleCatalog.ts` and application form cross-links.
3. **Deliverable 3 (Mobile — `app#396`, `app#397`, `api#429`):**
   - Update `lib/shared/roles/role_catalog.dart` to rename **Event Foxer** -> **Event Manager** and **Organizer** -> **Event Coordinator**, hide `investor`, and expose `isProvider`.
   - Remove `'Event coordinator'` from `_presets['staffing']` in `lib/features/spaces/presentation/pages/venue_studio_page.dart`.

---

## 2. Step-by-Step Implementation Process

- [x] **Phase 1: Contracts & Data Schema**
  - [x] Add `subsections` (`PROVIDER_SUBSECTIONS`) to `RoleCatalogEntry` in `src/shared/data/roleCatalog.ts` and standardize `ROLES` to the 3 main Foxer roles (`Provider Foxer`, `Venue Foxer`, `Event Foxer`).
  - [x] Update `ROLE_BADGE` in `src/shared/constants/roles.ts`.

- [x] **Phase 2: Core Server Logic & API Endpoints**
  - [x] Remove `"Event Coordinator"` from `VenueController.getCatalog` (`src/modules/venue/venue.controller.ts`).
  - [x] Filter out `"Event Coordinator"` (case-insensitive) from `staffing` in `VenueSvc.createVenue` and `VenueSvc.updateVenue` (`src/modules/venue/venue.service.ts`).
  - [x] Add unit test verifying venue catalog and staffing sanitization (`tests/venue.staffing-options.spec.ts`).

- [x] **Phase 3: Frontend Client & UI Components (Web & Mobile)**
  - [x] Update `OnboardingClient.tsx` and `RoleDetailsModal.tsx` to render the 3 main Foxer roles (`Provider Foxer`, `Venue Foxer`, `Event Foxer`) with `Event Coordinator` nested inside `Provider Foxer` subsections and `Investor` hidden.
  - [x] Update `FoxerApplicationClient.tsx`, `HostApplicationClient.tsx`, and `MayorApplicationClient.tsx` labels and cross-links.
  - [x] Update Mobile `role_catalog.dart` and `venue_studio_page.dart`.
  - [x] Update/add unit tests in Web App and Mobile.

- [x] **Phase 4: Automated Verification & Quality Gates**
  - [x] Run API `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
  - [x] Run Web App `pnpm validate`, `pnpm type-check`, `pnpm lint`, `pnpm test`.
  - [x] Run Mobile `flutter analyze` and targeted widget/unit tests.

- [x] **Phase 5: Staging Review & Delivery Gate**
  - [x] Commit with human author (`rmValdez`).
  - [x] Push `feat/roles-provider-event-manager-coordinator` and open PRs targeting `staging` (`Closes #429`, `Closes #396`, `Closes #397`).

---

## 3. Acceptance Criteria

- [x] AC-1: `Organizer` is displayed as **Event Coordinator** (grouped under **Provider Foxer** subsections alongside Equipment & Gear, Talent & Services, and Live Entertainment), the 3 main Foxer roles are **Provider Foxer**, **Venue Foxer**, and **Event Foxer**, and `Investor` is hidden from role application flows (`app#396`, `api#429`).
- [x] AC-2: `"Event Coordinator"` is removed from venue staffing options and stripped on venue creation/update (`app#397`).
- [x] AC-3: All quality gates and unit tests pass across API, Web App, and Mobile.
