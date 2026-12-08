---
title: Public Place Stamps Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Public Place Stamps Deliverables & Implementation Plan

## 1. Deliverables Breakdown

`users.service.ts` allow-list; `tests/users.public-profile.spec.ts`; PR api#623.

## 2. Step-by-Step Implementation Process

- [x] Phase 1–2: allow-list extended.
- [x] Phase 3: none (clients already read the fields).
- [x] Phase 4: spec 6/6; validate, rbac, lint, build pass; full suite on a local test database (intermittent unrelated failures noted in the task).
- [ ] Phase 5: CI, review, merge; check on dev once a Place event is stamped.

## 3. Acceptance Criteria

- [x] Others see a Place stamp's name and city.
- [x] No date, event, Place id or address sent to others.
- [x] Venue stamps unchanged.
- [x] Test: a Place stamp viewed by another user and signed out.
