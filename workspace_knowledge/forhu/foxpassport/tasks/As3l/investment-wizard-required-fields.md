---
title: Investment Studio wizard — required Equipment Details (BUG-14)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Investment Studio wizard — required Equipment Details (BUG-14)

## Status and resume point

- **State:** done (merged into `staging`: `app#212` (2026-11-03), `api#224` (2026-11-03); archived by rmValdez, 2026-12-10)
- **Done so far:** plan approved; both issues moved to `In progress` on board 29; task branches created from `origin/staging` (As3l, 2026-11-03). API: `investment.controller.ts` requires category and quantity (1–100,000) for physical inventory, trims title/description with plain messages, drops blank optional text, answers create and edit with `sendValidationError` (`fields[]`); `tests/investment.validation.spec.ts` (8 tests) (As3l, 2026-11-03). App: `features/investment/utils/wizardValidation.ts` (`stepErrors`, `firstInvalidStep`, `apiFieldErrors`); wizard flags every bad Step 2 field inline (`FieldControl`/`FieldError`, `aria-invalid`, focus first), errors clear as fixed, draft restore clamped to the first incomplete step, blank usage terms/condition not sent, API `fields` mapped back to their step, submit and upload errors through `apiError`; tests updated and added (As3l, 2026-11-03)
- **PRs (on request):** committed (`c3a479b` API, `667d90c1` app), pushed, PRs opened to `staging`: api#224 (`Closes #154`, eyyannnn cc'd in the body) and app#212 (`Closes #131`), cross-linked (As3l, 2026-11-03)
- **CI:** api#224 "Lint, Build & Test" and Vercel passed; app#212 "Lint, Build & Test" passed (As3l, 2026-11-03)
- **Next steps:** browser check (list under Testing requirements) and a manual API call; then mark done and move the issues to `Dev - Done`; team lead reviews and merges
- **Working branches:** library: `docs/foxpassport-workspace` (pull request: none for this task); `fox-passport-republic-app`: `fix/investment-wizard-required-fields`, pushed, PR https://github.com/FORHU/fox-passport-republic-app/pull/212; `fox-passport-republic-api`: `fix/investment-wizard-required-fields`, pushed, PR https://github.com/FORHU/fox-passport-republic-api/pull/224; both trees clean
- **Issues:** `fox-passport-republic-app#131` (https://github.com/FORHU/fox-passport-republic-app/issues/131), board status `In progress`; `fox-passport-republic-api#154` (https://github.com/FORHU/fox-passport-republic-api/issues/154, assignee eyyannnn), board status `In progress`; parent BUG-14
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

The Investment Studio wizard must not move past Step 2 (Equipment Details) until its required fields are valid, must highlight each bad field with an actionable message while keeping entered values, and the API must reject incomplete physical-inventory submissions on its own.

## Affected repositories

- `fox-passport-republic-api`: required physical-inventory fields and field-specific 400s on `POST`/`PATCH /v1/investments`
- `fox-passport-republic-app`: step gate, inline errors and draft restore in `CreateInvestmentWizard`

## Requirements

- **In scope:** physical inventory Step 2 rules shared by both repos: title 3–120 (trimmed), category required, quantity integer 1–100,000, description 10–2,000 (trimmed); item condition, usage terms and dispatch policy optional (blank = not provided). Venue-equity Step 2 errors shown inline with their existing rules. Draft restore can't land past an incomplete step. Submit errors through `getApiErrorMessage`, with API `fields[]` mapped back to the fields.
- **Out of scope:** venue-equity and location rules on the API; the controller's catch block returning service errors as 400; Prisma schema; mobile (doesn't call this endpoint).

## Acceptance criteria

- Empty or invalid Step 2 + Continue (or the stepper) stays on Step 2, highlights every bad field with a message, and keeps typed values.
- `POST /v1/investments` with physical inventory and missing category, quantity, title or description returns 400 `{code:"VALIDATION", fields:[...]}` and creates nothing.

## Testing requirements

API: `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`, new `tests/investment.validation.spec.ts`. App: `pnpm validate`, `lint`, `type-check`, `test`; browser check of `/foxer/create-investment`.

## Dependencies and open questions

api#154 is assigned to eyyannnn; tell them before opening the API PR.

## Implementation notes

`origin/staging` already had a toast-only Step 2 gate (`637f1a6a`); the gaps were weaker client rules than the API, one-at-a-time toasts, an unchecked draft-restored step, and raw API text. Title keeps the API's 120 maximum (not `NAME_MAX` 100) so existing hubs stay editable. Plan: `C:\Users\Admin\.claude\plans\pasted-content-id-ba2b-area-investment-moonlit-nebula.md` (local).

## QA outcomes

- API: `investment.validation` + `investment.manage` specs 28 passed; `pnpm validate`, `validate:rbac`, `build` passed; eslint on touched files clean. `pnpm lint`: 2,733 prettier errors, all in files this task didn't touch (pre-existing). `pnpm test`: 1,383 passed, 9 failed in 23 DB/auth integration files (Prisma/auth setup, none touch investments; pre-existing as in BUG-13/BUG-23).
- App: `pnpm validate`, `type-check`, `lint`, `build` passed; `pnpm test` 84 files / 602 tests passed (investment feature 20).
- Browser check and manual API call: pending.

## Known limitations

- Step 3 (map pin, target venue) errors stay toast-only; there is no single input to highlight.
- The API's `quantityTotal` now has the shared 100,000 maximum (was unbounded).

## Permanent documentation updated

None yet.
