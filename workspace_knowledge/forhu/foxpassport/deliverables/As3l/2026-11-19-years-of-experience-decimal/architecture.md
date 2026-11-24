---
title: Years of Experience keeps what was typed (app#327) — architecture
status: active
updated: 2026-11-19
created_by: As3l
updated_by: []
---

# Years of Experience keeps what was typed (app#327) — architecture

## How it works today

- Three role applications have a Years of Experience field. Each `onChange` runs `value.replace(/\D/g, "")`, which deletes the `.` in `2.5` and joins the digits on either side into `25`:
  - Provider (optional): `handleProviderExperienceChange` in `src/features/role-application/components/FoxerApplicationClient.tsx`. It also clamps to 0–100.
  - Organizer (required): an inline `onChange` in the same file, which clamps to 100.
  - Event Foxer (optional): `handleExperienceChange` in `src/features/role-application/components/HostApplicationClient.tsx`, with no cap.
- Stripping on every keystroke can't be fixed by keeping only the leading digits (`match(/^\d*/)`). Typing `2`, `.`, `5` one key at a time gives `"2."` → `"2"` → `"25"`.
- **API (no change):** `role-request.controller.ts` rejects a Provider or Organizer `experience` that isn't an integer from 0 to 100. eventFoxer `experience` isn't checked there and is stored as sent (the app sends a string).

## Change (app only)

- New `src/features/role-application/utils/yearsOfExperience.ts`:
  - `WHOLE_YEARS_MESSAGE` = "Enter whole years (0–100)".
  - `yearsOfExperienceError(raw)` returns `null` for an empty value or a whole number from 0 to 100, and the message otherwise.
  - `toYearsOfExperience(raw)` returns the number, or `undefined` when the value is empty or invalid.
- **What each field does now:** the value is stored exactly as typed. An invalid value shows the message under the field (`aria-invalid` / `aria-describedby`). The step's `validate` returns it too, so `ApplicationWizard` blocks Next and Submit with a toast. `pattern="[0-9]*"` is removed, so the browser's generic message doesn't show first.
- `IconField` gets an optional `error` prop.
- **Submit:**
  - Provider sends `toYearsOfExperience(...)`. An empty value is left out.
  - Organizer sends `toYearsOfExperience(...)`. The field is `required`, so the value is never empty.
  - Event Foxer still sends the string. It can only be a whole number now.

## Collisions and integration

- No other open As3l branch touches `role-application/`.
- **Caching:** none. The apply pages are client forms.
- **Auth:** unchanged.
- **Mobile** (finding F7) has the same behaviour. It is a separate repo and a follow-up.

```mermaid
flowchart LR
  T["User types 2.5"] --> S["state.experience = '2.5' (unchanged)"]
  S --> E{"whole number 0-100?"}
  E -- no --> M["'Enter whole years (0–100)' under field; Next/Submit blocked"]
  E -- yes --> P["submit experience: 2 / 3 ... (number)"]
```
