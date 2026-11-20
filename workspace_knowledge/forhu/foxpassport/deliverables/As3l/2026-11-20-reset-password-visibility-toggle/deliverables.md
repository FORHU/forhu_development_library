---
title: Show/hide toggle on the Reset Password fields (app#361) — deliverables
status: active
updated: 2026-11-20
created_by: As3l
updated_by: []
---

# Show/hide toggle on the Reset Password fields (app#361) — deliverables

1. **Form:** in `ResetPasswordForm.tsx`, import `PasswordVisibilityToggle` and add two separate visibility states. Wire `type` and `trailing` on New Password and on Confirm New Password, following `SignupForm.tsx`.
2. **Test:** add `src/__tests__/auth/resetPasswordToggle.test.tsx`. Both fields start hidden, each toggle reveals only its own field, and clicking a toggle again hides the field.
3. **Verification:** `pnpm type-check`, `pnpm lint`, `pnpm vitest run src/__tests__/auth` (uppercase `C:\` cwd). `pnpm validate` and `pnpm build` are skipped because the change is localized to one component.
4. **Delivery:** PR to app `staging`, linked to #361 (PR mode `auto`). Then a browser check.

## Acceptance criteria

- [ ] New Password and Confirm New Password each show an eye icon at the right edge of the field.
- [ ] Clicking an eye shows that field's text, and clicking it again hides it.
- [ ] Each toggle changes only its own field.
- [ ] The password hint, validation messages and the modal layout are unchanged.
