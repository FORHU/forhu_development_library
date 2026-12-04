---
title: Organizer migration (api#614) Architecture
status: completed   # active | completed | deprecated
updated: 2026-12-04
created_by: rmValdez
updated_by: [rmValdez]
---

# Organizer migration (api#614) Architecture

Step 2 of the role clean-up order decided 2026-12-04 (role audit, done in api#608 → **Organizer migration** → rewards cleanup → database integrity → web and mobile consistency). Follows api#527 (Event Coordinator is a Provider specialty, merged in #564) and its first migration `20261201130000_coordinator_provider_specialty`, which gave every `organizer` holder `providerFoxer` and the `event_coordinators` specialty but kept `organizer`.

## 1. Decision (rmValdez, 2026-12-04)

FoxPassport has no live users (dev is staging, [no production](../../../../../README.md)), so a complete, simple migration: every `organizer` holder becomes `providerFoxer` + `event_coordinators`, and `organizer` is removed from their roles. Authorization is not weakened: the api#608 rule stays (the specialty alone never authorizes new Event Coordinator work without an approved application and a valid clearance). No record is deleted; applications, appointments, XP and history are kept. The `organizer` enum value stays until web and mobile stop sending it (ADR 0008 pattern: move data now, drop the value later).

## 2. What changes (API only)

| Component | Today on `staging` | After |
|---|---|---|
| Approving an Event Coordinator application (`role-request.service.ts`) | pushes `organizer`, then `providerFoxer` + specialty; the application's categories are stored under `roleType: organizer` | pushes `providerFoxer` + specialty only, never `organizer`; categories keep the `organizer` tag (see section 3) |
| Applying again (`whyCannotApply`) | "already has the organizer role" stops a second application | refused only when `isEventCoordinator` is true (Provider + `event_coordinators` specialty + approved valid clearance), so legacy holders without an approved clearance (api#608) and Coordinators who later dropped the specialty can still apply |
| Existing holders (data) | hold `organizer` | migration `20261204120000_organizer_to_provider`: `providerFoxer` + specialty ensured, `organizer` removed; safe to rerun |
| Admin role changes | already refuses assigning `organizer`; removing it ends no appointment while Provider + specialty remain | unchanged |
| `RoleType.organizer`, `OrganizerApplication`, `AppointmentKind.organizer`, `OrganizerEventXp`, `UserPath.organizer` | — | unchanged (later steps) |

## 3. Collisions and the category tag

- **Event kinds stay tagged `organizer` (confirmed 2026-12-04; issue api#614 updated).** An Event Coordinator application's categories are event and venue kinds (`wedding`, `indoor`), not Provider services. The Provider profile editor (`ProfileSvc.setProviderSpecialties`) treats every `providerFoxer` row as a Provider specialty that must match the Provider catalog, so re-tagging them `providerFoxer` would list `wedding` as a Provider specialty and could refuse or drop it on the next profile save. They keep the `organizer` tag (a label on the row, not the role); coordinator search reads both tags. They are re-tagged when the enum value is dropped.
- Foxer search by Provider specialty reads only `providerFoxer` rows, so it is unaffected.
- Web and mobile still apply with `roleType: organizer` and read `organizer` as a fallback for the Coordinator flag; both keep working (the API sends `isEventCoordinator`).

## 4. Data (to count before release)

Local (2026-12-04): 1 holder (`admin@example.com`, test data), 0 specialties under `organizer`, 0 Organizer applications. Shared staging: count holders, `organizer`-tagged specialties and Organizer applications before release.
