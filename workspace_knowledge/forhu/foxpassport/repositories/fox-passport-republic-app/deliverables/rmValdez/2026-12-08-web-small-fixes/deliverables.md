---
title: Web Small Fixes (app#482, app#470) Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Web Small Fixes (app#482, app#470) Deliverables & Implementation Plan

## 1. Deliverables Breakdown

- app#482: `RoleAssignmentControls.tsx` + 2 tests in `roleAssignment.test.tsx`; PR app#497.
- app#470: `MatchConfig.tsx` + 1 test in `matchConfigDetails.test.tsx`; PR app#498.

## 2. Step-by-Step Implementation Process

- [x] Phases 1–2 (contracts, server): none.
- [x] Phase 3 (UI): both fixes.
- [x] Phase 4 (verification): targeted tests; full `pnpm test`; `pnpm validate`; ESLint on changed files; `tsc` (no errors in `src`).
- [ ] Phase 5 (delivery): CI, owner review and merge.

## 3. Acceptance Criteria

- [x] app#482: two role changes in a row (platform and system role) without a reload; component tests.
- [x] app#470: every digit visible; + and − still work and stay aligned.
- [ ] Both checked in a browser on dev after release.
