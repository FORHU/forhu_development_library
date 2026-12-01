---
title: Foxer unavailability on booking calendars and service on/off Deliverables
status: active
updated: 2026-12-01
created_by: As3l
updated_by: []
---

# Foxer unavailability on booking calendars and service on/off Deliverables

Design: [architecture.md](architecture.md). Branch `feat/foxer-unavailability-calendar` in api and app.

## Phase 1: Contracts and data
- [ ] Add the `FoxerUnavailability` Prisma model and its migration.
- [ ] Add the `calendar:self` permission for providerFoxer and eventFoxer.
- [ ] Settle the response shapes:
  - `GET /availability/me` → `{ ranges: [{id,startDate,endDate,reason}] }`
  - `GET /availability/foxers/:id` → `{ dates: string[] }`
  - service availability gains `blockedDates`

## Phase 2: API
- [ ] New module `foxer-availability`: routes, controller, service and repository. List, block with merging and the 409 over a live booking, unblock.
- [ ] Public endpoint for a foxer's unavailable dates, plus its RBAC allow-list entry.
- [ ] `lockAndCheckService` refuses the owner's blocked days. Add a `providerUnavailableDays` helper. Service availability returns `blockedDates`.
- [ ] Template availability includes the EF's blocked days. `bookFromTemplate` refuses them. Blocking or unblocking clears the cache.
- [ ] `createMatchRequest` refuses the EF's blocked days.
- [ ] Venue blocked-dates take a range on POST and DELETE.
- [ ] Bookings of anything not `available` return 409 `LISTING_UNAVAILABLE`: service create and `previewPrice`, asset, ad-hoc items, direct venue booking.
- [ ] `GET /service/:id` and `?ownerId` are owner/admin only for non-available services. Service availability returns 404 for them.
- [ ] Owner status transition guard returns 403 `INVALID_STATUS_TRANSITION`.

## Phase 3: Web
- [ ] `BookingConfigurationClient` passes `disabledDates` and `loading`.
- [ ] `MatchConfig` uses `useFoxerUnavailableDates` for `disabledDates` and shows a 409 inline.
- [ ] `ServiceBookingClient`:
  - adds `blockedDates`
  - shows the 409 instead of continuing to checkout
  - shows "not currently offered" for a non-available service
- [ ] `AvailabilityCalendar` uses local "today".
- [ ] `features/availability/`: API client, hooks and `MyAvailabilitySection` on `/creator-dashboard/calendar`. Blocked days are gray in the creator calendars.
- [ ] `VenueAvailabilitySection` can block a range.
- [ ] `FoxerProfile` hides non-available services as a safeguard. Add a note next to the status toggle.

## Phase 4: Verification
- [ ] **API:** `pnpm validate`, `lint`, `type-check`, the new and updated Vitest specs (one file at a time, `*_test` DB), `build`.
- [ ] **App:** `pnpm validate`, `lint`, `type-check`, `test` (run from an uppercase `C:\` path), `build`.
- [ ] **Manual end-to-end:**
  1. A PF blocks a week. The client's calendar shows it red and the API returns 409.
  2. An EF blocks a day. Package booking and Match both show it red and the API returns 409.
  3. Blocking over an existing booking is refused.
  4. A paused service is hidden and gets 409. `draft → available` gets 403.
  5. A venue blocks a range.

## Phase 5: Delivery
- [ ] `/code-reviewer` on both repos.
- [ ] PR mode `auto`: open PRs to `staging` (no issue to link). CI passes.
- [ ] Ask the owner for sign-off before merging.

## Acceptance criteria
- [ ] Every client booking calendar (service, package, Match, venue) shows the foxer's booked and blocked days as unavailable, and those days can't be picked.
- [ ] A PF or EF can block and unblock days and ranges, but not over a live booking.
- [ ] Every booking path refuses blocked days.
- [ ] A paused, draft, archived or rejected listing can't be booked and isn't shown publicly.
- [ ] Owners can't skip admin approval.
