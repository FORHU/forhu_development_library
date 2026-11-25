---
title: Account-setup password visibility toggle — deliverables
status: active
updated: 2026-11-25
created_by: As3l
updated_by: []
---

# Account-setup password visibility toggle — deliverables

## Steps

1. [x] Add `showPassword` / `showConfirmPassword` state and `PasswordVisibilityToggle` to both password fields in `AccountSetupForm.tsx`.
2. [x] Tests in `accountSetup.test.tsx`: hidden by default; each eye toggles its own field; the value is kept; submitting after toggling sends the same values.
3. [x] Checks: `pnpm type-check`, `pnpm lint`, `pnpm validate`, the account-setup test file (build skipped as a localized UI change).
4. [x] `/code-reviewer`, then commit, push and open a PR to `staging` linked to #419 (PR mode `auto`).

## Acceptance criteria (#419)

- [ ] The password is hidden by default.
- [ ] Clicking the eye icon reveals the entered password.
- [ ] Clicking again hides it.
- [ ] The value is kept when toggling.
- [ ] The toggle does not interfere with form submission or validation.
- [ ] The icon changes between eye and eye-off, and the styling matches the other password fields.
- [ ] Works on desktop and mobile (button target, no hover-only behaviour).
