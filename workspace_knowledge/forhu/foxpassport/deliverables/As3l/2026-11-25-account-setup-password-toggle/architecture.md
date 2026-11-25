---
title: Account-setup password visibility toggle — architecture
status: active
updated: 2026-11-25
created_by: As3l
updated_by: []
---

# Account-setup password visibility toggle — architecture

Issue: [fox-passport-republic-app#419](https://github.com/FORHU/fox-passport-republic-app/issues/419)

## Current state

A Google account with no password is sent to `/account-setup`. `AccountSetupForm` (`src/features/auth/components/AccountSetupForm.tsx`) shows PASSWORD and CONFIRM PASSWORD as plain `type="password"` `TextField`s, with no way to show the password. The login, signup and reset-password forms already use `PasswordVisibilityToggle` (`src/features/auth/components/PasswordVisibilityToggle.tsx`) in `TextField`'s `trailing` slot.

## Design

- In `SetupFields`, add two local `useState(false)` flags, one per field, so each toggles on its own.
- Each password `TextField` gets `type={visible ? "text" : "password"}` and `trailing={<PasswordVisibilityToggle … />}`. This is the same pattern as `ResetPasswordForm`.
- `register(...)` is unchanged. Only the input's `type` attribute changes, so react-hook-form keeps the value and zod validation is untouched.
- The toggle is an `IconButton` (`type="button"`, `aria-pressed`, label "Show password"). It cannot submit the form and can be reached by keyboard and touch.

## Collision analysis

- Files: `AccountSetupForm.tsx` and `src/__tests__/auth/accountSetup.test.tsx` only.
- No API, schema, caching, routing or auth/session changes.
- Import stays inside the `auth` feature, so architecture validation is unaffected.
- No other open task of As3l touches these files.
