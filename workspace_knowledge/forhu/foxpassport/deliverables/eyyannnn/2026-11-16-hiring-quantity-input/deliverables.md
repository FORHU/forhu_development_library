---
title: Gear booking quantity, 1 to 999 Deliverables & Execution Plan
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# Deliverables and plan

- [x] **API rule** (`bookingQuantity()`, 999) on create and price-preview, 18 tests. PR api#376.
- [x] **Mobile field** (`_QuantityStepper`), 4 widget tests. PR mobile#441.
- [x] **Verification:** API build, validate, validate:rbac, lint, 2205 tests; mobile format, analyze, isolation, 1657 tests.
- [ ] **Delivery:** owner's go-ahead, merge both, then move #382 to To QA and close it.
- [ ] **Phone check:** numeric keyboard and focus behaviour on a device.

## Acceptance criteria

- [x] Users can type a quantity.
- [x] Only whole numbers from 1 to 999 are accepted in the app.
- [x] The API refuses decimals, zero, negatives, text and anything above 999.
- [ ] Checked on a phone.
