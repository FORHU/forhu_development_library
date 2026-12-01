---
title: Type the gear booking quantity, 1 to 999 (mobile#382)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Type the gear booking quantity, 1 to 999

Saved at the project level because it touches two repositories.

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in review, not merged. Two PRs, both part of #382 (neither closes it alone): [mobile#441](https://github.com/FORHU/fox-passport-republic-mobile/pull/441) (commit `d5400ec`) and [api#376](https://github.com/FORHU/fox-passport-republic-api/pull/376) (commit `aec05b6`). Both verified locally. Not run on a phone.
- **Done so far:** (2026-11-16) issue #382 moved to In progress; **API:** the asset booking create and price-preview endpoints now refuse a quantity that is not a whole number from 1 to 999 (one shared rule, `bookingQuantity()`), 18 tests; **mobile:** the gear quantity on `ItemBookingPage` is now a tappable field with a numeric keyboard, whole numbers 1 to 999, refusing letters, decimals, a minus sign and anything above 999 as you type, an empty or zero entry shows "Enter a number from 1 to 999" and leaving the field restores the real quantity, plus and minus stay (plus disabled at 999), 4 new widget tests. (eyyannnn, 2026-11-16)
- **Next steps:** 1) ask the owner before merging #441 and #376; 2) after both merge, move #382 to To QA and close it; 3) a phone check of the numeric keyboard and focus behaviour.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request: none); `fox-passport-republic-api`: `fix/hiring-quantity-max` (pushed, PR #376, clean); `fox-passport-republic-mobile`: `fix/hiring-quantity-input` (pushed, PR #441, clean).
- **PR mode:** `auto` (ready; default, not overridden).
- **Issues:** `fox-passport-republic-mobile#382`, board `In progress`.
- **Blockers and open questions:** none. Only the gear booking quantity was changed; other quantity inputs (event template items, ad-hoc event items) were not.
- **Last verified:** 2026-11-16

## Objective

Let people type the gear quantity (whole numbers, 1 to 999) and have the API refuse anything else.

## Affected repositories

- `fox-passport-republic-mobile`: the quantity control and its tests.
- `fox-passport-republic-api`: the shared quantity rule on the two booking endpoints.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-11-16-hiring-quantity-input/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-11-16-hiring-quantity-input/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-11-16-hiring-quantity-input/diagrams.md)

## Requirements

- **In scope:** the editable field, the 1 to 999 limit on both sides, validation feedback.
- **Out of scope:** other quantity fields.

## Acceptance criteria

See the issue.

## Testing requirements

API: `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`. Mobile: `flutter gen-l10n`, format, `flutter analyze`, isolation scan, `flutter test`.

## QA outcomes

- API: build, validate, validate:rbac, lint exit 0; `pnpm test` 171 files, 2205 passed.
- Mobile: format 0 changed; analyze clean; isolation passed; `flutter test` 1657 passed.
- Not run on a phone.
