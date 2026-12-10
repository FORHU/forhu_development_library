---
title: My QR and door scan (mobile#580) - architecture
status: draft
created_by: eyyannnn
updated: 2026-12-09
---

# Architecture

Repository: fox-passport-republic-mobile. API: api#605 (`GET /v1/personal-code/me`, `POST /v1/personal-code/me/replace`, `GET /v1/personal-code/:code`, `PATCH /v1/bookings/check-in/person`).

- New feature `lib/features/my_qr/` (data, domain, presentation): the citizen's code and link, Replace. Route `/my-qr`, entry row in Passport.
- Door: `spaces` feature. `spaces_repository.checkIn` moves to the personal route and returns one of three results: checked in, choose an event, declined. `DoorGuestListPage` (shared/guests) loses ticket-code scanning.
- The scanner page is reused; the app takes the code from the last path segment of `<site>/u/<code>`.
- Feature isolation: features never import each other; shared pieces stay in `lib/shared` or `lib/core`.
