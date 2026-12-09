---
title: Mobile integration test suite (mobile#582) — architecture
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: []
---

# Mobile integration test suite — architecture

- `integration_test/app_e2e_test.dart`: 8 `testWidgets` (welcome and auth screens; live sign-in; Citizen discovery; passport and rewards; Venue, Event, Provider and Organizer spaces; sign-out). Each visit goes through `goRouterProvider` and fails on any uncaught Flutter exception.
- `test_driver/integration_test.dart` and the `integration_test` dev dependency.
- Runs against the API in `.env.prod` (dev.foxpassport.com) and signs in with `E2E_EMAIL` / `E2E_PASSWORD` (`--dart-define`; defaults are the seed admin). It only signs in and opens screens: it creates no data.
- Needs a device or emulator; not part of `flutter test` or CI.
- Recovered on 2026-12-09 from uncommitted 2026-12-03 work in this machine's mobile clone (branch `test/e2e-integration-suite`).
