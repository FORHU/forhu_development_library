---
title: FE — Venue confirmation warning from the actual event status (BUG-20)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# FE — Venue confirmation warning from the actual event status (BUG-20)

## Status and resume point

- **State:** done (merged into `staging`: `app#213` (2026-11-05); archived by rmValdez, 2026-12-10)
- **Done so far:** confirmed the bug in code: `EventsSection` shows "Missing venue confirmation"
  for every status except `"Ongoing"`, which event templates never have. Plan approved;
  branch created; #136 moved to `In progress`. (As3l, 2026-11-04)
  - Implemented: one mapper `mapTemplateToEventItem` (replaces the two copies and the unused
    `mapBackendEventToEventItem`); `venueConfirmationOf` fallback; `EventItem.venueConfirmation`;
    `EventsSection` branches on the real status (warning only when not `confirmed`, draft
    actions only on drafts, Edit on rejected, stats row on published, no `NaN%` bar); event
    `StatusBadge` display only; filter uses the five API statuses; the published card's edit
    icon now opens the editor and its no-op stats icon is removed. 19 new tests.
    `/code-reviewer`: pass, one should-fix applied (the dead buttons). (As3l, 2026-11-04)
  - Committed `8fc7d2a7`, pushed, opened PR
    [#213](https://github.com/FORHU/fox-passport-republic-app/pull/213) to `staging` with
    `Closes #136`, on request. CI `Lint, Build & Test` passed. (As3l, 2026-11-04)
- **Next steps:**
  1. Browser check of cases 1-8 (needs the API, database and app running locally); tick the
     checklist in PR #213.
  2. Agree the `venueConfirmation` field and rule (below) with eyyannnn for api#165; remove the
     fallback after it merges.
  3. Team lead review of PR #213 (merged manually, never by an agent).
- **Working branches:** library: `docs/foxpassport-workspace` (pull request: none);
  `fox-passport-republic-app`: `fix/venue-confirmation-warning` (from `origin/staging`
  `373bd61e`), clean, pushed; PR
  [#213](https://github.com/FORHU/fox-passport-republic-app/pull/213) Open (Awaiting review),
  CI passed.
- **Issues:** `fox-passport-republic-app#136`
  (https://github.com/FORHU/fox-passport-republic-app/issues/136), board status `In progress`;
  parent BUG-20; BE counterpart `fox-passport-republic-api#165` (eyyannnn).
- **Blockers and open questions:** does an event whose only venue is optional count as
  `missing`? (for eyyannnn)
- **Last verified:** 2026-12-10

## Objective

Show the venue confirmation warning on Creator Studio's event cards only when the event really
needs venue confirmation, and keep the status display consistent with the API's statuses.

## Affected repositories

- `fox-passport-republic-app`: all changes in this task. API changes are api#165 (eyyannnn).

## Requirements

- **In scope:** the issue #136 checklist: use the API's confirmation status; no warning for
  published events with an approved venue; consistent warning and status display (badge and
  filter).
- **Out of scope:** the API field, the data check and any data correction (api#165).

Shared contract, `venueConfirmation: "confirmed" | "pending" | "declined" | "missing"`, from
required (`isOptional = false`) `templateVenues` rows; the worst one wins:

| Row | Result |
|---|---|
| none, or `venueId = null` | `missing` |
| `matched`, `matchRequestStatus = pending` | `pending` |
| `matched`, `declined` | `declined` |
| `matched`, `accepted` or `secured` | `confirmed` |
| not matched, with `venueId` (attached directly; the attach step already required an approved affiliation or the venue owner) | `confirmed` |

## Acceptance criteria

- Published events with a confirmed venue show no warning and show the stats row.
- The warning shows only for `missing`, `pending` or `declined`, with text that says which.
- Draft actions ("Continue Editing", "Delete draft") show only on drafts.
- The event status badge doesn't offer a status menu; the filter lists the five API statuses.

## Testing requirements

Unit tests for the rule and for `EventsSection`; the repo's checks (validate, lint, type-check,
test); `next build` in CI; browser cases 1-8 from the plan.

## Dependencies and open questions

api#165 adds the field. Until it's on staging, the app works it out from `templateVenues`.

## Implementation notes

- Rule: `src/features/dashboard/mappers/venueConfirmation.ts` (remove the fallback when
  api#165 merges; see its TODO).
- Mapper: `src/features/dashboard/mappers/hostDashboard.ts` `mapTemplateToEventItem`, used
  by `HostDashboardClient` and `creator-dashboard/events/page.tsx`.
- Visible changes beyond the warning: the Creator Studio home now shows the created date,
  target city and category like the My Events page; "Delete draft" only on drafts.
- Open product question: `submitTemplate` accepts only `draft`, so whether a rejected event
  can be resubmitted after "Edit" is unclear.

## QA outcomes

2026-11-04, on `fix/venue-confirmation-warning`:

- `pnpm validate`: passed.
- `pnpm type-check`: passed.
- `pnpm lint`: passed.
- `pnpm test`: passed, 86 files and 620 tests (before the last fix). After the fix the 19
  dashboard tests passed again, with `tsc` and eslint on the touched folders clean.
- `pnpm build`: skipped locally (localized change); ran in CI on the PR.
- Final tree before commit: validate, lint, type-check passed; `pnpm test` 86 files, 621 tests
  passed.
- PR #213 CI `Lint, Build & Test` (includes `next build`): passed, 3m29s.
- Browser cases 1-8: pending (servers not running).

## Known limitations

The fallback duplicates the API rule until api#165 merges; remove it then.

## Permanent documentation updated

None yet.
