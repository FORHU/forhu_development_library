---
title: Event Foxer package status (execution plan)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Execution plan

- [ ] `PackageStanding` domain and parsing from a template row; unit tests.
- [ ] `SpaceListing.package`; `ListingCard` detail line; Events tab shows it; "See status" in the event sheet.
- [ ] `PackageStatusPage`, route and provider (fresh detail); Message (callback from routes), Open in builder, Send for review.
- [ ] Overview "Packages waiting" rows.
- [ ] Copy in `app_en.arb`; `flutter gen-l10n`.
- [ ] Tests: standing logic, status screen states, Overview rows.
- [ ] `dart format`, `flutter analyze`, feature isolation scan, `flutter test`.
- [ ] Code review; PR to `staging` (`Closes #509`).

## Acceptance criteria

- [ ] Each package in the Events tab says where it stands.
- [ ] The status screen lists every Supplier's answer with days left or the decline reason, and what comes after.
- [ ] Message, Open in builder and Send for review work from the status screen.
- [ ] Home lists packages that wait on someone, and nothing when none do.
