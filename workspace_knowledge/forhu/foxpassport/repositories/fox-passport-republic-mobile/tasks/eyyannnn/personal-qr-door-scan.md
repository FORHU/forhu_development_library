---
title: My QR and the door scans personal QRs (mobile#580)
status: in progress
updated: 2026-12-10
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# My QR and the door scans personal QRs (mobile#580)

## Status and resume point

- **State:** in progress: PR mobile#595 merged into `staging` 2026-12-10. Slice 3 (deep links) waits on a decision; the camera has not been tried on a device.
- **Done so far:**
  - Task started: branch `feat/personal-qr-door-scan` from latest `origin/staging` in the clone `active_workspace/fox-passport-republic-mobile-notif` (clean; its old branch `feat/notification-tabs` was already merged); card moved to In progress (eyyannnn, 2026-12-09)
  - Found what exists: `mobile_scanner` and `qr_flutter` already in pubspec; `ticket_scanner_page.dart` (camera that returns a read code, test-injectable); `check_in_page.dart` (booking code then guest list); `DoorGuestListPage` in `lib/shared/guests/guest_list_pages.dart` (scans each guest's ticket code); `spaces_repository.checkIn` and `guests_repository.checkIn` call the old routes `/bookings/check-in` and `/bookings/attendees/check-in` (removed by api#605); `ticket_card.dart` shows the booking QR (eyyannnn, 2026-12-09)
  - Slice 1 built: `lib/features/my_qr` (model, repository, `MyQrController`, My QR page: name, QR on a white tile, Replace asks first), `/my-qr` route, QR icon in the Passport top bar, endpoints and strings; 5 widget tests (eyyannnn, 2026-12-09)
  - Slice 2 built: the door's "Scan a guest" sends the personal code to `PATCH /bookings/check-in/person`; a QR that is not a personal one is not sent; `choose` shows a sheet and re-sends with `eventId`; `declined` stops the guest with a dialog and "Yes, check them in" re-sends with `changeAnswer`; server refusals show its message. Removed: typed code, old endpoint constants, `CheckInResult`, `DoorGuestListPage` (it opened only after a booking scan) and its tests. The link parser moved to `lib/shared/personal_code` so My QR and the door share it (features must not import each other) (eyyannnn, 2026-12-09)
  - Slice 4 built (mobile#594): `lib/shared/door_team` (`DoorTeamMember`, `parseDoorTeam`, `DoorTeamSection` "Who runs the door") shown on the invitation screen and the booker's guest list; empty list shows nothing. The `BOOKING_CHECKED_IN` notice already sorts under Bookings and opens Tickets; a test pins it (eyyannnn, 2026-12-09)
  - Checks: `flutter analyze` clean, `dart format` clean on `lib` and `test`, `flutter test` 2322 passed. Committed `8e3390f`, pushed, PR mobile#595 opened, mobile#580 and mobile#594 linked and moved to Dev - Done (eyyannnn, 2026-12-09)
- **Plan (slices):**
  1. Foundation: endpoints, personal code model and repository, "My QR" screen with Replace (asks first), row in Passport. Tests.
  2. Door scanner: take the code from the `<site>/u/<code>` link, `PATCH /bookings/check-in/person`; show name and photo; `choose` list; `declined` stop with "Are they coming?" then `changeAnswer`; remove booking-code and guest-ticket scanning and the "scan the booking first" step. Only people allowed on an event that is on now see the door scanner; others' scans open the profile.
  3. `/u/<code>` opens the citizen's profile in the app.
  4. mobile#594: door team and the "checked you in" notice.
- **Next steps:** try scanning on a real phone; decide on slice 3 (needs the production domain, signing fingerprint and Apple team ID; recommended: web page only for now).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/personal-qr-door-scan` from `origin/staging` (clone `fox-passport-republic-mobile-notif`, pushed; PR mobile#595)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#580` and `#594`, closed, board status `Merged at staging`
- **Blockers and open questions:** api#636 is not merged; this PR must merge after it (merging the API removes the old check-in routes). My QR placement (Passport row) is my choice, not designed. Platform deep links for `/u/<code>` (Android intent filter, iOS associated domains) are not decided.
- **Last verified:** 2026-12-10

## Objective

Each citizen's QR in the app, and the door checks people in by it instead of booking and ticket codes.

## Deliverables & Architecture Reference

[deliverables/eyyannnn/2026-12-09-personal-qr-door-scan](../../../../deliverables/eyyannnn/2026-12-09-personal-qr-door-scan/)
