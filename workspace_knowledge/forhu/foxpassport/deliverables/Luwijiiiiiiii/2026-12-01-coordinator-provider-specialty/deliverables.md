---
title: Event Coordinator as a Provider specialty Deliverables & Implementation Plan
status: active      # active | completed | deprecated
updated: 2026-12-01
created_by: Luwijiiiiiiii
updated_by: []
---

# Event Coordinator as a Provider specialty Deliverables & Implementation Plan

api#527. Design: [architecture.md](architecture.md).

---

## 1. Deliverables Breakdown

- API: specialty-based eligibility, vetted ways to get the specialty, migration, `/profile` flag, ADR 0005 update.
- Web: one helper for Coordinator checks; Provider form with clearance; non-Providers routed to the Provider form.
- Mobile: `isEventCoordinator` on the user; spaces keyed off it; Provider draft with clearance; wizard redirect.

---

## 2. Step-by-Step Implementation Process

### Phase 1: Contracts & Data Schema
- [x] `provider_foxer_applications.backgroundClearanceFileId`; migration moves existing Coordinators.

### Phase 2: Core Server Logic & API Endpoints
- [x] Appointments and search check the specialty; apply and approval rules; profile guard; `/profile` flag; losing Provider or the specialty ends Appointments.

### Phase 3: Frontend Client & UI Components
- [x] Web helper and screens; application form.
- [x] Mobile user flag, held roles, Provider draft, wizard redirect, ARB string.

### Phase 4: Automated Verification & Quality Gates
- [x] API unit tests (appointment, partner-role-rules, provider-specialty-edit, retired roles).
- [x] Web `event-coordinator.test.ts`; mobile `coordinator_specialty_test.dart`, `role_wizard_test.dart`.
- [ ] DB-backed API tests (blocked locally; CI).

### Phase 5: Staging Review & Delivery Gate
- [ ] Luwijiiiiiiii tests end to end; `/code-reviewer`; PRs to `staging`; CI green; never merge.
- [ ] Step 2 ticket: remove `organizer` from `RoleType` after the mobile release.

---

## 3. Acceptance Criteria

- [ ] Only Providers with `event_coordinators` can be appointed as organizers.
- [ ] Existing Coordinators keep accounts, Appointments and history.
- [ ] The specialty always comes with a clearance and admin review.
- [ ] Web and mobile show Coordinator screens from `isEventCoordinator`.
