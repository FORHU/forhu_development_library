---
title: Show/hide toggle on the Reset Password fields (app#361) — architecture
status: active
updated: 2026-11-20
created_by: As3l
updated_by: []
---

# Show/hide toggle on the Reset Password fields (app#361) — architecture

## How it works today

- The desktop auth modal shows `ResetPasswordForm.tsx` ("Enter your reset code") after Forgot password. It has three `TextField`s: Reset code, New Password and Confirm New Password. Both password fields are fixed at `type="password"` and have no eye icon.
- Login (`LoginForm.tsx`) and Signup (`SignupForm.tsx`) already pass `PasswordVisibilityToggle` (an `IconButton` with `aria-pressed`, named "Show password") into `TextField`'s `trailing` slot, with one `useState` per field.
- The mobile reset screen in `MobileAuthPage.tsx` already has separate toggles (`showPw`, `showConfirmPw`), so it isn't part of this change.

## Change (app only)

- `ResetPasswordForm.tsx`: add `showPassword` and `showConfirmPassword` states. Each password field switches between `type="text"` and `type="password"` and gets its own `PasswordVisibilityToggle` in `trailing`.
- `resetPasswordSchema`, `PASSWORD_HINT`, `autoComplete="new-password"`, the error messages and the submit flow stay unchanged.

## Collisions and integration

- **Open PR #369** (`fix/password-toggle-contrast`) changes `PasswordVisibilityToggle.tsx` (colour) and `TextField.tsx` (autofill). This task only uses those components and doesn't edit them, so neither PR conflicts with the other. When #369 merges, the reset modal gets its contrast fix automatically.
- **Auth and caching:** no change. This is a client-only UI state.

```mermaid
flowchart LR
  F[ResetPasswordForm] --> N["New Password TextField"]
  F --> C["Confirm TextField"]
  N -- trailing --> T1["PasswordVisibilityToggle (showPassword)"]
  C -- trailing --> T2["PasswordVisibilityToggle (showConfirmPassword)"]
```
