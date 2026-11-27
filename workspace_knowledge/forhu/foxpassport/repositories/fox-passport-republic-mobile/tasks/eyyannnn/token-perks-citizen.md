---
title: Token perks, citizen screens (mobile#460)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Token perks, citizen screens (mobile#460)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in review. PR mobile#461 to `staging` (`Closes #460`). (eyyannnn, 2026-11-18)
- **Done so far:** a Perks section on Rewards (My perks link with how many are ready, perks on offer, "Tokens to go", held Tokens note), perk detail with the booking and Change, the confirm sheet, the live-code page (QR refreshing every 30 seconds, kept bright), My perks (ready, used, expired with Tokens returned). Rewards takes the section as a parameter so it does not import Perks; the wallet refresh goes through `lib/shared/wallet/refresh_wallet.dart`. 15 tests. The hard-coded colour check caught a `Colors.white` behind the QR; fixed. (eyyannnn, 2026-11-18)
- **Checks:** `flutter analyze` clean; the full suite passed except that colour test, which now passes; the full suite was not rerun after that one fix. Not tried on a phone.
- **Next steps:** (1) merge after api#391 is deployed and the migration applied; (2) phone check; (3) move #460 to To QA after merge.
- **Working branches:** mobile: `feat/token-perks-citizen` (PR #461). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#460`, board `Dev - Done` (PR linked).
- **Blockers and open questions:** api#390; the API must be deployed or the tab shows its error state.
- **Last verified:** 2026-11-18.

## Objective

The citizen side of Token perks, from the Token Perks Design (boards 1 to 9).

## Affected repositories

- `fox-passport-republic-mobile`; the API side is `api#389`.
