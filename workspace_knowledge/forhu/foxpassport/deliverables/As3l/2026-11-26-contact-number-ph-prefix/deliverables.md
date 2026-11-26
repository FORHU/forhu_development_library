---
title: Venue Foxer contact number — fixed country-code prefix, PH mobile-only, E.164 storage — deliverables
status: active
updated: 2026-11-26
created_by: As3l
updated_by: []
---

# Venue Foxer contact number — deliverables

Issue [api#492](https://github.com/FORHU/fox-passport-republic-api/issues/492) · branch `fix/contact-number-ph-prefix` in app and api.

## Phases

1. **Contracts:** no schema or API shape change. `contactNumber` stays a string in E.164, and the error messages are listed in [architecture.md](architecture.md).
2. **API:**
   - [ ] `normalizeContactPhone` + `MOBILE_ONLY` in `src/utils/phone.ts`
   - [ ] `checkContactNumber` uses `tinCountry` as the default country, plus the PH-mobile rule and message
   - [ ] `tools/backfill-contact-numbers.ts` (`--dry-run`, idempotent, manual-review list)
   - [ ] tests: `tests/phone.spec.ts`, `tests/contact-number.spec.ts`, and the backfill's row-mapping function
3. **Web:**
   - [ ] `normalizeContactPhone` in `src/shared/lib/phone.ts`
   - [ ] `PhoneField`: visible fixed `+<code>` prefix, widened padding, PH-mobile message, hint without the code
   - [ ] `PhoneNumberInput`: ignore a leading `0` for PH
   - [ ] tests: `src/__tests__/roles/phoneField.test.tsx`, plus the phone lib tests
4. **Verification:** app `type-check`, `lint`, `validate`, and the targeted tests. api `test`, `type-check`, and `lint`. A manual check at desktop and 375px.
5. **Delivery:** `/code-reviewer`, then PRs to `staging` (PR mode `auto`, never merged here), each linked to api#492. Running the backfill on staging or prod needs owner approval.

## Acceptance criteria

- With Country = Philippines, the field shows a fixed `+63` that can't be deleted or edited, and looks different from the typed digits.
- `0917 123 4567`, `917 123 4567` and `9171234567` all submit as `+639171234567`.
- PH landlines and short numbers block Continue on the web and get a 400 from the API.
- Another country shows its own code and accepts its valid numbers, as before.
- The API stores E.164 only. A no-code number with `tinCountry: "US"` is read as US.
- The backfill dry-run reports normalized, skipped and manual-review counts, and the real run changes only the normalized rows.
