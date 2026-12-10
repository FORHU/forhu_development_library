---
title: FE — Display clear, actionable validation and operation errors (BUG-23)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# FE — Display clear, actionable validation and operation errors (BUG-23)

## Status and resume point

- **State:** done (merged into `staging` at commit `10f894c8`; `app#137` closed & QA Verified; archived by rmValdez, 2026-12-10)
- **Done so far:** plan approved; shared `getApiErrorMessage` / `uploadErrorMessage` (`src/shared/lib/apiError.ts`); `POST_MAX` limit and post-edit/publish check; post, comment, vote, upload (`useFileUpload`, `ChatPanel`, `ComposePostBox`), fee-rule save/deactivate and booking-edit errors use the helper; end-after-start checks in event schema, promotions, booking edit, fee rule (As3l, 2026-11-03)
- **Next steps:** browser check of the four reproduction steps; `/code-reviewer`; remaining date forms (`BookingConfigurationClient`, `MatchConfig`) and generic "Something went wrong" fallbacks if wanted; then commit, PR to `staging` (`Closes #137`)
- **Working branches:** library: `docs/foxpassport-workspace`; `fox-passport-republic-app`: `fix/clear-validation-errors` (from `origin/staging`); uncommitted `ResourceCard.tsx` edit carried from another task, not part of this task, never commit it here.
- **Issues:** `fox-passport-republic-app#137` (https://github.com/FORHU/fox-passport-republic-app/issues/137), board status `In progress`; parent BUG-23; BE counterpart `fox-passport-republic-api#169` (eyyannnn)
- **Blockers and open questions:** API limit for post content (5,000) to be confirmed with BE owner.
- **Last verified:** 2026-12-10

## Objective

Replace raw or unhelpful error text with plain-language, actionable messages for invalid post content, event/booking date ranges, uploads, and fee-rule saves, consistently across affected forms.

## Affected repositories

- `fox-passport-republic-app`: all changes.

## Requirements

- **In scope:** shared error helper, post length limit and message, date-range checks, upload error mapping, fee-rule save errors.
- **Out of scope:** API response standardization and server logging (api#169); BUG-13 field limits ([enforce-field-limits](../../../../tasks/As3l/enforce-field-limits.md)).

## Acceptance criteria

- Over-5,000-character post edit, invalid date range, failed upload, and fee-rule validation failure each show a clear message saying what to correct.
- No raw Joi text, "Request failed with status code", or 5xx internals shown.

## Testing requirements

`pnpm type-check`, `pnpm lint`, `pnpm test` (new tests for the helper); manual browser check of the four reproduction steps.

## Dependencies and open questions

api#169 may later add `code` / `fields[]`; the helper must tolerate it.

## Implementation notes

Plan: `C:\Users\Admin\.claude\plans\pasted-content-id-61d1-area-error-wiggly-dusk.md` (local).

## QA outcomes

- `tsc --noEmit`: passed. `vitest run`: 83 files / 592 tests passed. `eslint src/`: no output (clean).
- Browser check: pending.

## Known limitations

None yet.

## Permanent documentation updated

None yet.
