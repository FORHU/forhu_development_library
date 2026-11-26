---
title: Deliverables - Places, match requests, Provider coordination and passport stamps
status: approved
updated: 2026-11-26
created_by: rmValdez
updated_by: []
---

# Deliverables: Places, match requests, Provider coordination and passport stamps

Plan for [architecture.md](architecture.md), approved 2026-11-26. Phases follow the approved order (requirements part H).

## Phase 0: documentation and existing protection
- [x] Decisions recorded ([requirements](../../../requirements/places-match-requests-stamps.md)); architecture approved.
- [x] `CONTEXT.md` (#513, corrected by #516).
- [x] Venue deletion protection (#509 + #515); stamp venue optional again (#515). Migrations applied locally and on the shared staging database.
- [x] Epic api#517 and 14 issues created.
- [x] `/checkpoint`.

## Phase 1: Place foundation (API) — PR #528
- [x] `places` table and module; creation, ownership, reuse (`/places`, `/places/mine`), archive.
- [x] Permission-based access; `canSeePlaceAddress` and the public Place shape.
- [x] Tests for access and privacy.

## Phase 2: Venue-or-Place event association — PRs #530, #531
- [x] `placeId` on packages and events; exactly one location (API and DB).
- [x] Event creation and editing; booking and event APIs; direct venue bookings preserved and tested.
- [x] Location change requests and history.

## Phase 3: passport stamps
- [ ] Stamp `eventId`, `placeId`, `locationType`, snapshot; exactly one of Venue/Place; unique (`passportId`, `eventId`).
- [ ] Verified check-in only; admin review doesn't stamp; seeded activity excluded.
- [ ] Public stamp display; milestones (cities from Venue and Place, commercial venues, private places); recompute for genuine users.
- [ ] Then close #482.

## Phase 4: match requests
- [ ] `MatchRequest`; location required; package by id.
- [ ] Non-partner Mayor: 72 hours, reminders, expiry, notifications.
- [ ] Own idea quotation, Citizen acceptance, payment and confirmation; audit history.

## Phase 5: Provider Foxer migration
- [ ] Event Coordinator specialty; Appointment check uses it.
- [ ] Migration and rollback plan reviewed, then `organizer` holders become Provider Foxers with the specialty.
- [ ] Provider workflows verified.

## Phase 6: web and Flutter
- [ ] Event creation/editing with Venue or Place; Place selection and management.
- [ ] Venue or Place names on cards; match requests; stamps and milestones; address privacy on every screen.

## Phase 7: validation and release
- [ ] Migrations on the shared staging database; direct venue bookings, Place events and attendance, match requests, Provider migration, stamps and seed exclusion tested; API, web and Flutter checks; release and rollback plan reviewed.

## Seeded data (cross-cutting, phases 1 and 3)
- [ ] Verified seed marker on users and seeded records; exclusion from Tokens, stamps-for-rewards, achievements, milestones, leaderboards, analytics.

## Migration plan
1. Every migration hand-written and reviewed (API `AGENTS.md` section 5), additive first: new tables and nullable columns, backfill, then constraints.
2. Stamps: add `eventId` (backfill from `booking.eventId`), snapshot fields (backfill from venue), then the uniqueness constraint after a check that no Citizen has two stamps for one event (report them first; never delete a stamp without a decision).
3. `organizer` → Provider specialty: dry run listing every user and appointment affected, then apply.
4. Shared staging database: backup of touched tables, dry run, apply, audit (as done for api#479).
5. Rollback: each phase's migration ships with its down steps written in the PR.

## Testing plan
- API integration tests on a real test database for: location rule (venue or Place, neither refused); address privacy for each viewer type; location change and history; one stamp per Citizen per Event; no stamp without check-in; milestones per location type; match request states, 72-hour expiry, quotation expiry, no payment before acceptance; organizer migration.
- Web: hook and component tests for the Place picker, match flow and quotation; `pnpm test`, `build`.
- Mobile: repository and controller tests for the same; `flutter test`, `analyze`.
- Manual on the staging site after delivery: one Venue event and one Place event booked, checked in, stamped; one match request through Mayor, quotation and payment.

## Issues

Epic **api#517** "Experiences at a Venue or a Place" (board 29, all `To-Do`, assigned to rmValdez):

| Phase | Issue | Title | Size |
|---|---|---|---|
| 1 | api#518 | Place Model, Ownership and Reuse | M |
| 1 | api#519 | Place Address Privacy | M |
| 2 | api#520 | Every Event Has a Venue or a Place | L |
| 2 | api#521 | Place Location Changes and History | M |
| 3 | api#522 | Passport Stamps per Experience at a Venue or Place (closes #482 with it) | L |
| 3 | api#523 | Milestones for Venues and Places | S |
| 1, 3 | api#524 | Seed Marker; Seeded Activity Never Earns Rewards | M |
| 4 | api#525 | Match Requests: Location Required, Mayor Approval in 72 Hours | L |
| 4 | api#526 | Own Idea Quotations; Payment After Acceptance | L |
| 5 | api#527 | Event Coordinator as a Provider Foxer Specialty | M |
| 6 | app#444 | Places and Venue-or-Place Events on Web | L |
| 6 | app#445 | Match Requests with Venue, Place and Quotations on Web | L |
| 6 | mobile#533 | Places and Venue-or-Place Events on Mobile | L |
| 6 | mobile#534 | Match Requests with Venue, Place and Quotations on Mobile | L |
