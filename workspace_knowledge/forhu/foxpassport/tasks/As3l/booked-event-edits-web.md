---
title: Suppliers decline booked events, Event Foxers edit them, on web (app#318) + API date change
status: done
updated: 2026-11-25
created_by: As3l
updated_by: [As3l]
owner: As3l
---

# Suppliers decline booked events, Event Foxers edit them, on web

## Status and resume point

- **State:** done. Merged into `staging` on 2026-11-25: [api#487](https://github.com/FORHU/fox-passport-republic-api/pull/487) and [app#429](https://github.com/FORHU/fox-passport-republic-app/pull/429). #318 is closed. Some E2E catalogue cases are still to run (see Next steps).
- **Done so far:**
  - Planned (As3l, 2026-11-25). The API on `staging` already had decline, conflicts and swaps; date change was missing.
  - Decisions (As3l, 2026-11-25):
    - build the API date change in this task;
    - allow a date change any time the booking is editable;
    - write the E2E cases as a markdown catalogue;
    - no API issue (declined when drafted);
    - no PR yet.
  - **API, uncommitted on `feat/318-booked-event-edits`** (As3l, 2026-11-25):
    - date-change proposals: migration `20261126100000_add_event_reschedule_proposals`, `event-reschedule.service.ts`, `GET /event-transactions/event/:id/reschedule-preview` and `POST /event-transactions/event/:id/reschedule`;
    - `/proposals?include=reschedule`;
    - `clientId` and `pendingReschedule` on the booked-event read;
    - a swap is refused while a date change is pending;
    - `EVENT_EDIT_REQUEST`/`BOOKED` notifications now link to `/foxer/marketplace-requests`;
    - ADR 0010 amended (decision 3 scoped to swaps, new decision 6).
  - **Web, uncommitted on `feat/318-booked-event-edits`** (As3l, 2026-11-25):
    - Decline (busy/other) for Providers and Mayors in Marketplace Requests, with venue names shown;
    - "Needs your attention" on the dashboard and the events page;
    - `?eventId=` redirects to the Suppliers page;
    - Booked Suppliers panel: markers, find a replacement, withdraw, change date, open event chat, host decline;
    - the citizen's proposal card on `/booking/<id>`, including paying the difference with Stripe;
    - notification icons;
    - `ConfirmDialog` gains a `secondaryAction`.
  - E2E catalogue written: [event-booking-edits-e2e.md](../../repositories/fox-passport-republic-app/testing/event-booking-edits-e2e.md), with the 2026-11-25 run recorded.
  - api#487 and app#429 were merged into `staging` by the owner, and #318 was closed with board status `Merged at staging` (recorded by As3l, 2026-11-25).
  - Local DB `foxpassportrepublic` and `foxpassportrepublic_test`: all migrations applied with the developer's OK (12 from `staging` plus the new one).
- **Next steps:** (follow-ups after the merge)
  1. Walk the catalogue cases not yet run: the paid-booking and Stripe flows (D4–D6, D10, D11), A7, C7, C8, the SQL-deadline cases (D1, D12) and E6, E8, E10–E13.
  2. Propose a mobile parity issue for the date-change card (don't create it without asking).
- **Working branches:**
  - library: `docs/As3l-foxpassport-workspace` (pull request: [#178](https://github.com/FORHU/forhu_development_library/pull/178), merged into `staging` 2026-11-25)
  - `fox-passport-republic-api`: `feat/318-booked-event-edits`, PR [api#487](https://github.com/FORHU/fox-passport-republic-api/pull/487) merged into `staging` 2026-11-25; branch kept.
  - `fox-passport-republic-app`: `feat/318-booked-event-edits`, PR [app#429](https://github.com/FORHU/fox-passport-republic-app/pull/429) merged into `staging` 2026-11-25; branch kept.
- **PR mode:** `manual`. The PRs were opened on request; never merged by an agent.
- **Issues:**
  - `fox-passport-republic-app#318` (https://github.com/FORHU/fox-passport-republic-app/issues/318), closed (merged to staging), board status `Merged at staging`;
  - the API slice has no issue.
- **Blockers and open questions:** none blocking. Pre-existing failures are listed under QA outcomes.
- **Last verified:** 2026-11-25

## Objective

Bring epic api#371 to the web:
- Providers and Mayors decline booked events.
- The Event Foxer sees conflicts and swaps a Supplier or changes the date.
- The citizen agrees on web.

The date-change API is added because it didn't exist.

## Affected repositories

- `fox-passport-republic-api`: date-change proposals (reschedule).
- `fox-passport-republic-app`: all four web features and the citizen's agreement.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-25-booked-event-edits-web/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-25-booked-event-edits-web/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-25-booked-event-edits-web/diagrams.md)

## Requirements

- **In scope:**
  - the app#318 acceptance criteria;
  - the API reschedule endpoints;
  - the citizen proposal card on `/booking/<id>`.
- **Out of scope:**
  - mobile reschedule UI;
  - per-day package pricing (api#426);
  - date changes on direct (non-package) bookings, which keep the existing edit-request flow.

## Acceptance criteria

See [deliverables.md](../../deliverables/As3l/2026-11-25-booked-event-edits-web/deliverables.md#3-acceptance-criteria-from-app318).

## Testing requirements

- **API:** new `tests/event-reschedule.spec.ts` plus additions to the event-edit and event-conflict specs; related specs first, then the full vitest suite, run from PowerShell with the `C:\` path.
- **Web:** `pnpm validate`, `lint`, `type-check`, `test`, `build`.
- **E2E:** the markdown catalogue walked against the local stack.

## Dependencies and open questions

- The web date-change UI depends on the API slice in the same task.

## Implementation notes

## QA outcomes

Run 2026-11-25 on the uncommitted task branches.

- **API:**
  - `pnpm validate`: passed.
  - `pnpm validate:rbac`: passed.
  - `pnpm build`: passed.
  - `pnpm lint`: my files are clean. 109 errors remain, all CRLF in `cancellation-policy.controller.ts`: a local checkout artifact (index LF, working tree CRLF), pre-existing and not in the diff.
  - Event specs (reschedule, edit, conflict): 124 passed.
  - Integration files that failed before the test DB was migrated: 18 files, 160 tests passed.
  - Full suite: passed, 3171 passed (3171).
- **Web:**
  - `pnpm validate`: passed.
  - `pnpm type-check`: passed.
  - `pnpm lint`: 0 errors. 86 warnings, all pre-existing and none in changed files.
  - `pnpm test`: 1236 of 1237. The one failure, `permissions.test.ts`, is pre-existing: the API's `staging` list has `rewards:manage` and the web's doesn't.
  - The new and touched tests: 30 passed.
  - `pnpm build`: compiled successfully, then Next.js stopped it with `SecurityFatalError`, because the installed Next.js version has a known advisory. Pre-existing and environmental; the upgrade was not run.
- **E2E against the local stack:**
  - API level: 27 of 27 checks.
  - Browser (Playwright): 18 of 18 checks across two runs.
  - The cases run and the cases not run are in the catalogue's Runs table.
  - The browser pass found two bugs, both fixed:
    - the event builder's DateTimePicker can't be clicked inside a modal dialog, so a native `datetime-local` input is used instead;
    - the three-button `ConfirmDialog` was cramped.

## Known limitations

- The booking invoice on `/booking/<id>` still lists a replaced (cancelled) line. This is pre-existing: the invoice shows every transaction. It is a follow-up.
- Mobile has no date-change card, and it hides reschedules from `/proposals` unless asked.
- An ad-hoc (non-package) line rejected after a date change is not flagged "needs replacement", as before.
- Notifications for the date change give times in Asia/Manila.

## Permanent documentation updated

- API `docs/adr/0010-event-booking-supplier-decline-and-edits.md` (uncommitted): decision 3 amended, decision 6 added.
- [E2E catalogue](../../repositories/fox-passport-republic-app/testing/event-booking-edits-e2e.md).
