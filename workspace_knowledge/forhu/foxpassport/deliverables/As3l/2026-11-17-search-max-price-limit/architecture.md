---
title: Search Max Price limit Feature Architecture
status: active
updated: 2026-11-17
created_by: As3l
updated_by: []
---

# Search Max Price limit Feature Architecture

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/As3l/2026-11-17-search-max-price-limit/architecture.md`.
Fix for [app#286](https://github.com/FORHU/fox-passport-republic-app/issues/286).

---

## 1. Feature Overview & Objectives

- **Purpose:**
  - The `/search` Max Price filter had a hidden 500,000 clamp. It applied 400ms after typing stopped and showed no message, and the field accepted `e`, `-` and `+`.
  - `?maxPrice=` from the URL went to the API unchecked.
  - The API ran `Number(maxPrice)` straight into Prisma `lte`, so `abc` or `1e400` caused a 500, and a negative value returned nothing.
- **Scope:**
  - `fox-passport-republic-app`: the search filters and the search page.
  - `fox-passport-republic-api`: four browse endpoints.
  - Max Price only. The page has no Min Price input, so #286's "Min ≤ Max" criterion doesn't apply (user decision, 2026-11-17).

---

## 2. How It Works

- **One limit:** `PRICE_MAX = 9_999_999.99`. This is the existing listing price cap in app `src/shared/lib/limits.ts` and API `src/utils/limits.ts`. It replaces the 500,000 clamp, which made listings priced above 500k impossible to reach.
- **App:**
  - `src/shared/lib/limits.ts`:
    - `maxPriceError(raw)` reuses `priceField()`, so its messages match the listing forms.
    - `maxPriceParam(raw)` returns a safe URL value, or `""`.
  - `SearchFilters.tsx`:
    - Validation runs while you type, and the error is shown with `role="alert"` and `aria-invalid`.
    - Only a valid value is committed. Nothing is silently clamped.
    - The `e E + -` keys are blocked.
    - Helper text shows the maximum.
    - The slider keeps a 0–500,000 range, so it stays usable.
  - `SearchClient.tsx`: reads `maxPrice` through `maxPriceParam()`.
- **API:**
  - `maxPriceFilter(raw: unknown)` in a new file, `src/utils/price-filter.ts`. It returns a finite number above 0, clamped to `PRICE_MAX`. Anything else is `undefined`, which means no filter.
  - Used by `GET /users/foxers`, `/asset/browse`, `/service/browse` and `/event-templates/browse`.
  - **Decision:** the API ignores a bad filter rather than returning a 400, the same as `q` handling. Public links never fail.

---

## 3. How It Collides & Integrates With The Project

- **Affected layers:**
  - App: two components and the shared limits file.
  - API: four controllers and a new util. No service, repository or schema change.
- **Collisions:**
  - App #320 and API #374 (`fix/search-query-max-length`, in review) touch `SearchClient.tsx`, `limits.ts` and `search-terms.ts`. To avoid conflicts, the API helper lives in its own file, and the app edits stay away from the `q` lines.
  - The unused `src/features/search/hooks/useSearch.ts` is left unchanged.
