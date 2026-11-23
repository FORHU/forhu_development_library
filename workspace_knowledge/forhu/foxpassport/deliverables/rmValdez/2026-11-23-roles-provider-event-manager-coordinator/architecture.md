---
title: Roles, Providers Subsection, Event Manager & Event Coordinator Architecture
status: active
updated: 2026-11-23
created_by: rmValdez
updated_by: []
---

# Roles, Providers Subsection, Event Manager & Event Coordinator Architecture

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/rmValdez/2026-11-23-roles-provider-event-manager-coordinator/architecture.md`.  
Technical design specification explaining how role naming (`Event Manager`, `Event Coordinator`), the dedicated Providers subsection, hiding `Investor`, and removing `"Event Coordinator"` from Venue Staffing work across API, Web, and Mobile (`app#396`, `app#397`, `api#429`).

---

## 1. Feature Overview & Objectives

- **Purpose:**
  1. **Three Core Foxer Roles (`api#429`, `app#396`):** Standardize the top-level role catalog across Web and Mobile to the **3 main Foxer roles**: **Provider Foxer** (`providerFoxer`), **Venue Foxer** (`venueFoxer`), and **Event Foxer** (`eventFoxer`), hiding **Investor / Partner Foxer** (`investor`) and folding **Event Coordinator** (formerly **Organizer**, `organizer`) into **Provider Foxer** as a dedicated Provider subsection alongside **Equipment & Gear**, **Talent & Services**, and **Live Entertainment**.
  2. **Rename Organizer to Event Coordinator (`app#396`):** Rename the **Organizer** provider sub-role to **Event Coordinator** (*executing event logistics and managing on-site operations*) across role badges, provider subsections, and `/foxer/apply` tabs.
  3. **Remove Event Coordinator from Venue Staffing (`app#397`):** Remove `"Event Coordinator"` from Venue Staffing options when creating or editing a venue so Event Coordinators are hired/appointed separately rather than bundled as generic venue staff.
- **Scope:**
  - `fox-passport-republic-api`
  - `fox-passport-republic-app`
  - `fox-passport-republic-mobile`

---

## 2. How The New Feature Works

- **Domain Model & Backward Compatibility:**
  - Database `RoleType` enum values (`venueFoxer`, `eventFoxer`, `providerFoxer`, `organizer`, `investor`) remain unchanged in PostgreSQL/Prisma so all existing users, JWT/session claims, permissions, appointments, and applications continue working seamlessly without destructive migrations.
  - Display labels map `eventFoxer` -> `"Event Manager"` and `organizer` -> `"Event Coordinator"` across Web and Mobile role catalogs, badges, application forms, and dashboards.
  - Each `RoleCatalogEntry` carries a `section: "main" | "provider"` discriminator:
    - **Main Roles (`section: "main"`):** `venueFoxer` (**Venue Foxer**) and `eventFoxer` (**Event Manager**).
    - **Providers Subsection (`section: "provider"`):** `providerFoxer` (**Provider**) and `organizer` (**Event Coordinator**).
    - **Hidden:** `investor` (**Partner Foxer**) is omitted from active role selection catalogs and cross-links.
- **Venue Staffing Validation (`fox-passport-republic-api` & clients):**
  - Removes `"Event Coordinator"` from `GET /venues/catalog` (`staff` array in `venue.controller.ts`) and from Mobile `_presets['staffing']` in `venue_studio_page.dart`.
  - Strips/rejects `"Event Coordinator"` (case-insensitive) in `VenueSvc.createVenue` and `VenueSvc.updateVenue` staffing input normalization so new or updated venues cannot assign `"Event Coordinator"` through the venue staffing list while keeping existing database rows intact.

---

## 3. How It Collides & Integrates With The Project

