---
title: Closed days while creating a venue on the web Feature Architecture
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Closed days while creating a venue on the web Feature Architecture

This feature is in `fox-passport-republic-app`, on branch `feat/venue-closed-days-web`, created from `origin/staging` at `40f09cb7`. No issue is linked; the developer chose not to create one. It brings the web up to mobile, which shipped the same feature in mobile#506 ("Add Availability Configuration to Venue Creation", closed).

## 1. Overview and objective

While creating a venue, the owner picks the days the venue is closed. Booking already refuses those days. The picker is a month calendar: a click closes an open day, and another click opens it again. This is the same as mobile's Venue Studio **Availability** step.

## 2. Existing state (verified 2026-12-04 on `origin/staging`)

**API: no change needed.**
- `POST /venues/create` and `PUT /venues/:id` accept `blockedDates: Joi.array().items(Joi.date().iso())` (`venue.controller.ts`).
- `VenueSvc.createVenue` stores the list (`venue.service.ts`, `blockedDates: data.blockedDates ?? []`).
- A `YYYY-MM-DD` string parses to UTC midnight. That is the same form the one-day `POST /venues/:id/blocked-dates` stores (`toUtcMidnight`).
- `POST /venues/:id/blocked-dates` (`{ date }` or `{ startDate, endDate }`) and `DELETE /venues/:id/blocked-dates[/:date]` add or remove days on a saved venue.
- Booking and event conflicts refuse blocked days: `booking.availability-venue.spec.ts`, `event-conflict.spec.ts`, `blocked-days.spec.ts`.

**Mobile (the reference):**
- `VenueDraft.closedDays` is sent once on create as `blockedDates: ["YYYY-MM-DD", …]` (`venue_draft.dart`), and only when at least one day is chosen.
- A saved venue changes days one at a time through the blocked-dates endpoints.
- Copy (`app_en.arb`):
  - "Tap a day to close it, and again to open it. Citizens can't book closed days."
  - "Closed by you" and "Open".
  - "No days closed", "1 day closed", "{n} days closed".

**Web:**
- Edit is done: `VenueAvailabilitySection.tsx`, on `creator-dashboard/venues/[id]/edit`, toggles days and ranges through `blockVenueDate`, `unblockVenueDate`, `blockVenueDates` and `unblockVenueDates`.
- **Create is missing:** `VenueCreationClient.tsx` and `useVenueBuilder.ts` have no closed-days UI and never send `blockedDates`.

## 3. Design

- **Send the days in the create/update body, as mobile does.** The web does not call `POST /blocked-dates` once per day after create.
  - It takes one request.
  - The venue never exists without its closed days.
  - No partial failures.
- `features/venue/helpers/calendar.ts` (new) holds the shared helpers: `MONTHS`, `WEEKDAYS`, `toDateStr` and `monthCells`. `VenueAvailabilitySection` is moved onto them with no change in behaviour.
- `useVenueBuilderStore` gets:
  - `closedDays: string[]` (`YYYY-MM-DD`, sorted, default `[]`).
  - `toggleClosedDay(day)`.
- `venue-builder/VenueClosedDaysPicker.tsx` (new) is a controlled component: it takes `closedDays` and `onToggle`, and makes no API calls.
  - Card title **Availability**, the hint, a month header with ‹ › (‹ is disabled on the current month), the weekday row and the day grid.
  - Legend: **Closed by you** and **Open**. Plus the count line.
  - Past days can't be clicked. Each cell has `aria-pressed` and an `aria-label` of "<date>, Closed by you/Open".
- `VenueCreationClient` renders the picker in the Details column after `VenuePoliciesSection`.
- `useVenueBuilder` adds `blockedDates` to both the draft and the publish payloads.
  - Past days are dropped.
  - The list is **always** sent, even when empty. This differs from mobile, which leaves the key out when no day is chosen.
  - Why it's always sent: a later save of the same draft goes to `PUT` with the full list. If the key were left out when the owner opens every day again, the `PUT` would keep the old days. The builder owns the draft's whole list and a draft can't be booked, so replacing it is correct.

## 4. Collision analysis

- **`feat/venue-coverage-area-web` (app#477, open)** touches the same store, hook, `VenueCreationClient` and payloads. Whichever PR merges second gets a small conflict where both add fields.
- **Edit screen:** only the helpers move. Its calendar, range form and API calls stay the same.
- No routing, caching or auth change. The creator dashboard is already dynamic.

## 5. Known limits

- No range picker at creation; mobile has none either. After the venue is saved, ranges are done on the edit screen.
- Days are local calendar days sent as `YYYY-MM-DD`. The API stores them as UTC midnight, which matches the edit screen.
