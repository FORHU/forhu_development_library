---
title: Mobile integration test suite (mobile#582) — deliverables
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: [rmValdez]
---

# Mobile integration test suite — deliverables

1. [x] Suite saved on `test/integration-suite-582` from `staging` (`1303841`); `flutter analyze` and `dart format` clean.
2. [x] Run on a phone (Realme RMX3231): `staging` 5/8 (06–08 hit the duplicate GlobalKey crash, mobile#581); with mobile#591 merged in, 8/8.
3. [x] Re-run on current `staging`: 8/8 on the phone against dev.
4. [x] Test 08 kept as the Event Coordinator space (Coordinators get the Organizer space); test 06 also opens Team, Messages, Open packages; 8/8.
5. [x] PR [mobile#593](https://github.com/FORHU/fox-passport-republic-mobile/pull/593) merged to `staging` 2026-12-09.
