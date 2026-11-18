---
title: Case-insensitive email login Deliverables & Execution Plan
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# Case-insensitive email login: deliverables and plan

## Deliverables

1. Valid credentials work whatever the casing of the email, on sign-in and sign-up.
2. A test that fails before the fix and passes after.
3. If stored data needs it, a reviewed migration plus a duplicate check.

## Steps

- [ ] **Phase 1: Reproduce.** Find why an uppercase email fails (stored case, or an unnormalized path). Reproduce with a test.
- [ ] **Phase 2: Fix.** Normalize consistently at registration and login; handle existing mixed-case rows safely (duplicate check first).
- [ ] **Phase 3: Client.** None expected (API only).
- [ ] **Phase 4: Verify.** `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`; report each as run, failed or skipped.
- [ ] **Phase 5: Delivery.** PR to `staging` (`Closes #167`), CI green, ask the owner before merge.

## Acceptance criteria

- [ ] `INVESTOR@EXAMPLE.COM` plus the correct password signs in the account registered as `investor@example.com`.
- [ ] A wrong-case password still fails.
- [ ] Normalization cannot authenticate as another user.
