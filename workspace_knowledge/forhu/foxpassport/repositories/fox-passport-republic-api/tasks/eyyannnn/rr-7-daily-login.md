---
title: RR-7 API: Daily login claim and status
status: active
updated: 2026-11-13
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# RR-7 API: Daily login claim and status

Saved in `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/eyyannnn/rr-7-daily-login.md`.

## Status and resume point

- **Update 2026-11-13:** #341 is merged to `staging`. [api#348](https://github.com/FORHU/fox-passport-republic-api/pull/348) is also merged: the daily amount now ramps (day N pays base + `DAILY_LOGIN_STEP_TOKENS` x (N-1), default step 10, so 15, 25, ... 75 with a rule of 15; the day 7 bonus env is removed), and daily login now needs a paid booking attended in the current Manila month (new status reason `no_attended_booking`). **Open for the owner:** the monthly cap is still 100 Tokens, which a ramp reaches in about 4 days of a first cycle, after which daily login pays nothing until next month; the whiteboard says a flat 15, so the step may need to go back to 0. The phone check is still not built. Next for RR-7: First Booking and Verified badges, referrals, abuse controls.
- **State:** daily login slice built and in review; the rest of RR-7 (First Booking and Verified badges, referrals, abuse controls) not started. [api#341](https://github.com/FORHU/fox-passport-republic-api/pull/341) open to `staging` (part of #302, not `Closes`); its CI `Lint, Build & Test` passed (including the full suite and build, which I did not run locally). Not merged.
- **Issue:** [api#302](https://github.com/FORHU/fox-passport-republic-api/issues/302) (RR-7), board In progress. Mobile side: [mobile#424](https://github.com/FORHU/fox-passport-republic-mobile/issues/424).
- **Branch:** api `feat/rr-7-daily-login` (from `origin/staging`, pushed; the API clone is currently on it). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** auto (PR to `staging`, never merged by me).
- **Built:** `GET` and `POST /rewards/daily-login` (also under `/v1/rewards`) in a new `daily-login` module; the claim pays the `daily_login` RewardRule through `RewardService.grant` once per Manila day (idempotency key `daily_login:<user>:<day>`, a unique-violation catch for two taps), needs a verified email (403), and stops at `DAILY_LOGIN_MONTHLY_CAP_TOKENS` (100; the last claim of a month is trimmed). A data-only migration `20261113100000_add_daily_login_reward_rule` seeds the rule (15 Tokens, daily cap 1). A 7-day cycle on the status: `cycleDay`, `cycle`, `amount`, `nextAmount`; days 1 to 6 pay the rule's amount and day 7 adds `DAILY_LOGIN_DAY7_BONUS_TOKENS` (0 by default, so nothing pays differently until set). The two routes are allow-listed in `tools/validate-rbac-guards.mjs` with a reason, baseline unchanged at 178.
- **Checks:** `tests/daily-login.spec.ts` 28 pass; `tsc`, `pnpm lint`, `pnpm validate`, `pnpm validate:rbac` pass; prettier clean. End to end on a throwaway Postgres (removed afterwards) with every migration applied: rule seeded, claim 1 pays 15, claim 2 pays 0 (`alreadyClaimed`), unverified email gets 403, with 95 already earned the claim pays 5 then reads `cap_reached`. The full test suite and `build` were not run locally.
- **Developer database:** at the owner's request on 2026-11-12 `pnpm prisma migrate deploy` applied the migration to the 5433 database; a read-only check showed both multirole accounts verified and able to claim 15.
- **Not enforced (spec items open):** the verified phone (there is no phone-verified field on `User`); "paid only in a month with an attended paid booking" (Tokens pay at once up to the cap; the existing held-until-attendance rule is lifetime, not monthly).
- **Next steps:** review and merge #341, run `pnpm prisma migrate deploy` where it is deployed; badges, referrals and abuse controls; owner to decide the amounts (flat 15, or the blueprint's 5 a day with +20 on day 7 as a rule of 5 and a bonus of 15) and the two open rules above.
- **Blockers and open questions:** the owner decisions above; the daily login amounts and monthly cap are env settings until the admin screens (RR-8).
- **Last verified:** 2026-11-12.
