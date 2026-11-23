---
title: Roles — Separate Providers Subsection, Rename Event Manager & Event Coordinator, Remove Venue Staffing Coordinator
status: done
updated: 2026-11-23
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Roles — Separate Providers Subsection, Rename Event Manager & Event Coordinator, Remove Venue Staffing Coordinator

Saved in: `workspace_knowledge/forhu/foxpassport/tasks/rmValdez/roles-provider-event-manager-coordinator.md`

## Status and resume point

- **State:** done
- **Done so far:**
  - Inspected issues `fox-passport-republic-api#429`, `fox-passport-republic-app#396`, and `fox-passport-republic-app#397`. (rmValdez, 2026-11-23)
  - Created task branch `feat/roles-provider-event-manager-coordinator` from `origin/staging` across `fox-passport-republic-api`, `fox-passport-republic-app`, and `fox-passport-republic-mobile`. (rmValdez, 2026-11-23)
  - Scaffolded deliverables package in `deliverables/rmValdez/2026-11-23-roles-provider-event-manager-coordinator/`. (rmValdez, 2026-11-23)
  - Removed `"Event Coordinator"` from `VenueController.getCatalog` and stripped it in `VenueSvc.createVenue` / `VenueSvc.updateVenue` via `sanitizeVenueStaffing`, verified by `tests/venue.staffing-options.spec.ts` and API quality gates. (rmValdez, 2026-11-23)
  - Standardized Web App (`roleCatalog.ts`, `landing/journey/data.ts`, `OnboardingClient.tsx`, `RoleDetailsModal.tsx`, `FoxerApplicationClient.tsx`, `HostApplicationClient.tsx`, `MayorApplicationClient.tsx`, `ResubmitDocumentsClient.tsx`, `AdminCitizenTable.tsx`, `AdminSubmissionsTable.tsx`, `RoleAssignmentControls.tsx`, `DashboardHeader.tsx`, `roles.ts`) to the 3 main Foxer roles (`Provider Foxer`, `Venue Foxer`, `Event Foxer`) with `Event Coordinator` nested as a subsection under `Provider Foxer` and `Investor` hidden; verified with `pnpm validate`, `pnpm type-check`, `pnpm lint`, and 30/30 unit tests. (rmValdez, 2026-11-23)
  - Updated Mobile (`role_catalog.dart`, `onboarding_chrome.dart`, `role_details_sheet.dart`, `roles_page.dart`, `role_application_page.dart`, `role_resubmit_page.dart`, `citizen_widgets.dart`, and `venue_studio_page.dart`) to list the 3 main Foxer roles, add Provider subsections and the `[Provider Foxer] [Event Coordinator]` toggle, and remove `'Event coordinator'` from venue staffing presets; verified with `dart format`, `flutter analyze`, and 45/45 tests. (rmValdez, 2026-11-23)
  - Opened PRs targeting `staging`: API PR [#442](https://github.com/FORHU/fox-passport-republic-api/pull/442), Web App PR [#401](https://github.com/FORHU/fox-passport-republic-app/pull/401), and Mobile PR [#488](https://github.com/FORHU/fox-passport-republic-mobile/pull/488). (rmValdez, 2026-11-23)
- **Next steps:**
  1. Review and merge PRs [#442](https://github.com/FORHU/fox-passport-republic-api/pull/442), [#401](https://github.com/FORHU/fox-passport-republic-app/pull/401), and [#488](https://github.com/FORHU/fox-passport-republic-mobile/pull/488) into `staging`.
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - API: `feat/roles-provider-event-manager-coordinator` (clean, PR: https://github.com/FORHU/fox-passport-republic-api/pull/442)
  - Web App: `feat/roles-provider-event-manager-coordinator` (clean, PR: https://github.com/FORHU/fox-passport-republic-app/pull/401)
  - Mobile: `feat/roles-provider-event-manager-coordinator` (clean, PR: https://github.com/FORHU/fox-passport-republic-mobile/pull/488)
- **Issues:**
  - `fox-passport-republic-api#429` (https://github.com/FORHU/fox-passport-republic-api/issues/429) — `In progress`
  - `fox-passport-republic-app#396` (https://github.com/FORHU/fox-passport-republic-app/issues/396) — `In progress`
  - `fox-passport-republic-app#397` (https://github.com/FORHU/fox-passport-republic-app/issues/397) — `In progress`
- **Blockers and open questions:** None
- **Last verified:** 2026-11-23

## Deliverables

- [architecture.md](../../deliverables/rmValdez/2026-11-23-roles-provider-event-manager-coordinator/architecture.md)
- [deliverables.md](../../deliverables/rmValdez/2026-11-23-roles-provider-event-manager-coordinator/deliverables.md)
- [diagrams.md](../../deliverables/rmValdez/2026-11-23-roles-provider-event-manager-coordinator/diagrams.md)

## Objective

1. Standardize top-level role cards to the **3 main Foxer roles** (**Provider Foxer**, **Venue Foxer**, **Event Foxer**), folding **Event Coordinator** (formerly Organizer) as a dedicated subsection under **Provider Foxer** (alongside Equipment & Gear, Talent & Services, and Live Entertainment) and hiding **Investor** for now (`api#429`, `app#396`).
2. Rename **Organizer** to **Event Coordinator** consistently across role badges, provider subsections, and `/foxer/apply` (`app#396`).
3. Remove **Event Coordinator** from Venue Staffing options when creating or editing a venue across API, Web, and Mobile (`app#397`).

## Affected repositories

- `fox-passport-republic-api`
- `fox-passport-republic-app`
- `fox-passport-republic-mobile`
