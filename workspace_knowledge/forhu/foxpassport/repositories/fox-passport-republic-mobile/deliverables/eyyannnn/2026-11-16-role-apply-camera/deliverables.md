---
title: Role applications on the phone Deliverables & Execution Plan
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# Role applications on the phone: deliverables and plan

## Deliverables

1. The role sheet button says "Apply" for in-app roles and "Continue on the web" only for Investor.
2. Documents and selfie can be taken with the camera or chosen from the gallery, in the apply form and when resubmitting.
3. Tests for the sheet, the choice, the failures and the label.

## Steps

- [x] **Phase 1: Contracts.** `PhotoCapture`, `PhotoPickResult`, `DevicePhotoPicker.failureFor`.
- [x] **Phase 2: Logic.** `DocumentRow` sheet, front camera for the selfie, error toasts, strings, iOS permission text.
- [x] **Phase 3: UI.** Role sheet label.
- [ ] **Phase 4: Verification.** format, gen-l10n, analyze, isolation scan, `flutter test` (all run locally; see the task record).
- [ ] **Phase 5: Delivery.** PR to `staging` (`Closes #437`), CI green, ask the owner before merge. **A real phone check is still needed** for the camera, the front lens and the denied-permission path.

## Acceptance criteria

- [x] Button label per role (tested).
- [x] Every document row offers camera or gallery (tested).
- [x] Selfie uses the front camera (tested at the interface; not on a device).
- [x] Denied or missing camera: a clear message, gallery still works (tested with a fake picker).
- [x] Resubmit offers the same choice.
- [x] Investor stays on the web.
