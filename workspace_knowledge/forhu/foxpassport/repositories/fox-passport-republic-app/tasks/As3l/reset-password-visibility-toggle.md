---
title: Show/hide toggle on the Reset Password fields (app#361)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Show/hide toggle on the Reset Password fields (app#361)

## Status and resume point

- **State:** done (merged into `staging`: `app#372` (2026-11-23), `app#369` (2026-11-23); archived by rmValdez, 2026-12-10)
- **Done so far:** Linked app#361 (assigned to As3l, already `In progress` on the board). Created `feat/reset-password-visibility-toggle` from `origin/staging` at `b46c6fd3`. The clone was on `fix/password-toggle-contrast` (PR #369, clean tree), which was left as it was. (As3l, 2026-11-20) Implemented per deliverables.md: two `PasswordVisibilityToggle`s with separate state in `ResetPasswordForm.tsx`. Added `src/__tests__/auth/resetPasswordToggle.test.tsx`. Checks: auth vitest passed (16 files, 149 tests), type-check passed, eslint on the changed files passed; `validate` and `build` skipped (localized; CI builds). `/code-reviewer`: pass. Committed `c0be9c18`, pushed, and opened PR #372 to `staging`, linked to #361 via `addCloseIssueReferences`. (As3l, 2026-11-20)
- **Next steps:** 1. Browser check (acceptance criteria in deliverables.md). 2. The lead reviews and merges PR #372 (manual).
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `feat/reset-password-visibility-toggle` (from `origin/staging` at `b46c6fd3`), pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/372, Open (Awaiting review), CI pass (Lint, Build & Test, 3m32s).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#361` (https://github.com/FORHU/fox-passport-republic-app/issues/361), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Add a separate show/hide (eye) toggle to New Password and to Confirm New Password on the desktop Reset Password modal, so users can check what they typed. Validation and layout stay the same.

## Affected repositories

- `fox-passport-republic-app`: `src/features/auth/components/ResetPasswordForm.tsx`, plus a new test `src/__tests__/auth/resetPasswordToggle.test.tsx`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-20-reset-password-visibility-toggle/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-20-reset-password-visibility-toggle/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-20-reset-password-visibility-toggle/diagrams.md)

## Requirements

- **In scope:** the desktop reset modal (`ResetPasswordForm.tsx`).
- **Out of scope:** the mobile reset screen (`MobileAuthPage.tsx`), which already has toggles, and the toggle's colour (PR #369).

## Acceptance criteria

See [deliverables.md](../../../../deliverables/As3l/2026-11-20-reset-password-visibility-toggle/deliverables.md#acceptance-criteria).
