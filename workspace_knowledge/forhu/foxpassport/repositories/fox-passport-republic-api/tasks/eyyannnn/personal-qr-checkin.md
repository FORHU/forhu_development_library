---
title: A personal QR for every citizen, and check-in by it (api#605)
status: in progress
updated: 2026-12-10
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# A personal QR for every citizen, and check-in by it (api#605)

## Status and resume point

- **State:** in progress: delivered to `staging` (api#636 merged 2026-12-10). The old check-in routes still need removing in a later change.
- **Done so far:**
  - Task started: branch `feat/personal-qr-checkin` from latest `origin/staging`; card moved to In progress on board 29; deliverables package scaffolded (eyyannnn, 2026-12-09)
  - Found the existing check-in code: `booking.service.ts`, `booking.repository.ts`, `booking.controller.ts`, `booking.routes.ts`, `booking.view.ts`, and `public-event` repository and service. `ticketCode` is `@unique` on two models in `prisma/schema/booking.prisma` (lines 26 and 88) (eyyannnn, 2026-12-09)
  - Step 2 built: `users.personalCode` (required, unique, database default = 32 hex from `gen_random_uuid()`, so every sign-up path gets one) in `prisma/schema/identity.prisma`; migration `20261209100000_user_personal_code` (add empty, backfill, default, require, unique index). Tested on a scratch Postgres 16 database: applied over existing users (each got a different code), a new user got one, `prisma migrate diff` shows no drift; scratch database dropped. `tsc` and `pnpm validate` clean (eyyannnn, 2026-12-09)
  - Step 3 built: module `src/modules/personal-code` (repository, service, controller, routes) mounted at `/v1/personal-code`: `GET /me` and `POST /me/replace` (signed in), public `GET /:code` returning only name and photo (a malformed or wrong code gets the same 404; someone who blocked or is blocked by a signed-in viewer is 404). Rate limits: replace 5 an hour per citizen, public misses 60 per 15 min per IP. No admin route changes a code. Two RBAC allow-list entries added with a reason in `tools/validate-rbac-guards.mjs`. New spec `tests/personal-code.http.spec.ts` (7 tests) passed on a scratch `_test` database along with the RBAC route-matrix spec (708 tests); tsc, eslint, prettier, `pnpm validate`, `validate:rbac` clean. Gotcha: in specs, import `app` before `prisma` and `./setup`, or the test-token shim is not applied and signed-in calls get 401 (eyyannnn, 2026-12-09)
  - Steps 4 and 5 built: `PATCH /v1/bookings/check-in/person` body `{personalCode, eventId?}` (new `booking-door.service.ts`). With `eventId`: staff must pass `canOnEvent(booking:check-in)` (403), person must be on it (404 NOT_ON_THE_LIST), then the api#583 rules via a shared `assertDoorOpen`. Without it: the person's bookings (own, invited, or joined) inside the 12 h window at events the staff may check in; none = 404 "Not on an event here today" (NOT_ON_AN_EVENT); two or more events = 200 `{status:"choose", choices}`; one = checked in. Settles the booking first (attended, payout) so any first check-in counts; marks a pending invitation accepted (in `markAttendeeCheckedIn`, so the old ticket path does too). New column `bookings.bookerCheckedInAt` (migration 20261209110000) so the booker is checked in once, whoever came first. Allow-list entry added. 13 new tests (tests/booking.door-personal-code.http.spec.ts); 31 booking, rbac, personal-code, public-event and invitation spec files passed (1028 tests) on a scratch _test database; tsc, eslint clean (eyyannnn, 2026-12-09)
  - Declined guest (developer decision, 2026-12-09): a guest who declined is stopped at the entrance. The first scan answers 200 `{status:"declined", person, event, bookingId}` and checks nobody in, settles nothing. A scan sent again with `changeAnswer:true` (the guest says yes at the door) accepts the invitation and checks them in; `changeAnswer` does not skip the booking rules. Pending guests are still accepted on check-in. Tests added (4) (eyyannnn, 2026-12-09)
  - Old check-ins removed (developer decision, 2026-12-09): routes `PATCH /bookings/check-in` and `/bookings/attendees/check-in`, their controller methods, service methods (`checkInByTicketCode`, `checkInAttendeeByTicketCode`, `getByTicketCode`, `getAttendeeByTicketCodeForCheckIn`), repository finders, `bookingForDoor`, two RBAC allow-list entries. `checkInAndSettle` stays. The ticketCode columns and the codes shown in booking and join answers are untouched (cleanup is separate). Three specs ported to the new route (guest-list-views, ticket-owner, status-rules concurrent check-in: one 200, three 409, one payout); guest-list-views teardown now deletes payouts and stamps because check-in settles. 31 spec files, 1032 tests passed on a scratch _test database; tsc, eslint, `pnpm validate`, `validate:rbac` clean (eyyannnn, 2026-12-09)
  - Door team and notice (developer asked for my recommendation, 2026-12-09): `AppointmentAccess.doorTeam(eventId)` gives `[{name, photo, role}]` (roles `owner`, `organizer`, `check_in_helper`, `venue_staff`; deduplicated, no ids). It is `doorTeam` on `getBookingForViewer` for the booker and guests only (staff get none) and on the invitation view. The person scanned gets a `BOOKING_CHECKED_IN` notice naming who checked them in (fire-and-forget, never fails the check-in; link `/booking/<id>`). 23 door tests, 47 with invitations; the viewer spec's access mock needed `doorTeam` (eyyannnn, 2026-12-09)
  - Full suite on a fresh scratch `_test` database: 4114 of 4115 passed; the one failure (`booking.viewer.spec.ts`, mock without `doorTeam`) is fixed and that spec passes (6 of 6). The whole suite was not rerun after that test-only fix (stated in the PR). Scratch database dropped. PR api#636 opened, linked to api#605, card moved to Dev - Done (eyyannnn, 2026-12-09)
  - Follow-up issues created from this task: app#510 (public `/u/<code>` page), app#511, mobile#594 (done in mobile#595), api#632; mobile#580 updated (eyyannnn, 2026-12-09)
  - rmValdez held the PR (2026-12-09 comment): removing the old check-in routes would break the web door, the released app and an api#637 test (eyyannnn, 2026-12-10)
  - Developer decision (2026-12-10): keep `PATCH /bookings/check-in` and `/attendees/check-in` beside `/check-in/person` and remove them in a later change; this reverses the 2026-12-09 removal. Merged `staging`; a booking-code scan now marks the booker checked in; the invitation read by guest id carries the door team. Full suite on a scratch database: 4131 passed, 2 slow sign-in tests timed out and passed on rerun (26 of 26). Developer chose not to post a reply or correct the PR description (eyyannnn, 2026-12-10)
- **Next steps:** remove the old check-in routes once web and mobile both scan personal QRs (no issue yet; api#632 waits on it).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/personal-qr-checkin` from `origin/staging` (pushed; PR api#636)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#605` (https://github.com/FORHU/fox-passport-republic-api/issues/605), closed (merged to staging), board status `Merged at staging`
- **Blockers and open questions:** the old check-in routes need a later change to remove them once web and mobile both scan personal QRs (no issue yet; api#632 waits on it). A declined guest is stopped only on the new route. Tokens rules are api#606, not this task. Booker is not told when a declined guest changes their answer at the door.
- **Last verified:** 2026-12-10

## Objective

Every citizen has their own QR (a random personal code). Scanned by a phone it opens their profile; scanned by the door team it checks them in. It replaces the booking code and per-guest ticket codes at check-in.

## Deliverables & Architecture Reference

[deliverables/eyyannnn/2026-12-09-personal-qr-checkin](../../../../deliverables/eyyannnn/2026-12-09-personal-qr-checkin/)

## Acceptance criteria

See api#605 (decided 2026-12-03): unique random code and `<site>/u/<code>` link; citizen can replace it, old code refused at once, no admin endpoint; public profile summary only; door check-in resolves the event; same rules as api#583; finds the person's place; marks a pending invitation accepted; booking counts as attended on first check-in; booking-code and ticket-code check-in removed; tests.
