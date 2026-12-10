---
title: Password visibility toggle on Google account setup
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Password visibility toggle on Google account setup

## Status and resume point

- **State:** done (merged into `staging`: `app#438` (2026-11-26), `library#178` (2026-11-25); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - The plan was approved. Linked #419, moved it to In progress and created the branch from `origin/staging` (As3l, 2026-11-25).
  - Added `PasswordVisibilityToggle` to both password fields in `AccountSetupForm.tsx`, plus 2 tests (As3l, 2026-11-25).
  - `/code-reviewer` passed with no blockers. Committed `dd22cadd`, pushed, and opened PR [#438](https://github.com/FORHU/fox-passport-republic-app/pull/438) to `staging`, linked to #419 with GraphQL (As3l, 2026-11-25).
- **Next steps:**
  1. CI on #438 passed (As3l, 2026-11-25).
  2. Manual browser check: `/account-setup` with a password-less Google account, on desktop and at mobile width.
  3. Review and merge, which is the owner's call.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: [#178](https://github.com/FORHU/forhu_development_library/pull/178), merged into `staging` 2026-11-25). `fox-passport-republic-app`: `fix/419-account-setup-password-toggle`, from `origin/staging`, pushed, working tree clean.
- **PR mode:** `auto` (visibility: `ready`), from the project README.
- **Issues:** `fox-passport-republic-app#419` (https://github.com/FORHU/fox-passport-republic-app/issues/419), board status `Dev - Done` (set on the board; checked 2026-11-25).
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Give the PASSWORD and CONFIRM PASSWORD fields on `/account-setup` (the page a Google account sees when it has no password) the same eye / eye-off toggle that the other password fields have.

## Affected repositories

- `fox-passport-republic-app`: `AccountSetupForm` and its tests.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-25-account-setup-password-toggle/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-25-account-setup-password-toggle/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-25-account-setup-password-toggle/diagrams.md)

## Requirements

- **In scope:** both password fields on `/account-setup`. Reuse `PasswordVisibilityToggle`.
- **Out of scope:**
  - other forms, which already have a toggle
  - the mobile app
  - any API changes

## Acceptance criteria

See [deliverables.md](../../../../deliverables/As3l/2026-11-25-account-setup-password-toggle/deliverables.md#acceptance-criteria-419).

## Testing requirements

- `pnpm type-check`, `pnpm lint`, `pnpm validate`
- `pnpm test src/__tests__/auth/accountSetup.test.tsx`
- `pnpm build` skipped (localized UI change)

## Dependencies and open questions

None.

## Implementation notes

Follows `ResetPasswordForm`: per-field `useState` plus the `trailing` slot. Only the input `type` changes, and `register` is untouched.

## QA outcomes

- `pnpm test src/__tests__/auth/accountSetup.test.tsx`: passed (18/18, 2 new)
- `pnpm type-check`: passed
- `pnpm lint`: passed (0 errors; 86 existing warnings, none in the changed files)
- `pnpm validate`: passed
- `pnpm build`: skipped (localized change to one component)
- CI on #438 (Lint, Build & Test): passed
- Manual browser check: pending

## Known limitations

None yet.

## Permanent documentation updated

None needed.
