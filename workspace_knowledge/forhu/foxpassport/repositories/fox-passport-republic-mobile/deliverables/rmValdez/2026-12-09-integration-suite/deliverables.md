---
title: Mobile integration test suite (mobile#582) — deliverables
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: []
---

# Mobile integration test suite — deliverables

1. [x] Suite saved on `test/integration-suite-582` from `staging` (`1303841`); `flutter analyze` and `dart format` clean.
2. [x] Run on a phone (Realme RMX3231): `staging` 5/8 (06–08 hit the duplicate GlobalKey crash, mobile#581); with mobile#591 merged in, 8/8.
3. [ ] Re-run on current `staging` (mobile#591 now merged): expect 8/8.
4. [ ] Decide: open the PR now, or first replace the retired Organizer space test (08).
5. [ ] PR to `staging` (`Closes #582`).
