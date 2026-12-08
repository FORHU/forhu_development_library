---
title: Fox Stamp Band Overflow Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Fox Stamp Band Overflow Deliverables & Implementation Plan

## 1. Deliverables Breakdown

- Width estimate in `FoxStamp.tsx` sized for the widest band font.
- Tests in `src/__tests__/gamification/foxStamp.test.tsx` for the names that overflowed on dev and for wide vs. narrow letters.
- PR to `staging` closing app#495.

## 2. Step-by-Step Implementation Process

- [x] Phase 1 (contracts): none needed; props unchanged.
- [x] Phase 2 (server): none.
- [x] Phase 3 (UI): per-character width table, letter spacing counted, safety margin.
- [x] Phase 4 (verification): fox stamp tests; full `pnpm test`; `pnpm validate`; ESLint on changed files; `tsc` (no errors in `src`); the real component rendered in Chromium and every name measured inside the band.
- [ ] Phase 5 (delivery): PR to `staging`, CI (lint, validate, build, test), owner review and merge; check on dev after the next release.

## 3. Acceptance Criteria

- [x] No Venue or Place name extends past the band, whichever font the browser uses.
- [x] Short names keep size 21 and are not stretched.
- [x] Tests with long (20+ letters) and short names.
- [ ] Checked on the passport grid, stamps page and a public profile on dev after release.