- **Affected Layers:**
  - **API (`fox-passport-republic-api`):** `src/modules/venue/venue.controller.ts` (venue catalog staffing options), `src/modules/venue/venue.service.ts` (staffing normalization/filtering).
  - **Web App (`fox-passport-republic-app`):**
    - `src/shared/constants/roles.ts` (`ROLE_BADGE` labels for `eventFoxer` and `organizer`).
    - `src/shared/data/roleCatalog.ts` (`ROLES` titles, descriptions, `section: "main" | "provider"`, and removal of `investor` from active onboarding catalog).
    - `src/features/onboarding/components/OnboardingClient.tsx` (renders Main Roles and a dedicated **Providers** subsection, hides `investor`).
    - `src/features/role-application/components/FoxerApplicationClient.tsx`, `HostApplicationClient.tsx`, `MayorApplicationClient.tsx` (updates `"Organizer"` -> `"Event Coordinator"`, `"Event Foxer"` -> `"Event Manager"`, and removes `"Investor"` links).
    - `src/shared/components/layout/user-menu/types.ts` (hides `Partner Foxer Hub` investor entry when not applicable).
  - **Mobile (`fox-passport-republic-mobile`):**
    - `lib/shared/roles/role_catalog.dart` (renames `Event Foxer` -> `Event Manager`, `Organizer` -> `Event Coordinator`, adds `isProviderSection`, removes `investor` entry).
    - `lib/features/spaces/presentation/pages/venue_studio_page.dart` (removes `'Event coordinator'` from `_presets['staffing']`).
- **Architectural Boundary Rules:**
  - Preserves Clean Architecture boundaries (`pnpm validate`, `pnpm validate:rbac`) across API and Web App, and feature isolation in Flutter Mobile.

---

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart TD
  subgraph UI_Layer["Web & Mobile Presentation Layer"]
    Onboarding["Onboarding Role Selection\n(Main Roles vs. Providers Subsection)"]
    AppForms["Role Application Wizards\n(Provider, Event Coordinator, Event Manager, Venue Foxer)"]
    VenueStudio["Venue Studio / Builder\n(Staffing Presets without Event Coordinator)"]
  end

  subgraph Server_Layer["API Controller & Service Layer"]
    VenueCtrl["VenueController.getCatalog"]
    VenueSvc["VenueSvc.createVenue / updateVenue"]
    RoleReqSvc["RoleRequestService.submitApplication"]
  end

  subgraph Data_Layer["PostgreSQL / Prisma Data Layer"]
    RoleEnum["RoleType Enum\n(venueFoxer, eventFoxer, providerFoxer, organizer)"]
    VenueTable["Venue.staffing (String[])"]
  end

  Onboarding -->|"opens application"| AppForms
  AppForms -->|"POST /role-requests/apply"| RoleReqSvc
  RoleReqSvc -->|"persists RoleRequest"| RoleEnum
  VenueStudio -->|"GET /venues/catalog"| VenueCtrl
  VenueStudio -->|"POST / PUT /venues"| VenueSvc
  VenueSvc -->|"filters out Event Coordinator"| VenueTable
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  autonumber
  actor User as Citizen / Applicant
  participant Onboarding as Onboarding Role Picker
  participant Form as FoxerApplicationClient
  participant API as FoxPassport API

  User->>Onboarding: Opens Step 3 (Choose your role)
  Onboarding-->>User: Displays Main Roles (Venue Foxer, Event Manager) & Providers Subsection (Provider, Event Coordinator)
  User->>Form: Selects "Event Coordinator" under Providers
  Form->>API: POST /api/v1/role-requests/apply (roleType: "organizer")
  API-->>Form: 201 Created (Application Pending)
```

---

## 5. Data Contracts & Interfaces

```typescript
export type RoleCatalogSection = "main" | "provider";

export interface RoleCatalogEntry {
  type: string;
  slug: string;
  roleType: string;
  section: RoleCatalogSection;
  href: string;
  color: string;
  icon: string;
  title: string;
  desc: string;
  responsibilities: string[];
  requirements: string[];
}
```

---

## 6. Security, Permissions & Access Control

- **Permission Stability:** `ROLE_TYPE_GRANTS`, `EVENT_ORGANIZER_PERMISSIONS`, and `VENUE_ORGANIZER_PERMISSIONS` remain untouched so existing authorization checks (`can()`, `AppointmentAccess`) continue enforcing identical security boundaries.
- **Staffing Input Sanitization:** `VenueSvc` sanitizes `staffing` arrays on venue creation and updates to ensure `"Event Coordinator"` cannot be injected into venue staffing lists.
