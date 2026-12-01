---
title: Token perks, citizen side (api#389)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Token perks, citizen side (api#389)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in review. PR api#391 to `staging` (`Closes #389`), CI pending when last checked. (eyyannnn, 2026-11-18)
- **Done so far:** `perks` and `perk_redemptions` tables with a hand-written migration `20261118100000_add_token_perks` (new tables only, not applied anywhere); `GET /perks`, `GET /perks/:id`, `POST /perks/:id/redeem`, `GET /perks/mine`, `GET /perks/redemptions/:id/code`; the 30-second live code (HMAC of a per-redemption secret); an hourly job that returns the Tokens of perks that expired or whose booking was cancelled. A host perk is tied to an event package (`templateId`), not one booked event; this was corrected on the PR's branch after first using `eventId`. 23 unit tests. (eyyannnn, 2026-11-18)
- **Checks:** validate, validate:rbac, lint, build pass. Full suite: 12 failures in 3 database integration files, all the local database missing columns and tables from earlier migrations (`payouts.sourceChargeId`, `payouts.transferAttempts`, `payment_disputes`); not compared against a clean `staging`. The migration and the redeem and return transactions have never run against a real database.
- **Next steps:** (1) merge order: api#391, then api#394; (2) announce the database change, apply the migration, then run the redeem and return paths against a real database; (3) after merge to `staging`, move #389 to To QA.
- **Working branches:** API: `feat/token-perks-citizen` (PR #391). Design: https://claude.ai/artifact/FdQfuN4FXvinJDyxrpmwnx. Library: `docs/eyyannnn-foxpassport-workspace`. Spec: `deliverables/eyyannnn/2026-11-18-token-perks/`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-api#389`, board `Dev - Done` (PR linked). Owner decisions: `api#390` (To-Do).
- **Blockers and open questions:** the decisions in api#390 (who may offer, funding, rate as a setting, first kinds, FoxPassport perks, who scans, held Tokens).
- **Last verified:** 2026-11-18.

## Objective

Citizens spend Tokens on perks (a drink, a starter, a +1) offered by a venue or an event host, get a code, and the Tokens come back if it goes unused or the booking is cancelled.

## Affected repositories

- `fox-passport-republic-api`; the mobile side is `mobile#460`.
