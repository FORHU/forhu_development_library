---
title: Role authorization gaps (api#608) Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-12-04
created_by: rmValdez
updated_by: []
---

# Role authorization gaps (api#608) Deliverables & Implementation Plan

Branch `fix/role-authorization-gaps` from `staging`. Design: [architecture.md](architecture.md).

---

## 1. Deliverables Breakdown

1. `become-host` removed.
2. Event Coordinator = Provider + specialty + approved application with clearance; no auto-earning; coordinator service listings restricted.
3. Match-request sender and recipient checks.
4. Optional admin `reason` in the role-change audit.
5. Regression tests, including S3 (revenue share kept after `investor` removal).

## 2. Step-by-Step Implementation Process

### Phase 1: Contracts
- [ ] Confirm every caller of `becomeHost`, `addRoleType`, `isEventCoordinator`, `COORDINATOR_SPECIALTY_SELECT`, `checkProviderService`.
- [ ] Repository query for "approved coordinator application with clearance".

### Phase 2: Server logic
- [ ] S1 removal (+ RBAC baseline if listed).
- [ ] S5: `isEventCoordinator` input + callers; `checkProviderService` skip; service create/update guard.
- [ ] Match requests: sender/recipient checks in `MatchRequestSvc.submit`.
- [ ] S2: optional `reason` through controller → service → audit.

### Phase 3: Frontend
- [ ] None in this PR (app#476 follows).

### Phase 4: Verification
- [ ] Tests listed in api#608.
- [ ] Update existing match-request, quotation, appointment and coordinator tests and seeds that relied on the old behaviour.
- [ ] `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test` (from the uppercase `C:\` path), `pnpm build`.

### Phase 5: Staging review & delivery
- [ ] `/code-reviewer`, PR to `staging` (`Closes #608`), PR mode `auto`.
- [ ] **Before release:** on the shared staging database, count earned `event_coordinators` rows, coordinator rows without an approved application + clearance, and services in `event_coordinators`; plan remediation.

## 3. Acceptance Criteria

As in [api#608](https://github.com/FORHU/fox-passport-republic-api/issues/608).
