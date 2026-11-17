---
title: Country-aware TIN format (app#299) Feature Architecture
status: active
updated: 2026-11-17
created_by: As3l
updated_by: []
---

# Country-aware TIN format (app#299) Feature Architecture

## 1. Overview

- **Problem:** The Venue Foxer TIN field shows `000-000-000-000` and accepts any text. The API accepts only `/^\d{1,9}$/`, so applicants are refused at Submit after uploading every document (E2E WEB-MAYOR-APPLICATION-007). The Provider Foxer form caps the TIN at 9 digits but shows the same 12-digit placeholder.
- **Goal:** Applicants pick a **Tax country**. The TIN field then masks input to that country's format, and the app and API check it with the same rules.
- **Scope:** `fox-passport-republic-api` (format table, endpoint, validation, `tinCountry` column) and `fox-passport-republic-app` (Venue Foxer and Provider Foxer forms).

## 2. How it works

- **Format table:** `api/src/utils/tax-id-formats.ts` lists, per ISO country code, the accepted TIN formats as `{ label, mask, pattern }`.
  - The data follows the CRS "top countries" TIN reference (`top-20-crs-countries.pdf`, about 33 countries) exactly: its formats and examples, `(x/y)` read as "one of" and `(x)` as optional. Passports and the PH UMID are left out.
  - The one addition: the Philippines accepts 9 or 12 digits.
  - A country that does not issue a TIN, such as the UAE, has `issuesTin: false`.
  - A country that is not listed uses the fallback: letters, digits, spaces and `-`, 4–20 characters, no mask.
- **Endpoint:** `GET /locations/countries/:countryCode/tin-formats` returns the formats with `pattern` as a regex source string. The app holds no second copy of the table.
- **Hint and error:** under the TIN, a muted hint lists every accepted format by name (for example "PAN: ABCDE1234F · Aadhaar: 1234 5678 9012"). The API's message shows in red once the field has been left, or when Continue finds it invalid or empty.
- **One country per form:** `CountryField` (after Business / Venue Name) is the only country picker. `PhoneField` and `TinField` take it as a prop. A change rehomes the phone digits and clears the TIN. It is stored as `tinCountry`.
- **Phone numbers:** the Venue Foxer contact number (new shared `PhoneField`) and the profile phone format as typed for the picked country, through a shared `PhoneNumberInput` (`libphonenumber-js` AsYouType for the format, `input-format` for the caret, fully controlled with a synchronous onChange).
  - The value is E.164. The API checks the contact number with `normalizePhone`, the same rule as the profile, and stores E.164.
- **Masking:** `react-imask` dynamic masks. The field gets every mask for the country, and IMask picks the one that fits what is typed (for example PH `000-000-000` versus `000-000-000-000`, India PAN `aaaaa0000a` versus Aadhaar `0000 0000 0000`).
- **Validation:** `validateTin(country, value)` runs in the API controller. The app runs the same check from the served patterns and blocks the wizard step with the same message.
- **Storage:**
  - The TIN is stored compacted: separators removed, letters uppercased.
  - `tinCountry` (ISO alpha-2) is a new nullable column on `VenueFoxerApplication` and `ProviderFoxerApplication`.

## 3. Integration and collisions

- **API:** `role-request.controller.ts` replaces its regex check. `tinCountry` defaults to `PH` when missing, so the mobile app and older web builds keep working.
- **Database:** `tinCountry String?` is a nullable add, so there is no backfill and no lock risk. Existing rows read as PH.
- **App:**
  - A new shared `TinField` (country `SearchableDropdown` plus `IMaskInput`), used in `MayorApplicationClient.tsx` and `FoxerApplicationClient.tsx`.
  - The country list reuses `fetchCountries()`. The default country comes from the profile country (`useProfile`).
- **Libraries:**
  - `react-imask` / `imask` 7.6.1 (MIT) are new app dependencies.
  - No checksum library: none has a Philippine TIN rule. `stdnum` (MIT) can add checksums later.
- **Not changed:** the KYC documents (TIN ID, BIR permit, NBI) stay Philippine-specific, and admin review screens show the stored TIN as before.

## 4. Data flow

```mermaid
sequenceDiagram
  autonumber
  actor U as Applicant
  participant F as TinField (app)
  participant L as API /locations
  participant C as RoleRequestController
  participant DB as Postgres
  U->>F: Picks Tax country (pre-filled from profile)
  F->>L: GET /countries/PH/tin-formats
  L-->>F: masks + patterns
  U->>F: Types TIN (masked as typed)
  F->>F: Continue → validate against patterns
  U->>C: Submit application (tinNumber compact, tinCountry)
  C->>C: validateTin(tinCountry ?? "PH", tinNumber)
  C->>DB: save tinNumber + tinCountry
```

## 5. Contracts

```ts
// GET /locations/countries/:countryCode/tin-formats
interface TinFormatsResponse {
  success: true;
  data: { issuesTin: boolean; formats: { label: string; mask: string; pattern: string }[] };
}
// POST role application data (venueFoxer, providerFoxer)
interface TinFields { tinNumber?: string; tinCountry?: string /* ISO alpha-2, default "PH" */ }
```

## 6. Security

- The endpoint is public reference data with no auth, like the existing country, state and city lists.
- The server validation stays authoritative; the app check is only for quick feedback.
