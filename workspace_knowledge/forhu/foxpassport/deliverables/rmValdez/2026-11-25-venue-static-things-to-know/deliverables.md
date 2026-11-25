---
title: Deliverables - Static Things to Know Section (api#433)
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: []
---

# Deliverables: Static "Things to know" Section (api#433)

Branch `fix/venue-static-things-to-know` in `fox-passport-republic-app`.

## Phase 1: Web
- [x] Remove hardcoded safety equipment and invented rules.
- [x] Cancellation text matches what the API refunds.
- [x] Tests: `src/__tests__/venue/houseRules.test.tsx` (5 cases).

## Phase 2: Checks
- [x] `validate`, `type-check`, `lint`, `build`; `test` except the known `permissions.test.ts`.
- [x] Browser check, desktop and phone width (local web, dev API).

## Phase 3: Delivery
- [x] Owner confirms the no-refund wording.
- [ ] QA confirms which area was meant.
- [x] PR app#423 to `staging`, CI passing, merged.
