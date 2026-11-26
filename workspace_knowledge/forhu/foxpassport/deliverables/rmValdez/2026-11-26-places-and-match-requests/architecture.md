---
title: Architecture - Places, match requests, Provider coordination and passport stamps
status: approved
updated: 2026-11-26
created_by: rmValdez
updated_by: []
---

# Architecture: Places, match requests, Provider coordination and passport stamps

**Status: approved by rmValdez on 2026-11-26** (final decisions in the [requirements](../../../requirements/places-match-requests-stamps.md), part H). Built in phases 0-7 ([deliverables.md](deliverables.md)); significant migration or behaviour changes are still presented for review before merging.

Requirements: [places-match-requests-stamps.md](../../../requirements/places-match-requests-stamps.md) (decisions of 2026-11-26) and the [event venue rule](../../../requirements/event-venue-rule.md). Diagrams: [diagrams.md](diagrams.md). Plan and draft issues: [deliverables.md](deliverables.md).

## 1. Where the code is today (`staging`, 2026-11-26)

| Area | Today | Gap against the decisions |
|---|---|---|
| Event location | An Event's venue lives in its supplier lines: `EventVenueTransaction` (priced, the Mayor's). A package's venue is an `EventTemplateVenue` line. The Event itself only has `targetCity/State/Country`, `lat/lng` | No way to hold a non-commercial location |
| Venue rule | API refuses submit, publish, book and stamp without a venue (`VENUE_REQUIRED`, #504). DB constraints in PR #509 (draft, on hold) make a stamp's venue mandatory | Must become "Venue **or** Place" |
| Passport stamp | Issued when a booking becomes `completed` (check-in, or an admin's review of an unattended event). One per **booking** (`bookingId` unique). Stores `venueId`, `location` text, `eventName`, `eventDate`. No `eventId` | No Place; one Citizen with two bookings in one event gets two stamps; an admin review can stamp without check-in |
| Milestones | Venues visited = distinct stamp `venueId`; cities = stamp venue's city | No Place city; no "private places" milestone |
| Match request | `POST /matches`: creates template (if needed), Event, pending Booking and supplier lines in one transaction; **charges at once** when total > ₱0; Foxer accepts or declines (decline refunds). Package picked by **name**, falling back to the Foxer's first package; web never sends `venueId`; "Own idea" and Provider services make an empty ₱0 request with no venue, which can't be accepted since #504 | No Mayor step, no 72-hour expiry, no quotation, payment too early, wrong-package fallback |
| Provider / Event Coordinator | `providerFoxer` with specialties (categories). Event Coordinator is a separate `organizer` RoleType, shown under Provider; power only through an **Appointment** | Decision: coordination is a Provider specialty/responsibility, not its own account role |
| Direct venue booking | **Live on web**: venue page "Book Now" → `/booking/venue/[id]` → checkout (`BookingSvc.createBooking` with `venueId`, no package) | Stays live (Q1); included in the architecture |

## 2. Target model

### 2.1 Two location types, one rule

- **Venue** (unchanged): commercial, has a Mayor, a price, availability; joins an Event as a priced supplier line.
- **Place** (new): non-commercial, no price, no owner beyond its creator, never booked on its own.
- **Event location** (new, on `Event` and `EventTemplate`): exactly one of
  - a Venue (through its venue line, as today), or
  - a Place (`placeId`).

  Enforced in the API (`hasLocation` replaces `hasVenue`) and in the database by a check that a package or event has a venue line **or** a `placeId`, not neither. A Place package may still add gear and services; it has no venue line.

### 2.2 `Place` (new table `places`)

| Field | Notes |
|---|---|
| `id` | uuid |
| `creatorId` | the Citizen or Provider Foxer who made it; owner for reuse and edits |
| `name` | public ("Private home", "Garcia garden") |
| `city`, `state`, `country` | public |
| `addressLine` | **private** |
| `lat`, `lng` | **private** (public responses get none, or a city-level point) |
| `notes` | **private** (gate code, parking) |
| `archivedAt` | soft delete; never hard-deleted once used |
| `createdAt`, `updatedAt` | |

- Private by default, never in search. Listed only to its creator (`GET /places/mine`) for reuse.
- Validation: name, city, country and address required; coordinates in range; city/state checked against the Philippines address data the venue builder already uses when the country is the Philippines.

### 2.3 Address privacy (enforced by the API)

One function decides, used by every serializer that returns a Place:

`canSeePlaceAddress(viewer, event)` is true for:
- the Place's creator;
- a Citizen with a **confirmed** booking on the event (pending: no);
- the Event Owner and appointed Event Coordinators of the event;
- a Supplier with an **accepted** line on the event (they need it to deliver);
- admins (`admin`, `admin_secretary`; needed for package review).

Everyone else gets `{ id, name, city, state, country, type: "place" }` only. Public lists, cards, stamps, profiles and the Republic feed always use the public shape.

### 2.4 Location history (decision A10)

- Before any booking is confirmed: the creator edits the Place freely.
- After a confirmation: a change is a **location change request** by the Event Owner or Event Coordinator (`event_location_changes`: event, from, to, reason, requestedBy, createdAt). Confirmed guests are notified; a material change (different city, or the date's venue/Place replaced) opens the booking policy's cancel-with-refund option for each confirmed guest.
- The stamp keeps a **snapshot** (location type, name, city at the time), so an edit after attendance never rewrites history.

### 2.5 Passport stamp (decision E20)

Changes to `passport_stamps`:

| Field | Change |
|---|---|
| `eventId` | **new**, required; the experience |
| `venueId` | nullable again (PR #509 reworked) |
| `placeId` | **new**, nullable |
| `locationType` | **new**: `venue` or `place` |
| `locationName`, `locationCity` | **new**: snapshot shown on the stamp |
| constraint | exactly one of `venueId`/`placeId`; **unique (`passportId`, `eventId`)** = one Citizen + one Event = one stamp |

- Issued only after **verified attendance**: the booking's check-in. An admin's review of an unattended event settles money but **does not stamp** unless it records attendance (change from today).
- Never issued for cancelled, refunded or disputed bookings; reversal follows the reward rules.
- The stamp's location comes from the event's location at the time of attendance.
- Public display: name, city, date, event name, type. Never an address.

### 2.6 Milestones (decision E20.4)

| Counter | Source |
|---|---|
| Experiences attended, stamps collected | stamps |
| Cities visited | distinct `locationCity` of stamps (Venue and Place) |
| Commercial venues visited | distinct `venueId` |
| Private places visited (**new milestone**) | distinct `placeId` |

Existing milestone rows keep their counts; the cities counter switches to the stamp snapshot, so a recompute may raise some users' city counts (never lowers).

### 2.7 Match requests (decisions B11–B14)

A new **`MatchRequest`** record holds the request before any Event or payment exists. Today's "create Event + Booking + charge at once" moves to **after acceptance**.

| Field | Notes |
|---|---|
| `clientId`, `foxerId` | Citizen and the Foxer asked |
| `kind` | `package` (one of the Foxer's packages), `venue` (Citizen picks a venue), `own_idea` (Citizen describes it) |
| `templateId` | for `package`, by **id** (never by name, no fallback) |
| `venueId` / `placeId` | for `venue`/`own_idea`: exactly one, required; a request without a location can't be created |
| `date`, `endDate`, `guestCount`, `note` | |
| `status` | `submitted` → `awaiting_mayor` → `awaiting_quote` → `quoted` → `accepted` → `paid` (Event + Booking confirmed); or `declined`, `expired`, `cancelled` |
| `mayorDeadline` | 72 hours after submit when the venue's Mayor isn't the Foxer or a partner |
| `quote` | for `own_idea` (and any request the Foxer prices): `MatchQuote` with lines, fees, total, `expiresAt`, status |

Flow:
1. **Submit.** Validates the location. If a Venue's Mayor isn't the Foxer or an approved partner, the Mayor gets a request (`awaiting_mayor`), reminded before 72 hours, expired after; the Citizen is notified and may send another.
2. **Price.** `package`: priced from the package. `venue`/`own_idea`: the coordinating Foxer sends a **quotation** (services, itemized prices, supplier costs, fees, expiry). No price, no payment.
3. **Accept.** The Citizen accepts the package price or the quotation.
4. **Pay.** Only now: Event (with its Venue line or Place), Booking and supplier lines are created in one transaction (today's code path, reused), and a payment intent is made. Payment success confirms the booking.
5. Decline or expiry at any step before payment: nothing to refund.

### 2.8 Provider coordination (decision B14)

- One account role for supply: `providerFoxer`. **Event coordination** becomes a Provider **specialty** (a category in the existing catalog), not the `organizer` RoleType.
- Each Event records **responsibilities**, separate from ownership:
  - **Event Owner** (`Event.organizerId`, unchanged): the Event Foxer who built it, or for a match request the Foxer who accepted it.
  - **Event Coordinator**: a Provider with the coordination specialty, **appointed** to the event (existing Appointment model; the check becomes "has the specialty" instead of "holds `organizer`").
  - **Service fulfillment**: Providers on supplier lines; each line records the specialty it's booked for.
- A Provider asked directly for a service (photographer at a Citizen's Place) is a **supplier line**, never the Event Owner. Who owns such an event is open question Q3.
- Migration: every `organizer` role holder gets `providerFoxer` (if missing) plus the coordination specialty; appointments keep working; `organizer` stays in the enum, unused, until a later clean-up (renames destroy data, ADR 0003).

### 2.9 Direct venue bookings

Live and approved to stay (Q1). A direct venue booking is an Event whose location is that Venue, so it already satisfies "Venue or Place". Nothing changes in this flow without review; phases 2 and 7 test it for regressions.

### 2.10 Seeded and test data (requirement G)

- **Marker:** an explicit `isSeed` boolean on `User` (and on records that can exist without a seeded user: venues, packages, events, bookings), set by the seeders, backfilled from today's signals (`seed-` id prefix; `@foxers.ph` and `@example.com` emails, to confirm). Relying on id prefixes alone misses users and rewards.
- **Exclusion, in one place:** a shared `isRealActivity(user, booking)` check used by rewards (Tokens), stamps-for-rewards, milestones, leaderboards (Paws ranking), achievements and analytics. Seeded activity can still show in the app for demos (stamps appear), but never pays Tokens or moves milestones and leaderboards.
- **Never deleted blindly;** clean-ups and migrations report real vs seeded counts first.

## 3. What it touches

| Repository | Areas |
|---|---|
| API | new `place` module; `event-template` (location rule, Place packages); `event-request`, `booking`, `event-transaction` (Place events); new `match-request` (replaces `match` creation), quotation; `passport` (stamp model, issuance on attendance); `milestone`; `appointment` (specialty check); `role-request` (migration of `organizer`); notifications; scheduled job for Mayor expiry; PR #509 reworked |
| Web | Place picker and "my Places"; Event Builder location choice (Venue or Place); match page (package by id, venue picker, own idea + Place); quotation view and accept; Foxer inbox (Mayor waiting, quote); stamps and event pages (public Place shape); direct venue booking flag |
| Mobile | same as web: Place picker, Event Studio location, match flow, quotation, inbox, stamps |

## 4. Collisions

- eyyannnn's api#426 (per-day pricing, draft): touches booking pricing; match quotes must use the same pricing service.
- eyyannnn's package team-building (epic #458, merged): supplier requests and 3-day expiry; the Mayor's 72-hour step reuses that request and reminder mechanism.
- PR #509 (on hold): reworked into the stamp changes of 2.5.
- api#512 / mobile#532 (venue name on cards): the field later carries a Place's public name.

## 5. Decisions (answered 2026-11-26)

| # | Decision |
|---|---|
| Q1 | Direct venue bookings stay live; preserved and included |
| Q2 | A verified check-in is proof of attendance; an admin's financial review does not stamp; one stamp per Citizen per event |
| Q3 | A Citizen requesting services at their own Place is the Event Owner; Providers are suppliers; coordination is a separate responsibility |
| Q4 | The Foxer receiving the request sends the itemized quotation (services, prices, fees, conditions, expiry) |
| Q5 | Citizens submit Own idea requests; they never build Provider packages |
| Q6 | Migrate Event Coordinators to Provider Foxers with the Event Coordinator specialty; keep IDs, credentials, bookings, appointments, history; don't give the specialty to all Providers; migration and rollback plan reviewed first |
| Q7 | Recompute city milestones from genuine Venue and Place activity; Places never count as commercial venues; seeded activity excluded |
| Q8 | Treat accounts and records as seeded only after verifying them; exclude verified seed activity from rewards and metrics; never delete blindly; use a reliable seed marker |

## 6. api#509 outcome

#509 merged on 2026-11-26 with the stamp venue `NOT NULL`, against the final decisions. Follow-up #515 drops `NOT NULL` (new migration `20261126140000_stamp_venue_optional`) and keeps the deletion protection (RESTRICT, `409 VENUE_IN_USE`). Both migrations applied to the local and shared staging databases on 2026-11-26. #482 and #477 stay open until the Venue-or-Place stamp rule is merged and verified (phase 3).
