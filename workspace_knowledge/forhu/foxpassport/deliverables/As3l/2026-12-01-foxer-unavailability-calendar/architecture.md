---
title: Foxer unavailability on booking calendars and service on/off Feature Architecture
status: active
updated: 2026-12-01
created_by: As3l
updated_by: []
---

# Foxer unavailability on booking calendars and service on/off Feature Architecture

This work spans `fox-passport-republic-api` and `fox-passport-republic-app`, both on branch `feat/foxer-unavailability-calendar` from `staging`. No issue is linked; the developer chose not to create one.

## 1. Overview and objective

A client who opens an Event Foxer (EF), Provider Foxer (PF) or Venue Foxer (VF) and picks a service or package should see on the calendar which days that foxer can't take. Foxers should be able to mark days or weeks as busy. Turning a service off should hide it and stop it being booked.

What happens today:

- **Package booking** (`BookingConfigurationClient`) fetches the template's booked dates but never passes them to `DateRangePicker`. Its "N dates already booked — shown in red" note is therefore false.
- **Match** (`MatchConfig`) checks nothing at all.
- **Service booking** (`ServiceBookingClient` + `AvailabilityCalendar`) already blocks the PF's booked days and travel days.
- **Blocking days:** only venues can block days (`Venue.blockedDates`), and only one day per call. A PF or EF has no way to mark themselves busy.
- **Service status:**
  - `ServiceBookingSvc.create` checks only `deletedAt`, so a paused, draft or rejected service can be booked. Assets, ad-hoc items and direct venue bookings have the same gap.
  - `GET /service/:id` and `GET /service?ownerId=` return services that aren't available.
  - An owner can move `draft → available` without admin approval.

Decisions (developer, 2026-12-01):

- Blocking covers the **whole person**: all of a PF's services, and an EF's packages and Match requests.
- Blocks can be **single days or date ranges**, and venues get ranges too.
- **All** the service on/off gaps are fixed here.
- Scope is **API and web**; mobile comes later.

## 2. How it works

### Data

New model `FoxerUnavailability`:

| Field | Notes |
| :--- | :--- |
| `id` | |
| `userId` | → User |
| `startDate`, `endDate` | `@db.Date`, inclusive |
| `reason?` | |
| `createdAt` | |

It is indexed on `(userId, startDate, endDate)`. Overlapping and adjacent ranges are merged when saved. Venues keep `blockedDates DateTime[]`; ranges are expanded into days.

### API

- **Managing my own blocked days.** `GET /v1/availability/me`, `POST /v1/availability/me`, and `DELETE /v1/availability/me/:id`, guarded by a new `calendar:self` permission for providerFoxer and eventFoxer.
  - A new range may not start in the past and may be at most 366 days long.
  - **It is refused (409) if it covers a live booking.** For a PF that means the engagements found by `findProviderEngagements`; for an EF, their live events. The foxer has to cancel or reschedule first, so no client is left stranded.
- **Public calendar.** `GET /v1/availability/foxers/:id?from&to` returns `{ dates }`: booked days plus blocked days, without saying which is which.
  - "Booked" for a Provider means their live service bookings (`findProviderEngagements`). For an Event Foxer it means events they run with a **paid** (confirmed or active) booking, or a **pending** one still inside its 24-hour hold. A day off can't land on a checkout in progress, and an abandoned checkout frees the day once its hold runs out.
- **Enforcing blocked days.**
  - `AvailabilitySvc.lockAndCheckService` already locks the owner's `users` row. It now also refuses days the owner has blocked, raising `AvailabilityConflictError`. Every place a service is booked goes through this check.
  - EF packages: template availability adds the EF's blocked days, and `bookFromTemplate` refuses them.
  - `MatchSvc.createMatchRequest` refuses days the foxer has blocked. A day the foxer is only *booked* is closed in the Match calendar but not refused by the API, because an EF may run two events on one day.
