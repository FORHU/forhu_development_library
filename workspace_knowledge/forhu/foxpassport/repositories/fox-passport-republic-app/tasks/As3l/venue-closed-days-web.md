---
title: Closed days while creating a venue on the web
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Closed days while creating a venue on the web

## Status and resume point

- **State:** done (merged into `staging`: `app#479` (2026-12-04), `app#477` (2026-12-04), `api#557` (2026-12-02), `app#453` (2026-12-02); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Confirmed the web create flow has no closed days, and that the API accepts `blockedDates` on create and update without changes (see architecture §2) (As3l, 2026-12-04).
  - Created the branch from the latest `origin/staging` (`40f09cb7`) (As3l, 2026-12-04).
  - Implemented the Availability calendar (`VenueClosedDaysPicker`), the store's `closedDays`, and `blockedDates` in the draft and publish payloads. Moved the calendar helpers to `helpers/calendar.ts` (As3l, 2026-12-04).
  - Added tests and ran the five checks (see QA outcomes) (As3l, 2026-12-04).
  - `/code-reviewer` passed with no blockers. Committed `ad1eda04`, pushed, and opened [app#479](https://github.com/FORHU/fox-passport-republic-app/pull/479) to `staging` on request, before the browser check (As3l, 2026-12-04).
- **Next steps:**
  1. Manual browser check: follow [deliverables §4](../../../../deliverables/As3l/2026-12-04-venue-closed-days-web/deliverables.md#4-manual-browser-test).
  2. Lead review and merge of app#479 (manual). Resolve the conflict with app#477, whichever merges second.
  3. Mark done once merged into `staging`.
- **Working branches:**
  - Library: `docs/As3l-foxpassport-workspace` (no pull request).
  - `fox-passport-republic-app`: `feat/venue-closed-days-web` (pushed), clean.
- **Pull request:** [app#479](https://github.com/FORHU/fox-passport-republic-app/pull/479), Open (awaiting review). CI "Lint, Build & Test" passed (3m14s).
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README.
- **Issues:** none; the developer chose not to create one. The mobile side was mobile#506.
- **Blockers and open questions:** none. It will conflict with app#477 (coverage area) in the same store, hook and payload, whichever merges second.
- **Last verified:** 2026-12-10

## Objective

On the web, the venue owner picks the days the venue is closed while creating it, as on mobile. Booking already refuses those days.

## Affected repositories

- `fox-passport-republic-app`: closed-days calendar in the venue builder; `blockedDates` in the create and update payloads.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-12-04-venue-closed-days-web/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-12-04-venue-closed-days-web/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-12-04-venue-closed-days-web/diagrams.md)

## Requirements

- **In scope:**
  - The Availability calendar in venue creation, with the same look, copy and behaviour as mobile's Venue Studio step.
  - `blockedDates` in the draft and publish payloads.
- **Out of scope:**
  - API changes, which aren't needed.
  - The edit screen's calendar, which already exists.
  - Range blocking at creation.
  - Coverage area and the polygon picker (app#477).

## Acceptance criteria

See [deliverables §3](../../../../deliverables/As3l/2026-12-04-venue-closed-days-web/deliverables.md#3-acceptance-criteria).

## Testing requirements

- Vitest: `useVenueBuilder` payloads and the `VenueClosedDaysPicker` component.
- Run `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test` and `pnpm build`.
- The manual browser check.

## Dependencies and open questions

None.

## Implementation notes

Send `blockedDates` in the create and update body, as mobile does. The web does not call `POST /venues/:id/blocked-dates` once per day after create.

## QA outcomes

Run on 2026-12-04 from an uppercase `C:\` cwd:

| Check | Result |
|---|---|
| `pnpm validate` | Passed |
| `pnpm type-check` | Passed |
| ESLint (`src/features/venue`) | Passed: 0 errors. The 9 warnings are all in files this task didn't touch. |
| `pnpm vitest run src/features/venue` | Passed: 44 tests, including 7 new ones |
| `pnpm test` | 1508 passed, 1 failed (pre-existing, see below) |
| `pnpm build` | Passed |
| Manual browser check | Pending |

The `pnpm test` failure is `src/__tests__/data/permissions.test.ts`, "same names, same order". It isn't caused by this change: it compares the web's permission names with the local API clone, and it skips in CI, where that clone isn't present. The local API clone already has api#557's names, and the web side of that work (app#453) isn't on `staging` yet.

## Known limitations

- No range picker at creation, as on mobile. Ranges can be set on the edit page once the venue is saved.
- The web always sends `blockedDates`, even empty, while mobile leaves it out when no day is chosen. This is on purpose: it lets reopening every day clear a saved draft's closed days (see architecture §3).

## Permanent documentation updated

- Project [architecture.md](../../../../architecture.md) deliverables index.
