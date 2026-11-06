---
title: Link form labels, name icon buttons, make the sign-up popup a real dialog
status: active
updated: 2026-11-06
created_by: As3l
updated_by: []
owner: As3l
---

# Link form labels, name icon buttons, make the sign-up popup a real dialog

## Status and resume point

- **State:** in progress. Implementation is finished and every automated check passes; the manual NVDA/VoiceOver pass by the developer is pending.
- **Done so far:**
  - Audited the auth popup, the other forms, the homepage buttons and the lint impact. Created issue app#237 and branch `fix/form-button-a11y` from `staging` (`54e88f4e`). (As3l, 2026-11-06)
  - Implemented the fix (details in Implementation notes). All checks pass, plus the browser checks, axe and Lighthouse. `/code-reviewer` passed. (As3l, 2026-11-06)
  - At the developer's request, committed `a436b642`, pushed, and opened PR #238 to `staging` (https://github.com/FORHU/fox-passport-republic-app/pull/238, Closes #237) before the NVDA pass. Checks before commit: lint, type-check, validate and tests (98 files, 708 tests) all passed. CI `Lint, Build & Test` passed. (As3l, 2026-11-06)
- **Next steps:**
  1. **Developer:** run NVDA (or VoiceOver) on the branch, for example with `pnpm build && npx next start`, then:
     - Open the sign-up popup from the header.
     - Tab through it. Expect "FULL NAME, edit, required", "Show password, toggle button, not pressed", and so on.
     - Check that a field error is read out.
     - Press Esc and check that focus is back on "Sign up".
     - Check the venue card hearts on `/?location=Manila`.
  2. If it passes, the task is `done`. Run the full test suite, commit, push, and open the PR to `staging` (`Closes #237`). Never merge it.
  3. PR #236 (alt text) also edits `eslint.config.mjs`. Whichever PR merges second needs a small merge in that file.
