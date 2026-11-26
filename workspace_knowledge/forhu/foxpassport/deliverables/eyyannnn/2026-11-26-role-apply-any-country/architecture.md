---
title: Role applications outside the Philippines, architecture
status: active
updated: 2026-11-26
created_by: eyyannnn
updated_by: []
---

# Role applications outside the Philippines: architecture

## How it works

- **Documents:** `KycDocument` (`nbi`, `tinId`, `birPermit`, ...) keeps its file field names; only the labels change, to neutral names with no country-specific text.
- **Tax number:** the Venue application gets a tax country (ISO-2), defaulting to the applicant's profile country (else PH). The app reads `GET /locations/countries/:code/tin-formats` (`issuesTin`, `message`, `formats[{label, mask, example, pattern, rule}]`, from api `utils/tax-id-formats.ts`) to label the field, show the example, and check the value the same way the API does. The draft sends `tinCountry` with `tinNumber`.

## How it collides with the project

- **API contract:** unchanged. `checkTin` already validates `tinNumber` against `tinCountry`, and an application without `tinCountry` is checked as PH, so older app builds keep working.
- **Venue requires a TIN** (`REQUIRED_APPLICATION_FIELDS`), even for a country with `issuesTin: false` (AE). The app keeps the field required; noted as a known limitation.
- **Web:** has its own tax country picker; unchanged.

```mermaid
sequenceDiagram
  participant App
  participant API
  App->>API: GET /locations/countries/{cc}/tin-formats
  API-->>App: label, example, patterns
  App->>App: check tinNumber against patterns
  App->>API: POST role request (tinNumber, tinCountry)
  API->>API: checkTin(tinCountry)
```
