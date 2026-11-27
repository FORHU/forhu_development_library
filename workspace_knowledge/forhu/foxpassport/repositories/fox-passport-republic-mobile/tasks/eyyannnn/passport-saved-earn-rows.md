---
title: Passport Saved and Earn as a Foxer rows (mobile#82)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Passport Saved and Earn as a Foxer rows (mobile#82)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in progress. Built, checked and in review; waiting on merge.
- **Done so far:**
  - Found the gap: the design (`docs/mobile-design.md`, Passport) puts Saved and Earn as a Foxer as rows under the badges. Saved lived only in Settings, and the Foxer pitch only as an Earn tab. (eyyannnn, 2026-11-18)
  - Added `SavedRow` and `EarnAsFoxerRow` (`lib/shared/widgets/passport_link_rows.dart`) to the Passport hero footer in `app_routes.dart`, one new string `passportEarnAsFoxerRow`, and `passport_link_rows_test.dart`. Settings row and Earn tab left as they were. (eyyannnn, 2026-11-18)
  - `flutter analyze` clean; new tests, `test/shared/widgets`, `test/features/passport`, `test/features/profile`, `test/routes` pass. Full suite and phone check not run. (eyyannnn, 2026-11-18)
- **Next steps:** (1) phone check that both rows show under Achievements and open Saved and Roles; (2) after merge to `staging`, move #82 to To QA.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; mobile: `feat/passport-saved-earn-rows` (PR #457 to `staging`, `Closes #82`). The 4 test files that show as modified in the clone differ only in line endings and are not part of this task.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#82`, board `Dev - Done` (PR linked).
- **Blockers and open questions:** the issue text is only "Follow-up from milestone 11 review"; the scope was read from the design spec. If the owner wanted Settings' Saved row removed, that is not done.
- **Last verified:** 2026-11-18.

## Objective

Passport shows rows for Saved and Earn as a Foxer, as the design says.

## Affected repositories

- `fox-passport-republic-mobile` only.