- **Service availability.** The service availability endpoint adds `blockedDates`. It returns 404 for a service that isn't available, except to its owner (`optionalAuth`).
- **Venue ranges.** `POST /venues/:id/blocked-dates` accepts `{startDate, endDate}`, and `DELETE` accepts `?start&end`. `notifyDayBlocked` still runs for each day.
- **Service status.**
  - Booking anything that isn't `available` returns 409 `LISTING_UNAVAILABLE`. This applies to services, `previewPrice`, assets, ad-hoc items and venues.
  - `GET /service/:id` and `?ownerId=` show non-available services only to their owner or an admin.
  - A new service asked to be anything but `draft` is saved as `pending`, for review. The web builder's "Active" choice used to create it live.
  - Owners can only make these status changes:
    - available ↔ paused
    - available/paused → archived
    - archived → available/paused
    - draft/rejected → pending
    - pending/rejected → draft

### Web

- `DateRangePicker` already draws `disabledDates` red and struck through.
  - **Package booking** passes the template's booked days to it.
  - **Match** passes the foxer's unavailable dates, from a new hook `useFoxerUnavailableDates`.
- **Service booking:**
  - Adds the owner's `blockedDates` to the booked days.
  - Shows a 409 as an error instead of continuing to checkout.
  - Shows "not currently offered" for a service that isn't available.
- **Foxers managing their availability:** a new `features/availability/` with a "Days off" panel (`MyAvailabilitySection`) above the creator calendar at `/creator-dashboard/calendar`.
  - The foxer picks a range with the shared `BlockRangeForm` (`DateRangePicker` inside); their own booked days are disabled.
  - Their blocked ranges are listed, each with an Unblock button.
  - On the owner's service calendar (`ServiceAvailabilitySection`), blocked days show **gray** (`AvailabilityCalendar` `offDates`) and booked days red. Clients see both as red.
- **Venues:** `VenueAvailabilitySection` gets a "Block a range" option.
- **Bug fix:** `AvailabilityCalendar` worked out "today" in UTC; it now uses local time.

## 3. How it collides / integrates with the project

- **Booking checks.** The new check runs inside the existing transaction and lock. Every service booking path gets it through `AvailabilitySvc`: direct, template, bidding, checkout, edit and reschedule, and match transactions. No caller needs changing.
- **Caching.** Template availability is cached in `bookingCache`, so an EF block or unblock must clear it. The web refreshes `["availability", …]` queries live, so the new `["availability","foxer",id]` query refreshes for free.
- **RBAC.** The new permission goes in `permissions.ts` (API) and is mirrored in the app's `shared/constants/permissions.ts`. The public route needs no allow-list entry; the venue range DELETE (checked per venue in the service, like its siblings) does.
- **Status guard.**
  - The web's status mapping (active→available, paused, unavailable→archived) stays within the allowed moves.
  - Admin approve and reject are untouched.
  - Existing tests that set a service's status through the owner `PUT` may need the admin path instead.
- **Related work.**
  - api#549 (weekly opening days for venues) will add closed weekdays to venue unavailable dates. Keep it separate; the merge point is `venue.service.ts` `getUnavailableDates`.
  - api#545 (a cancelled paid booking keeps its date taken) touches the same "which statuses occupy a day" rules.
- **Mobile.** Mobile uses the same endpoints. Its calendars won't show PF or EF blocked days until it reads `blockedDates` or the new foxer endpoint (a follow-up).

## 4. Data flow

```mermaid
sequenceDiagram
  participant F as Foxer (PF/EF)
  participant W as Web app
  participant A as API
  participant DB as Postgres
  participant C as Client
  F->>W: Block 7–13 Dec
  W->>A: POST /availability/me
  A->>DB: check live bookings in range
  alt booking exists
    A-->>W: 409, cancel or reschedule first
  else free
    A->>DB: insert / merge FoxerUnavailability
    A-->>W: 201
  end
  C->>W: Open service / package / Match
  W->>A: GET availability (service, template or foxer)
  A->>DB: bookings + blocked ranges
  A-->>W: dates
  W-->>C: Days shown red, not selectable
  C->>W: Book (any route)
  W->>A: POST booking
  A->>DB: lock owner row, check bookings + blocked
  A-->>W: 201, or 409 AVAILABILITY_CONFLICT
```

## 5. Out of scope

- Expiring unpaid `pending` service bookings (they hold a day forever).
- The `disputed` status: the per-service and provider-wide checks disagree on whether it occupies a day.
- The orphan `Event` row that direct venue booking leaves behind on a conflict.
- Weekly repeating days off.
- Mobile screens.