- **Working branches:** library: `docs/As3l-foxpassport-workspace`; `fox-passport-republic-app`: `fix/form-button-a11y`, pushed, clean. PR #238 is open and awaiting review; CI passed. The NVDA pass is still pending, and the task becomes `done` after it.
- **Issues:** `fox-passport-republic-app#237` (https://github.com/FORHU/fox-passport-republic-app/issues/237), board status `In progress`
- **Blockers and open questions:** The NVDA/VoiceOver pass can't be run by the agent and is waiting on the developer.
- **Last verified:** 2026-11-06

## Objective

Resolve QA's "Forms and buttons work with screen readers" failure:
- every form field has a linked label;
- every button has an accessible name;
- the sign-up popup behaves as a proper modal dialog;
- the label lint rules fail CI for the fixed areas.

## Affected repositories

- `fox-passport-republic-app`

## Requirements

- **In scope:**
  - the auth popup and the `/auth` mobile page;
  - the checkout contact fields, the booking forms, `DateRangePicker`, the location dropdowns and the hero search;
  - the `ListingCard` heart (labelled only, as the user decided; it stays not wired);
  - shared `TextField` / `IconButton`;
  - lint errors in the fixed folders and warnings elsewhere.
- **Out of scope:** admin, dashboard and onboarding forms. The user chose not to open a follow-up issue; see Known limitations.

## Acceptance criteria

See app#237.

## Testing requirements

- All five checks.
- A lint probe.
- Playwright checks: the button query, label clicks, dialog focus and Esc, and the accessibility tree.
- Lighthouse and axe.
- Manual NVDA/VoiceOver.

## Dependencies and open questions

None.

## Implementation notes

What was found:
- **Unlinked labels:** every auth form used a `<label>` without `htmlFor`. The login form used global ids `email` and `password`.
- **Password toggles:** they had `tabIndex={-1}` and no name.
- **Popup:** `AuthModal` was a custom div with no name, no focus trap, no Esc to close and no focus return. `TermsPrivacyModal` was portaled and had no dialog role.
- **The only unnamed button QA's query finds:** the `ListingCard` heart. It renders only in search mode (`/?location=`) and has no `onClick`. On plain `/`, every button already had a name.
- **Other user-facing forms:**
  - 16 checkout and booking labels were unlinked.
  - Voucher, special-requests, notes and cancel-reason fields were placeholder-only.
  - The guest steppers' buttons had no names.
  - `DateRangePicker`'s labels were unlinked, and its calendar icon was a clickable `<span>`.
  - `SearchableDropdown`'s trigger had no name.
  - The hero search's names didn't contain the visible labels "What", "Where" and "When".

Fixes:
- **Shared components (`src/shared/components/ui/`):**
  - `TextField` (new): `label` is required. It provides a `useId` id and `htmlFor`, `aria-required` (not native `required`, so zod keeps its messages), `aria-invalid`, and `aria-describedby` for the hint and the error. Errors render through `FieldError` (`role="alert"`). It has `leading` and `trailing` slots.
  - `IconButton` (new): `label` is required and becomes `aria-label`; the icon is `aria-hidden`; `type="button"` is the default; `pressed` sets `aria-pressed`.
  - `Input`: its type now requires `aria-label`, `aria-labelledby` or `id`.
  - `AuthInput` was removed; it was unused.
- **Auth forms (`features/auth/components/`):**
  - All five popup forms use `TextField`, with `autoComplete` values: `name`, `email`, `username`, `new-password`, `current-password` and `one-time-code`.
  - `PasswordVisibilityToggle` keeps one name, "Show password", plus `aria-pressed`, and it is keyboard-reachable.
  - Submit spinners have screen-reader text.
  - Icons and social SVGs are `aria-hidden`.
  - `AuthDialogTitle` makes each form's heading the dialog's title.
- **`AuthModal`:**
  - Now a Radix Dialog with `aria-modal`, a focus trap, Esc to close and an inert background.
  - It saves the opener in `onOpenAutoFocus` and refocuses it in `onCloseAutoFocus`. This is needed because the ~23 imperative triggers aren't Radix Triggers.
  - On open, focus goes to the first field. A view switch moves focus to the new view's first field.
  - Clicking a toast doesn't close the popup.
- **`TermsPrivacyModal`:**
  - A nested Radix dialog with a title, a description and its own focus return.
  - The scroll body is focusable, so keyboard users can meet the read-to-the-end rule.
  - The tabs have `aria-pressed` and say ", read" once read.
- **`MobileAuthPage` (`/auth`):** a local `MobileField`, with the same behaviour as `TextField` but the page's inline styles. Placeholder-only fields got hidden labels, and the password rule hint is linked to its field.
- **Booking, checkout and shared pickers:**
  - Labels are linked with `useId`.
  - Checkout fields have `autoComplete` `email` / `tel` / `street-address`.
  - Group labels for the calendar and the stepper became `<p>`.
  - The steppers are named "Decrease/Increase guests", and the count is a status region.
  - The voucher and textarea fields have `aria-label`s.
  - `DateRangePicker`'s calendar button is "Open calendar", and its error is linked and announced.
  - `SearchableDropdown` takes `id` and `labelId`, so the trigger reads "Country, Philippines".
- **Hero search:** "What, type of event", "Where, city", "When, {date}", and full-date names on the day buttons.
- **`eslint.config.mjs`:** `label-has-associated-control` and `control-has-associated-label` (recommended options, `depth: 3`) are errors in auth, booking, checkout, landing, search and `shared/components/ui`, and warnings elsewhere.
- **Formatting:** files that weren't Prettier-formatted on `staging` were edited without reformatting, so the diff only contains real changes.
- **Tests:**
  - `src/__tests__/auth/authModalA11y.test.tsx` (7 tests). A mutation check confirmed the focus-return test fails when focus return is removed.
  - `src/__tests__/ui/listingCardHeart.test.tsx`.
  - HeroSearch queries updated in `journey.test.tsx`.

## QA outcomes

Run on 2026-11-06 against a local production build with the local API.

- **Checks:**
  - `pnpm lint`: passed, 0 errors. 86 label warnings and 3 control warnings remain outside the fixed folders.
  - `pnpm type-check`: passed.
  - `pnpm test --run`: passed, 96 files and 700 tests before the new tests. The auth and UI suites, with the new tests, also passed: 119 auth tests and the heart test.
  - `pnpm validate`: passed.
  - `pnpm build`: passed.
- **Lint gate:** an unlinked label plus an icon-only button gave 2 errors (exit 1) in `features/auth/`, and only 2 warnings in `features/admin/`. The probes were then removed.
- **Browser** (Playwright with Chrome):
  - QA's button query returns 0 on `/`, `/?location=Manila`, the sign-up and login popups, and `/auth` login and sign-up at 390px.
  - Clicking a label focuses its field: 5/5 in sign-up, 2/2 in login, 2/2 on mobile login and 4/4 on mobile sign-up. The terms checkbox label opens the Terms dialog first, by design: reading it is required.
  - Popup:
    - It is `role=dialog`, `aria-modal=true`, named "Join the Hype" (login: "Vibe Check In").
    - Focus lands on FULL NAME on open.
    - 80 Tab and Shift+Tab presses: focus never left the dialog.
    - Esc closes it, and focus returns to the header's "Sign up".
    - The Terms dialog is named "The Republic Charter" and takes focus. Esc returns focus to the sign-up form, after a fix during verification.
  - Tab order: "FULL NAME, edit text, required", then "EMAIL ADDRESS", "USERNAME" and "PASSWORD" the same way, then "Show password, button, pressed=false", "CONFIRM PASSWORD…" and "I agree to the Terms…, checkbox, required".
  - An invalid email gets `aria-invalid=true`, with `aria-describedby` pointing to "Invalid email address", which has `role=alert`.
- **axe-core 4.10.2:** 0 violations on `/`, both popup views, search mode and `/auth`. Rules run: label, button-name, aria-dialog-name, aria-input-field-name, aria-toggle-field-name, nested-interactive, label-content-name-mismatch.
- **Lighthouse 12.6.1 accessibility:**
  - `/`: 100. `label`, `button-name` and `label-content-name-mismatch` pass; the last one failed last session.
  - `/?location=Manila`: 94. `button-name` passes. The failures are `color-contrast` and `heading-order` on the venue cards, which are unrelated to this task.
- **NVDA/VoiceOver:** Blocked for the agent; pending the developer.

## Known limitations

- The admin, dashboard and onboarding forms still have unlinked labels: 86 label and 3 control lint warnings. The lint rules are warnings there. The user chose not to open a follow-up issue.
- The `ListingCard` heart is named but not wired to saving, and it sits inside the card's link (a nested interactive element).
- The search-mode venue cards fail Lighthouse `color-contrast` (`text-gray-900` / `text-gray-500` on a dark background) and `heading-order`.
- On sign-up, errors appear while the user types (the form validates on change), so `role="alert"` announces them as the user types.
- The login "Remember me" checkbox is labelled but not wired to anything (pre-existing).
- Field errors in the popup now use the shared `FieldError` style (red-400 with an icon) instead of a red-500 span.

## Permanent documentation updated

None.
