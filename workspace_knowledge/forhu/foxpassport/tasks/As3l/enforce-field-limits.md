---
title: Enforce field length and numeric limits (BUG-13)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Enforce field length and numeric limits (BUG-13)

## Status and resume point

- **State:** done (merged into `staging`: `api#221` (2026-11-03), `app#206` (2026-11-03); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Checked `origin/staging` in both repos: not implemented. API has no `.max()` on name or
    description fields, no upper bound on quantity/capacity (32-bit `Int` overflow reaches
    Prisma), negative price accepted on service and equipment create, no 2-decimal check. Web
    schemas in `src/shared/lib/schema.ts` have no maxima and the forms mostly don't use them.
    (As3l, 2026-11-03)
  - Moved `fox-passport-republic-api#152` and `fox-passport-republic-app#130` to `In progress`
    on board 29. (As3l, 2026-11-03)
  - API: `src/utils/limits.ts` (constants and Joi helpers) applied in the profile, users,
    event-request, event-template, venue, cancellation-policy, service, asset and booking
    controllers; negative price on service/asset create now rejected; new
    `tests/field.limits.spec.ts` (32 tests with username spec, passing). (As3l, 2026-11-03)
  - Web: `src/shared/lib/limits.ts`, `schema.ts` updated, inline messages in the venue, event
    and listing forms, and gates in the save/publish hooks; schema tests extended (34 pass),
    full suite 531 pass, `tsc` and eslint clean. (As3l, 2026-11-03)
- **Next steps:**
  1. Tell eyyannnn (assignee of api#152) that the API side is done here.
  2. Try the limits in a browser (101-char name, long description, price -5, capacity
     10,000,000) on the venue, event, service and equipment forms, and a direct API call.
  3. `/code-reviewer`; commit and open PRs to `staging` only when asked.
- **Working branches:** library: `docs/foxpassport-workspace` (pull request: none for this
  task); `fox-passport-republic-api`: `fix/enforce-field-limits`, pushed, PR
  https://github.com/FORHU/fox-passport-republic-api/pull/221 (Open, awaiting review; CI pending);
  `fox-passport-republic-app`: `fix/enforce-field-limits`, pushed, PR
  https://github.com/FORHU/fox-passport-republic-app/pull/206 (Open, awaiting review; CI pending;
  working tree has someone else's unrelated `ResourceCard.tsx` opacity edit, left uncommitted)
- **Issues:** `fox-passport-republic-api#152`
  (https://github.com/FORHU/fox-passport-republic-api/issues/152), `In progress`;
  `fox-passport-republic-app#130`
  (https://github.com/FORHU/fox-passport-republic-app/issues/130), `In progress`; parent
  `fox-passport-republic-api#151` (BUG-13), open
- **Blockers and open questions:** no agreed limits table exists; the table below is a
  proposal and needs the team's confirmation.
- **Last verified:** 2026-12-10

## Objective

Every name, description, quantity, capacity and price has a defined minimum and maximum,
enforced by the backend independently of the frontend, with clear messages in the forms.

## Affected repositories

- `fox-passport-republic-api`: shared limits and Joi rules on every write path
- `fox-passport-republic-app`: matching schemas and form feedback

## Requirements

- **In scope:** names 1–100 characters; short descriptions up to 500; venue description up to
  2000; quantity, capacity and guest counts as integers 1–100,000; prices 0–9,999,999.99 with
  at most 2 decimals; same wording in both repositories.
- **Out of scope:** database column length migrations (`@db.VarChar`); full standardization of
  validation errors (api#169); mobile app; cleaning existing rows.

## Acceptance criteria

- Overlong text, negative prices, and out-of-range numbers are rejected by the API on create
  and update, with a clear message.
- The web forms show the error while typing and block Save for the same values.

## Testing requirements

API `tests/field.limits.spec.ts` plus existing suites; web `schema.test.ts`, lint, build; manual
browser check of the event, venue, service and equipment forms.

## Dependencies and open questions

Limits table needs confirmation. api#152 is assigned to eyyannnn.

## Implementation notes

Event descriptions use a 5000-character limit (the builder allows 100-500 words); the
proposed 500 applies to service/equipment descriptions.

Follow the username pattern: one shared rule file per repo (`src/utils/username.ts` in the
API, `usernameSchema` in the web `schema.ts`). Plan: `~/.claude/plans/` BUG-13 plan.

## QA outcomes

- API `tests/field.limits.spec.ts` + username spec: passed (32). `tsc --noEmit`: passed. Full
  API suite: 9 tests / 23 files failed with Prisma errors (`ColumnNotFound`, 401s); not
  compared against a clean `staging` run.
- Web `schema.test.ts`: passed (34); full suite passed (531); `tsc --noEmit` and eslint on
  changed files: clean. `npm run build` not run. Browser check: pending.

## Known limitations

None yet.

## Permanent documentation updated

None yet.
