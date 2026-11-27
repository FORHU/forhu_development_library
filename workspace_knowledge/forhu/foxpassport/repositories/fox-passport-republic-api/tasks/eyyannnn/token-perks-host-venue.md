---
title: Token perks, host and venue side (api#392)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Token perks, host and venue side (api#392)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in review. PR api#394 to `staging` (`Closes #392`), stacked on api#391. (eyyannnn, 2026-11-18)
- **Done so far:** `POST /perks` (an Event Foxer on their own event package, or a Mayor on their own venue; Token price from the peso value at 5 per peso); `GET /perks/offered`; `POST /perks/:id/take-down` (returns Tokens to everyone holding it unused, safe to repeat); `GET /perks?templateId=`; `POST /perks/check` (a scanned live code must be from the last minute, a typed code is accepted) and `POST /perks/redemptions/:id/use` (a guarded write, once). Scanning rights follow ticket check-in (`canOnEvent` with `booking:check-in`) plus `canOnVenue` for a venue's own perk. 31 new tests, 54 perk tests in all. (eyyannnn, 2026-11-18)
- **Checks:** same as api#391: validate, rbac, lint, build pass; the same 12 database-drift failures; nothing run against a real database.
- **Next steps:** (1) merge after api#391; (2) seed data so the Perks tab shows choices (asked 2026-11-18, in progress); (3) move #392 to To QA after merge.
- **Working branches:** API: `feat/token-perks-host-venue` (PR #394). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-api#392`, board `Dev - Done` (PR linked).
- **Blockers and open questions:** api#390. Whether a package perk should also be limited by date is not decided.
- **Last verified:** 2026-11-18.

## Objective

Hosts and Mayors can offer and take down perks, and venue staff can check and use a guest's perk code once.

## Affected repositories

- `fox-passport-republic-api`; the mobile side is `mobile#462`.
