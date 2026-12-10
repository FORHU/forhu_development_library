---
title: Country-aware TIN format (app#299)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Country-aware TIN format (app#299)

## Status and resume point

- **State:** done (merged into `staging`: `api#378` (2026-11-17), `app#330` (2026-11-17); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Researched TIN libraries. None masks and validates every country, and none has a Philippine TIN rule.
    - Chosen: `react-imask` for masking, plus a format table built from the CRS TIN reference.
    - User decisions: a Tax country picker stored as `tinCountry`; PH accepts 9 or 12 digits.
    (As3l, 2026-11-17)
  - Created the branches from `origin/staging`, moved #299 to In progress, and scaffolded the deliverables. (As3l, 2026-11-17)
  - API (uncommitted):
    - `src/utils/tax-id-formats.ts` (format table from the CRS reference plus PH and US EIN; `validateTin`, `compactTin`, `tinFormatsResponse`).
    - `GET /api/v1/locations/countries/:code/tin-formats`.
    - `checkTin` in the role-request controller, which now runs before documents are stored. `tinCountry` defaults to PH.
    - Migration `20261117100000_add_tin_country`.
    - `tests/tax-id-formats.spec.ts`.
    (As3l, 2026-11-17)
  - App (uncommitted):
    - `react-imask` ^7.6.1, `shared/components/ui/TinField.tsx`, `shared/lib/tin.ts`, `fetchTinFormats` in `shared/api/geo.ts`.
    - The Venue Foxer and Provider Foxer forms use `TinField`.
    - `src/__tests__/roles/tinField.test.tsx`.
    (As3l, 2026-11-17)
  - Checks, browser check and `/code-reviewer` done; see QA outcomes. (As3l, 2026-11-17)
  - Committed, pushed, and opened PRs to `staging`: API [#378](https://github.com/FORHU/fox-passport-republic-api/pull/378) and app [#330](https://github.com/FORHU/fox-passport-republic-app/pull/330). The full API suite passed just before the push (175 files, 2289 tests). (As3l, 2026-11-17)
  - Refinement (user request): the format table now follows the CRS PDF exactly, PH stays 9 or 12 digits. The TIN field shows the accepted formats as a hint and the API's message in red under the field (after blur, or when Continue finds it invalid or empty). (As3l, 2026-11-17)
    - Formats and examples are as written in the PDF: CA `12345678-9`, BR `12.345.6789-01`, SE and JP plain digits, ES DNI `(8/L/K)…(9/A)`, HK and FI check characters, CH without the `756` prefix rule.
    - Removed the extras that are not in the PDF: US EIN, the Taiwan 8-digit business number, the Vietnam 13-digit branch code.
  - One country (user request), the same day (As3l, 2026-11-17):
    - The form asks for the country once, in a new shared `CountryField` right after Business / Venue Name. It defaults to the profile country, or PH.
    - `PhoneField` and `TinField` lost their own pickers and follow it. A change keeps the phone digits under the new calling code (`rehomePhone`) and clears the TIN.
    - The Review step shows a Country row. The Provider form gets the same single Country field above its TIN.
    - App only; the API still stores `tinCountry` and the E.164 `contactNumber`.
  - Phone numbers (user request), the same day (As3l, 2026-11-17):
    - The Venue Foxer contact number and the profile phone now format as typed for the picked country.
    - Built on `libphonenumber-js` (already used) plus `input-format`, in a new shared `PhoneNumberInput`.
    - New shared `PhoneField` with a country-code picker defaulting to the profile country, an example hint, and an inline error that blocks Continue.
    - The profile's placeholder follows the country, and an empty phone starts on the profile country.
    - API: `checkContactNumber` (`normalizePhone`, stored as E.164; numbers without `+code` are read as PH for the mobile app). `tests/contact-number.spec.ts`; the Venue payloads in `provider-application-specialties.spec.ts` now carry a contact number.
    - `react-phone-number-input` was tried first and dropped. It reports changes from an effect, so fast input (0 ms keystrokes) dropped digits and hit "Maximum update depth exceeded".
- **Next steps:**
  1. CI passed on both PRs (2026-11-17): API #378 "Lint, Build & Test" (2m43s) and Vercel; app #330 "Lint, Build & Test" (5m2s), including the Next.js build, so the local advisory stop was local only. Next: the owner or team lead reviews and merges. The API #378 merges before, or together with, app #330.
  2. Library checkpoint (`/checkpoint`) to integrate these docs.
  3. Move #299 to `Dev - Done` after the merge.
  4. Follow-up: the checkout forms' phone inputs could get the same country format.
- **Working branches:**
  - Library: `docs/As3l-foxpassport-workspace`.
  - `fox-passport-republic-app`: `fix/tin-country-format`, from `origin/staging` `8ec2fbc3`. Commit `3ac570eb`, pushed. PR [#330](https://github.com/FORHU/fox-passport-republic-app/pull/330) (Closes #299), Open (awaiting review), not merged.
  - `fox-passport-republic-api`: `fix/tin-country-format`, from `origin/staging` `d4dbd16`. Commit `487b6b7`, pushed. PR [#378](https://github.com/FORHU/fox-passport-republic-api/pull/378), Open (awaiting review), not merged.
- **PR mode:** `auto` (visibility: `ready`; project README).
- **Issues:** `fox-passport-republic-app#299` (https://github.com/FORHU/fox-passport-republic-app/issues/299), board status `In progress`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

## Objective

The TIN field on the Venue Foxer and Provider Foxer applications should match a format the API accepts, for the applicant's tax country. Invalid TINs should be caught on the "Your business" step rather than at Submit (E2E WEB-MAYOR-APPLICATION-007).

## Affected repositories

- `fox-passport-republic-api`:
  - The TIN format table and checks.
  - The `GET /locations/countries/:countryCode/tin-formats` endpoint.
  - The `tinCountry` column.
- `fox-passport-republic-app`: the Tax country picker and masked TIN field on both forms.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-17-tin-country-format/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-17-tin-country-format/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-17-tin-country-format/diagrams.md)

## Requirements

- **In scope:**
  - The country-aware mask and format check on both forms and in the API.
  - The PH format: 9 or 12 digits.
  - No TIN for countries that issue none (UAE).
  - The fallback for unlisted countries.
- **Out of scope:**
  - Checksum validation.
  - The KYC document list (still Philippine-specific).
  - The mobile app; the API defaults to PH, so it keeps working.

## Acceptance criteria

See [deliverables.md §3](../../deliverables/As3l/2026-11-17-tin-country-format/deliverables.md).

## Testing requirements

- **API:** `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`.
- **App:** `pnpm validate`, `lint`, `type-check`, `test`, `build`.
- **Browser check:** PH, UK, India and UAE.

## QA outcomes

2026-11-17, As3l:

- **API:**
  - `pnpm validate`: passed.
  - `validate:rbac`: passed.
  - `build`: passed.
  - `test`: passed (174 files, 2262 tests), after the local test DB was migrated to the current schema. It had been missing earlier `staging` migrations.
  - `lint`: passed for every changed file. Full `pnpm lint` fails only on CRLF line endings in three untouched files (booking, cancellation-policy and venue controllers); those files are LF on `staging`, so this is a local checkout issue.
- **Migration:** `prisma migrate diff` from the migrated DB to the schema is empty. A throwaway test confirmed `123-456-789-000` + `ph` is stored as `123456789000` / `PH`.
- **App:**
  - `pnpm validate`: passed.
  - `lint`: passed (0 errors; the warnings were there before).
  - `type-check`: passed.
  - `test`: passed (127 files, 887 tests).
  - `build`: **blocked**. Compile, TypeScript and static generation (51 pages) completed, then Next.js stopped on its security-advisory check for Next 16.4.2. This is unrelated to this change.
- **Browser** (local, Chrome, Venue Foxer, 1440 px and 375 px):
  - PH placeholder `123-456-789 or 123-456-789-000`.
  - 10 digits mask to `123-456-789-0`, and Continue is blocked with "TIN must look like 123-456-789 or 123-456-789-000".
  - 12 digits mask to `123-456-789-000` and reach Documents.
  - Switching to India clears the TIN; the PAN placeholder appears and `abcde1234f` becomes `ABCDE1234F` (valid).
  - Not checked in the browser: the Provider Foxer form (same component, covered by the type-check), and a full Submit (to avoid leaving an application in the dev DB).
- **Refinement re-run (2026-11-17, As3l):**
  - API: `validate`, `validate:rbac` and `build` passed; changed-file lint clean; `test` passed (174 files, 2276 tests).
  - App: `validate` passed; `lint` 0 errors; `type-check` passed; `test` passed (127 files, 890 tests). `build` not re-run (blocked by the Next.js advisory stop, as above).
  - Browser (1440 and 375 px):
    - The PH hint reads "TIN: 123-456-789 or 123-456-789-000", and the placeholder is `123-456-789`.
    - No error shows while typing. After leaving the field, the red message appears and Continue is blocked. Typing the fix clears it, and 12 digits reach Documents.
    - The IN hint reads "PAN: ABCDE1234F · Aadhaar: 1234 5678 9012".
    - CA `123456789` is masked to `12345678-9` (valid).
- **Phone re-run (2026-11-17, As3l):**
  - API: `validate`, `validate:rbac` and `build` passed; changed-file lint clean; `test` passed after the Venue test payload fix (77 targeted tests; the full run had only those two failures before the fix).
  - App: `validate` passed; `lint` 0 errors; `type-check` passed; `test` passed (128 files, 902 tests).
  - Browser (1440 and 375 px):
    - Venue Foxer: the contact number starts on Philippines (+63), with placeholder `905 123 4567` and hint "e.g. +63 905 123 4567". `9171234567` shows as `917 123 4567`.
    - Switching to the US keeps the digits; `4155550132` shows as `415 555 0132` (valid).
    - `12345` shows "Enter a valid phone number for Philippines." and Continue is blocked.
    - Profile: the placeholder is `905 123 4567`, and typing gives `917 123 4567`.
    - 0 ms typing is correct, with no console errors.
- **One-country re-run (2026-11-17, As3l):**
  - App: `validate` passed; `lint` 0 errors; `type-check` passed; `test` passed (130 files, 907 tests: new `countryField` and `venueApplication` tests, `tinField` and `phoneField` reworked).
  - Browser (1440 and 375 px):
    - One country dropdown, in the order Business / Venue Name, Country, Contact Number, Complete Address, TIN.
    - PH: the phone shows `917 123 4567` and the TIN `123-456-789-000`.
    - Switching to India keeps the phone digits (`91712 34567`, hint `+91`), clears the TIN, and shows the PAN/Aadhaar hint. A bad TIN shows the message and blocks Continue.
    - The Provider form has one Country field and no Tax Country.
    - No console errors.
- **`/code-reviewer`:** two fixes applied.
  - An empty `tinCountry` is now treated as PH.
  - TinField defaults to PH when the country list fails to load.
