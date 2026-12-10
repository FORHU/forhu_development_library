---
title: Sign-up popup - password hint, clear errors, errors with terms unticked
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Sign-up popup - password hint, clear errors, errors with terms unticked

## Status and resume point

- **State:** done (merged into `staging`: `app#243` (2026-11-09), `library#114` (2026-11-06); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - issue app#242 created and on the board; branch created from `origin/staging` (As3l, 2026-11-06)
  - before screenshots taken; the mobile missing-confirm bug confirmed in the browser (As3l, 2026-11-06)
  - schema, popup, mobile and reset changes made, plus tests; all five checks pass; browser QA matches every expectation (As3l, 2026-11-06)
  - code review passed; commit `8e4c18f9`; [PR #243](https://github.com/FORHU/fox-passport-republic-app/pull/243) to `staging`, CI `Lint, Build & Test` passed (As3l, 2026-11-06)
- **Next steps:**
  1. Review and merge PR #243 (manual); merging closes #242.
  2. Ask QA to update the password test case to 12 characters (BUG-27).
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: [#114](https://github.com/FORHU/forhu_development_library/pull/114), merged to `staging` 2026-11-06); `fox-passport-republic-app`: `fix/signup-form-errors`, pushed, clean
- **Issues:** `fox-passport-republic-app#242` (https://github.com/FORHU/fox-passport-republic-app/issues/242), board status `Dev - Done` (open until PR #243 merges to `staging`)
- **Blockers and open questions:** none. Decided: keep the 12-character rule (BUG-27); QA's "16" is the old rule.
- **Last verified:** 2026-12-10

## Objective

Fix three Low-severity QA failures in the sign-up popup:
- show the password rules before submit
- give clear "<Field> is required" errors on an empty submit, including Confirm Password, with one generic toast
- show all field errors even when the terms box is unticked (the native `required` tooltip currently blocks the submit)

The `/auth` mobile sign-up uses the same schema and gets the same fixes.

## Affected repositories

- `fox-passport-republic-app`: the sign-up schema, the sign-up popup, the `/auth` mobile sign-up, the reset-password confirm, and tests

## Requirements

- **In scope:**
  - `signupSchema` and `resetPasswordSchema` messages and confirm handling
  - `PASSWORD_HINT` from `PASSWORD_MIN`
  - the terms checkbox in the schema; `noValidate` on the forms
  - the generic toast and focus on the first invalid field
  - the mobile Confirm Password field; the mobile hint stays visible next to an error
- **Out of scope:** changing the password rule (it stays 12–128 chars with all four character types); the login and forgot-password messages

## Acceptance criteria

See app#242.

## Testing requirements

`pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`; the browser QA steps at desktop and mobile width and on `/auth`.

## Dependencies and open questions

None.

## Implementation notes

Root causes:
1. The popup's PASSWORD field passed no `hint`, and the mobile field swapped the hint for the error.
2. `z.email("Invalid email address")` also caught the empty value. `confirmPassword: z.string()` accepted `""`, and the object `.refine` is skipped in zod 4 while other fields fail (it needs `when`). `onInvalid` toasted only the first error.
3. The terms checkbox had a native `required` in a form without `noValidate`, so the browser cancelled the submit before react-hook-form ran.
4. The mobile `SignupView` had no Confirm Password field, so its submit failed on a hidden field.

## QA outcomes

- `pnpm validate`: passed.
- `pnpm lint`: passed. 0 errors; the 89 warnings were already there, and none is on a changed line.
- `pnpm type-check`: passed.
- `pnpm test`: passed (103 files, 734 tests), including the new `signupFormValidation.test.tsx` (8) and two reset cases in `passwordPolicy.test.ts`.
- `pnpm build`: passed.
- PR #243 CI: passed.
- Browser (Chrome via Playwright; the sign-up request was intercepted). The popup at 1280px and 390px, and `/auth` at 390px:
  - the hint is visible before submit
  - empty submit with terms ticked: the five "required" errors and one toast, with focus on Full Name
  - empty submit with terms unticked: all six errors and no native tooltip
  - a valid form sends `sign-up/email`; on `/auth` it sent nothing before the fix
- Skipped in the browser: forgot/reset and login, because they send real emails or sign-ins. The reset schema is unit-tested, and the login form and schema are unchanged.

## Known limitations

- Editing Password after Confirm doesn't re-check the mismatch until the next change or submit. This was already the case.
- Sign-up collects a username, but `realSignup` doesn't send it. This was already the case and is out of scope.
- The QA test case still expects 16 characters.

## Permanent documentation updated

None yet.
