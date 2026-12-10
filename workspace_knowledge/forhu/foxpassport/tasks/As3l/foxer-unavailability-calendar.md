---
title: Foxer unavailability on booking calendars and service on/off
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Foxer unavailability on booking calendars and service on/off

## Status and resume point

- **State:** done (merged into `staging`: `api#557` (2026-12-02), `app#453` (2026-12-02); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Explored api and app; plan approved (As3l, 2026-12-01).
  - Branches cut from `staging`; deliverables package scaffolded (As3l, 2026-12-01).
  - **API implemented, uncommitted** (As3l, 2026-12-01):
    - `FoxerUnavailability` model and migration `20261201130000_foxer_unavailability`, not yet applied to any database.
    - `calendar:self` permission.
    - `/v1/availability/me` (list, block, unblock) and the public `/v1/availability/foxers/:id`.
    - Blocked days are enforced in `AvailabilitySvc` (all service bookings), `bookFromTemplate`, template availability and Match.
    - Venue range block and unblock.
    - Booking refuses unavailable listings (409 `LISTING_UNAVAILABLE`).
    - `GET /service/:id`, `?ownerId=` and service availability are owner/admin-only for non-available services.
    - Owner status guard (403 `INVALID_STATUS_TRANSITION`); a new service is never created live.
  - **Web implemented, uncommitted** (As3l, 2026-12-01):
    - The package and Match pickers get `disabledDates`.
    - Service booking: blocked days, a 409 now stays on the page, and a "not currently offered" state.
    - `AvailabilityCalendar` uses local "today" and shows gray `offDates`.
    - "Days off" panel on `/creator-dashboard/calendar`; venue "Block or unblock a range".
- **Verification (2026-12-01):**
  - **API:**
    - `validate`, `validate:rbac`, `build`, `tsc`: Passed.
    - Lint on changed files: Passed. Full `pnpm lint` fails only on CRLF from `core.autocrlf=true` (pre-existing).
    - New and related specs: 192/192 Passed.
    - Full `pnpm test`: 38 failures, Blocked. These are DB-backed auth, milestone, referral, passport and rbac-http specs; no `.env.test.local` / `_test` database here. None touch this change.
  - **App:** `validate`, `type-check`, `lint` (0 errors), `build`: Passed. `pnpm test` 1441/1442; the one failure is `permissions.test.ts`, pre-existing drift (`rewards:manage` is missing from the app list on `staging`).
- **Next steps:**
  1. Finish the browser check (deliverables.md Phase 4). The migration is already applied locally and Days off has been checked.
  2. Ask the owner for review. PRs are merged by hand, never by the agent.
- **Working branches:**
  - library: `docs/As3l-foxpassport-workspace` (pull request: none)
  - `fox-passport-republic-api`: `feat/foxer-unavailability-calendar` (from `origin/staging` 9a4bcaa), commit `c036b2f`, pushed. PR [api#557](https://github.com/FORHU/fox-passport-republic-api/pull/557): Open (Awaiting review), CI passed.
  - `fox-passport-republic-app`: `feat/foxer-unavailability-calendar` (from `origin/staging` 7c33616a), commit `086bc71c`, pushed. PR [app#453](https://github.com/FORHU/fox-passport-republic-app/pull/453): Open (Awaiting review), CI passed.
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README.
- **Issues:** none. The developer chose not to create one (2026-12-01).
- **Blockers and open questions:**
  - Full API DB tests need a `_test` database (`.env.test.local`).
  - Decision taken: an Event Foxer counts as "booked" on events with a paid booking or a pending one inside its 24-hour hold (gap closed 2026-12-01: a day off could otherwise land on a checkout in progress). A Match request on a booked (not blocked) day is closed in the calendar but not refused by the API.
- **Last verified:** 2026-12-10

## Objective

When a client opens an Event, Provider or Venue Foxer and picks a service or package, the calendar shows the days that foxer can't take (booked or blocked) and won't let the client pick them. Provider and Event Foxers can block single days or date ranges for themselves as a person. Venues can block ranges. Turning a service off hides it and stops it being booked, and owners can't skip admin approval.

## Affected repositories

- `fox-passport-republic-api`:
  - the `FoxerUnavailability` model and endpoints
  - blocked-day checks in `AvailabilitySvc`, template availability and Match
  - venue range blocking
  - refusing bookings of unavailable listings, hiding them, and the status transition guard
- `fox-passport-republic-app`:
  - `disabledDates` on the package and Match pickers
  - blocked dates and error handling on service booking
  - the creator availability manager
  - venue range blocking
  - local "today" in `AvailabilityCalendar`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-12-01-foxer-unavailability-calendar/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-12-01-foxer-unavailability-calendar/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-12-01-foxer-unavailability-calendar/diagrams.md)

## Requirements

- **In scope:** see the acceptance criteria in [deliverables.md](../../deliverables/As3l/2026-12-01-foxer-unavailability-calendar/deliverables.md).
- **Out of scope, as follow-ups:**
  - Expiring unpaid `pending` `ServiceBooking`s.
  - The `disputed` status: the per-service and provider-wide checks disagree on whether it occupies a day.
  - The orphan `Event` row left after a conflict on direct venue booking.
  - Weekly repeating days off.
  - Mobile screens.
  - Related issues: api#549 (weekly opening days for venues) and api#545 (a cancelled paid booking keeps its date taken).
