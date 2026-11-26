---
title: Venue Foxer contact number — fixed country-code prefix, PH mobile-only, E.164 storage — architecture
status: active
updated: 2026-11-26
created_by: As3l
updated_by: []
---

# Venue Foxer contact number — architecture

Issue: [fox-passport-republic-api#492](https://github.com/FORHU/fox-passport-republic-api/issues/492). Repos: app, api. Mobile (Flutter) is out of scope.

## Starting point

- **Web:** in the Venue Foxer application (`MayorApplicationClient`), `PhoneField` → `PhoneNumberInput` already keeps the calling code out of the editable text and emits E.164 (`+639171234567`). The code is shown only in the hint (`e.g. +63 905 123 4567`), which is easy to miss, so people type `0917…` or `+63…` themselves. Validation is `normalizePhone` (`src/shared/lib/phone.ts`), which accepts any valid number for the country selected in `CountryField` (stored as `tinCountry`), landlines included.
- **API:** `checkContactNumber` (`src/modules/role-request/role-request.controller.ts`) uses `normalizePhone` (`src/utils/phone.ts`) and stores E.164. A number without its `+code` is read as PH, even when `tinCountry` is something else. PH landlines are accepted.
- **Data:** rows written before the E.164 fix (api `10ee5d9`, 2026-10-28) may hold `09171234567` or `9171234567`. These are in `VenueFoxerApplication.contactNumber` and `UserProfile.phone`, and were never backfilled.

## Design

| Layer | Change |
|---|---|
| `app` `shared/lib/phone.ts` | `normalizeContactPhone(raw, country)`: `normalizePhone`, plus the number must be `MOBILE` when it is in `MOBILE_ONLY` (`PH`). |
| `app` `PhoneField.tsx` | Fixed `+<code>` prefix shown inside the field (`data-testid="phone-prefix"`, `aria-hidden`), after the icon, with a divider. It is not part of the input, so it can't be edited. The input's `paddingLeft` is `calc(4rem + <code length>ch + 1px)`. A screen-reader-only "Country code +63" is added to `aria-describedby`. Uses `normalizeContactPhone`. In a MOBILE_ONLY country the message is `Enter a valid mobile number for Philippines, like 905 123 4567.`. The hint no longer repeats the code. |
| `app` `PhoneNumberInput.tsx` | When the country is PH, a leading `0` (the national prefix) is ignored, so `0917…` → `917…`. A pasted `+number` with the field's calling code replaces the field with its national digits. This is shared with the profile page, which keeps its own code picker and gets no prefix adornment. |
| `api` `utils/phone.ts` | `normalizeContactPhone(raw, defaultCountry)` with the same `MOBILE_ONLY` rule. |
| `api` `checkContactNumber` | Default country = `data.tinCountry` (validated by `checkTin`, which runs first), falling back to PH. Calls `normalizeContactPhone` and stores E.164. |
| `api` `tools/backfill-contact-numbers.ts` | One-off, `--dry-run`, idempotent. Normalizes old rows to E.164 with `normalizePhone` (no mobile rule, so old landlines are kept). Rows already in E.164 are skipped, and rows that don't parse are reported and left alone. |

```mermaid
sequenceDiagram
  participant U as Applicant
  participant W as Web PhoneField
  participant A as API checkContactNumber
  participant DB as VenueFoxerApplication
  U->>W: picks Country PH, types 0917 123 4567
  W->>W: prefix "+63" shown, leading 0 dropped → value +639171234567
  W->>W: normalizeContactPhone: valid + MOBILE ✓ (landline → error, Continue blocked)
  W->>A: POST /role-requests { contactNumber, tinCountry: "PH" }
  A->>A: checkTin → checkContactNumber(default = tinCountry)
  A-->>U: 400 "Enter a valid Philippine mobile number…" (if not PH mobile)
  A->>DB: contactNumber = +639171234567
```

## Collisions and edge cases

- **Mobile app** sends numbers without a `+code`, which are still read as PH. A PH landline from mobile now gets a 400 with a clear message.
- **Profile phone** (`PUT /profile`) is unchanged: landlines are still allowed there, and only the shared leading-0 input fix applies.
- **Other countries** keep the current rule (any valid number). The `+<code>` prefix follows the selected country. Codes are at most 4 digits, so the fixed padding fits.
- **Pasted `+63 917…`:** the input takes digits only, so on its own it would keep `63` as typed digits (`+63 639…`). `PhoneNumberInput.onPaste` therefore parses a pasted `+number`. When its calling code matches the field's, the field is replaced with that number's national digits. A paste with another country's code falls through to normal digit parsing and shows the error.
- No schema change. The backfill writes only the existing columns.
