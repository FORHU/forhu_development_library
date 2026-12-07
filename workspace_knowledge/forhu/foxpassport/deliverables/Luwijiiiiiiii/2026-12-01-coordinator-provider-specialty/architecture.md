---
title: Event Coordinator as a Provider specialty Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-01
created_by: Luwijiiiiiiii
updated_by: []
---

# Event Coordinator as a Provider specialty Feature Architecture

api#527, phase 3 of api#537. Repositories: api, app (web), mobile. Branch
`feat/527-coordinator-provider-specialty` in each.

---

## 1. Feature Overview & Objectives

Event Coordinator stops being the `organizer` RoleType and becomes a Provider Foxer holding the
`event_coordinators` specialty (option C, approved 2026-11-26). Rights still come only from an
accepted Appointment (ADR 0005). Two steps, so app builds already on phones keep working:
step 1 now, step 2 (drop `organizer` from the enum) after the new mobile build ships.

---

## 2. How The New Feature Works

- **Who is a Coordinator:** `isEventCoordinator(person)` = holds `providerFoxer` and a
  `foxer_specializations` row `(providerFoxer, event_coordinators)`. API helper in
  `src/utils/partner-role-rules.ts`; `/profile` sends `isEventCoordinator`.
- **Getting the specialty (vetted):** a new applicant picks Event coordinators on the Provider
  application and must attach a background clearance; an existing Provider uses the Event
  Coordinator application (ID, clearance, selfie, admin review), whose approval adds the
  specialty. It can't be added from the profile.
- **Losing it:** removing the specialty, losing Provider, or account deletion ends the person's
  organizer Appointments.
- **Migration:** every `organizer` holder gets `providerFoxer` and the specialty, keeping
  `organizer` for old app builds.
- **Clients:** web `isEventCoordinator(user)` and mobile `heldRolesProvider` read the flag,
  falling back to the legacy role until `/profile` answers.

---

## 3. How It Collides & Integrates With The Project

- **Appointments:** five eligibility checks and the Coordinator search switch to the specialty;
  Appointment rows, kinds and permissions are unchanged.
- **Role requests:** `organizer` applications from non-Providers are refused with a pointer to
  the Provider application; pending ones sent earlier still approve (and add `providerFoxer`).
- **Specialties:** `event_coordinators` is the one specialty that matters for eligibility. It
  still grants no permission itself (ADR 0005 update).
- **Old mobile builds:** see migrated Coordinators (they keep `organizer`); a Provider who
  becomes a Coordinator later is invisible to them as one until they update.
- **Stacked on api#537:** both change `role-request.service.ts` and `role-assignment.service.ts`.
- **Out of scope:** supplier lines recording the specialty (#527 follow-up); step 2.

---

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  P[Provider application + clearance] -->|admin approves| S[(foxer_specializations: event_coordinators)]
  C[Event Coordinator application, Providers only] -->|admin approves| S
  S --> E{isEventCoordinator}
  E -->|yes| A[Appointments: invite, request, accept]
  E --> PR[/profile isEventCoordinator/]
  PR --> W[Web screens]
  PR --> M[Mobile Coordinator space]
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  participant O as Event Owner
  participant API
  participant C as Coordinator (Provider)
  O->>API: invite C as organizer
  API->>API: isEventCoordinator(C)?
  API-->>C: invitation
  C->>API: accept
  API->>API: still a Coordinator?
  API-->>O: C is on the team
```

---

## 5. Data Contracts & Interfaces

| Change | Contract |
| :--- | :--- |
| `provider_foxer_applications.backgroundClearanceFileId` | `TEXT` → `files.id`, `SET NULL` |
| `/profile` | adds `isEventCoordinator: boolean` |
| `POST /v1/role-requests/apply` (`organizer`) | 400 unless the account holds `providerFoxer` |
| `POST /v1/role-requests/apply` (`providerFoxer` with `event_coordinators`) | 400 without `backgroundClearanceFile` |
| Profile specialties | adding `event_coordinators` refused |

---

## 6. Security, Permissions & Access Control

- Coordinators see guest lists and sales through Appointments, so the specialty keeps the
  Organizer application's background clearance and admin review.
- Admins still can't hand out `organizer` directly (api#463).
