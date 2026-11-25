---
title: Architecture - Mandatory event venue, audit and plan
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: []
---

# Architecture: Mandatory Event Venue (audit and plan)

Rule: [event-venue-rule.md](../../../requirements/event-venue-rule.md). Audited 2026-11-25 on API `7d8bef4`, app `c3a05ba4`, mobile `905a31f`. Read-only; nothing was changed.

In the code, a package is an `EventTemplate`, and a booked event is an `Event`. A package's venue is an `EventTemplateVenue` row; an event's is an `EventVenueTransaction` row. Neither `Event` nor `EventTemplate` has a venue column of its own.

## Data

| Check | Dev (public API) | Local database |
|---|---|---|
| Published packages | 88 | 88 |
| ...with no venue | **78** | **78** |
| Events | 112 approved (107 with seed ids, 5 with no package) | 110, all seeded |
| ...with no venue row | Not visible through the API | **110** |
| Stamps | Not visible as a whole | 19 |
| ...with no venue | Host Reyes: **6 of 6** | **19** |

- All 78 packages printed or counted on dev match the local seed count; the 60 listed ids all start with `seed-`.
- Local: every event's package has a venue (110 of 110, 19 of 19 stamps), so each has one recorded source to propose from. The package's venue is **evidence, not proof** of where the event was held.
- Local: 58 of the 78 packages have at least one available venue in their target city. That is a choice for a person, not something to fill in.
- **The shared dev database still needs the full audit.** Run [audit.sql](audit.sql) (only `SELECT`s); agents may not query it.

## Where an event can end up without a venue

| # | Gap | Where |
|---|---|---|
| 1 | Submitting a package checks Supplier answers, but not that a venue exists | API `EventTemplateSvc.submitTemplate` |
| 2 | Admin approval publishes with no check | API `AdminRepo.publishEventTemplate`, `setTemplatePublic` |
| 3 | Booking a package accepts one with no venue | API `BookingSvc.bookFromTemplate` |
| 4 | The client can exclude the venue from a booking (`excludedVenueIds`), required or not | API `bookFromTemplate`; sent by web and mobile |
| 5 | `POST /event-requests` with `venueId` ignores it and creates an approved event with no venue | API `createDirectEvent`; web `createCheckoutEventContext` has no callers |
| 6 | `POST /event-requests` with a package, and match requests with no package ("Custom Vibe Match"), need no venue | API `spawnRequestFromTemplate`, `MatchSvc.createMatchRequest` |
| 7 | A venue line can be marked optional | API, web and mobile builders |
| 8 | Removing the venue line from a published package leaves it public | API `EventTemplateSvc.removeVenue` (only the "Mayor leaves" path reopens it) |
| 9 | Deleting a venue sets package and stamp links to null | `ON DELETE SET NULL` on `event_template_venues`, `passport_stamps` |
| 10 | A stamp is issued with `venueId` null when no approved venue row exists | API `PassportSvc.issueStamp` |
| 11 | Match requests don't reserve the venue's dates | API `createTransactionsFromTemplate` reserves assets and services only |
| 12 | Web edit ignores a failed venue attach and submits anyway | Web `useHostEventEdit` |
| 13 | Seeders create packages, events and stamps without venues | API `event`, `booking`, `passport`, `globe-stress` and scenario seeders |

Already right: web create and mobile Event Studio require a venue to submit; direct venue bookings always have one.

## Found on the way: public event list exposes private data

`GET /event-requests` needs no sign-in and returns 112 events on dev with dates, guest counts, amounts, `clientId` and **the host's email**. No web or mobile code calls the list. It breaks the privacy rule, so it should be fixed first and separately.

The code repositories are **public**, so issues and pull requests don't describe it. Same kind of exposure on dev, found 2026-11-25 ticketed as api#498: `GET /venues` and `GET /venues/:id` return the Mayor's email, and `GET /search` and `GET /event-templates/browse/:id` return the package owner's email, all without sign-in.

## Tickets (2026-11-25)

Epic [api#477](https://github.com/FORHU/fox-passport-republic-api/issues/477): privacy api#478, audit api#479, seed data api#480, API enforcement api#481, web and mobile app#427, database constraints api#482.

## Plan

Order matters: enforcing before the data is fixed would stop 78 of 88 public packages from being booked.

1. **Privacy fix (API).** Restrict or trim `GET /event-requests`.
2. **Dev audit.** Run `audit.sql`; a person decides each record without a venue.
3. **Seed data (API).** Seeders set a real venue for every package, event and stamp. Seed ids only; never a real record.
4. **API enforcement.** Gaps 1 to 8, 10 and 11, with one error code (`VENUE_REQUIRED`). A venue must exist and be `available` for publishing.
5. **Web and mobile.** Same rule and message; the venue can't be optional or excluded.
6. **Database.** Restrict venue deletion (gap 9), then `NOT NULL` on `passport_stamps.venueId`, only after the audit shows zero nulls. An event's venue is a child row, so `NOT NULL` can't cover it. Whether to add a `venueId` column to `events` is a decision (below).

## Collision analysis

- **Epic api#458 (eyyannnn):** open packages are published to Providers as drafts before every Supplier has accepted. Enforcement belongs at submit and at booking, not at draft or open.
- **api#426 (eyyannnn, open):** changes `bookFromTemplate` pricing. Land it first or coordinate.
- **ADR 0010:** a venue that declines after booking has 48 hours to be replaced. The event keeps its booking meanwhile; it is "venue being replaced", not "no venue".
- **Refunds:** removing a venue from a paid event stays a replacement, never a deletion.

## Decisions (rmValdez, 2026-11-25: the recommended option of each)

Block booking but keep packages visible; a person confirms each real record; no `events.venueId` column yet; a venue before a Foxer accepts a match.

The questions were:

1. **Existing public packages with no venue:** unpublish until fixed, or leave visible and block booking.
2. **Existing events and stamps with no venue:** leave as legacy and report, or have a person confirm each one from its package's venue.
3. **`events.venueId` column:** add one, or keep the venue on `EventVenueTransaction` and enforce in the API.
4. **Match request with no package ("Custom Vibe Match"):** require a venue up front, or allow the request and require the venue before acceptance.
