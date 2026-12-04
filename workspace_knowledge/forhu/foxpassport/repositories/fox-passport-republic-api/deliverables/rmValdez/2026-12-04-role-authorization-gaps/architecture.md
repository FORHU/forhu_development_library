---
title: Role authorization gaps (api#608) Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-04
created_by: rmValdez
updated_by: []
---

# Role authorization gaps (api#608) Feature Architecture

Issue [api#608](https://github.com/FORHU/fox-passport-republic-api/issues/608). Findings and decisions: [provider role hierarchy audit](../../../../../deliverables/rmValdez/2026-12-04-provider-role-hierarchy/architecture.md) sections 8–9; match-request roles: [requirements 13a, 13b](../../../../../requirements/places-match-requests-stamps.md).

---

## 1. Feature Overview & Objectives

Close four authorization gaps found on `staging`, without changing the role model:

1. **S1:** remove `POST /v1/users/become-host` (self-service `eventFoxer`).
2. **S5:** Event Coordinator authority only from an approved application with a background clearance.
3. **Match requests:** only a Citizen sends; only an Event Foxer receives.
4. **S2:** admin role changes accept an optional `reason`, recorded in the audit entry.

Unchanged on purpose: accepted investments keep their revenue share after `investor` is removed (S3; tests only). Out of scope: legacy `POST /v1/matches`, Organizer migration, rewards, payout hold (api#609).

## 2. How The New Feature Works

**S1.** Delete the route (`users.routes.ts:23`), `UsersCtrl.becomeHost`, `UsersSvc.becomeHost`. `UsersRepo.addRoleType` stays only if something else calls it (checked at implementation; otherwise removed). Update the RBAC baseline in `tools/validate-rbac-guards.mjs` if it lists the route.

**S5.** An account is an Event Coordinator when **all** hold:
- `roleType` has `providerFoxer`;
- a `FoxerSpecialization(providerFoxer, event_coordinators)` row exists (removing it still ends Appointments, as today);
- an **approved** `RoleRequest` **of that user** whose own application references a **valid clearance file**: `roleType = organizer` with `organizerApplication.backgroundClearanceFile`, or `roleType = providerFoxer` with `providerFoxerApplication.specializations` containing `event_coordinators` and `backgroundClearanceFile`. Valid = the file is the one that application's own `backgroundClearanceFileId` points to (never a file found elsewhere or attached to another application), `uploadedBy` is the applicant, and `deletedAt` is null. (Applying already refuses others' files via `assertOwnDocuments`; this re-checks at authorization time.)

Three separate facts, never merged: **having the specialty** (a profile tag), **being approved with clearance** (may be appointed), **holding an active Appointment** (may act on that one event). Roles authorize platform capabilities; approved specialties authorize professional responsibilities; Appointments authorize access to a particular event.

`isEventCoordinator` stays a pure function; its input gains the approval fact, loaded by one repository query (`hasApprovedCoordinatorClearance(userId)` or an `include` alongside `COORDINATOR_SPECIALTY_SELECT`), so the 5 appointment checks, profile, role-assignment and role-request callers use one definition. Plus:
- `SpecializationSvc.checkProviderService` never grants `event_coordinators`.
- Service create and update refuse category `event_coordinators` unless the owner is an Event Coordinator by the rule above.
- Rows that fail the rule aren't deleted; a report query lists them (for the staging check).

**Match requests.** In `MatchRequestSvc.submit`, before anything else:
- sender: `systemRole` is `user` and `roleType` has none of `eventFoxer`, `venueFoxer`, `providerFoxer`, **`investor`** (defense in depth: ADR 0013 already makes every Investor a Provider) → else 403; admin and admin_secretary are refused by the `systemRole` check;
- recipient: `roleType` has `eventFoxer` → else 403.
Both are read from the database for the authenticated account and the named Foxer, never from the request body or client-supplied roles.

**S2.** `AdminCtrl.changeRoleTypes` schema accepts `reason: Joi.string().trim().max(500).allow("")` (optional); `RoleAssignmentSvc.changeRoleTypes` passes it into the `allowed` audit entry's metadata, trimmed, max 500; **omitted or blank → the key is left out** (never an empty string), (and refusals keep their own refusal code). Same for the system-role change if it shares the path (checked at implementation).

## 3. How It Collides & Integrates With The Project

| Area | Effect |
|---|---|
| Web, mobile, Partners app | None call `become-host`. Match-request clients (app#445, mobile#534) aren't live yet |
| Existing Event Coordinators | The rule governs **new appointments and renewals** only. Existing Appointment records are not touched, ended or rewritten by this PR; their handling is decided after the shared staging review |
| Seeds and tests | Seeded coordinator (local "Admin User" has `event_coordinators`) may need an approved application with clearance in the seed; match-request and quotation tests must use a Citizen sender and an Event Foxer recipient |
| Admin web (`RoleAssignmentControls`) | Unchanged; `reason` optional (app#476 makes it required) |
| Luwijiiiiiiii's api#527 | Touches the same `isEventCoordinator`; tell them in the PR |

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  R[routes] --> C[controllers] --> S[services] --> Repo[repositories] --> DB[(PostgreSQL)]
  S --> U["utils/partner-role-rules.ts<br/>isEventCoordinator (pure)"]
  Repo -->|approved RoleRequest + clearance| S
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  participant A as Event owner
  participant API as AppointmentSvc
  participant DB as DB
  A->>API: appoint person as organizer
  API->>DB: roles, coordinator specialty, approved application with clearance
  alt all present
    API-->>A: appointment created
  else missing any
    API-->>A: 403/409 not an approved Event Coordinator
  end
```

## 5. Data Contracts & Interfaces

- `POST /v1/users/become-host`: removed (404).
- `POST /v1/match-requests`: new 403 responses (sender not a Citizen; recipient not an Event Foxer).
- Service create/update: new refusal for `event_coordinators` by non-Coordinators.
- Admin role change body: optional `reason` (≤ 500).
- No schema change, no migration.

## 6. Security, Permissions & Access Control

All checks in services, server-side. No new permission names; `can()` unchanged (still never reads specialties). Admin override keeps its prerequisite and incompatibility checks.
