---
title: Relax the login rate limits
status: active
updated: 2026-11-11
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Relax the login rate limits

## Status and resume point

- **State:** in progress. PR [#305](https://github.com/FORHU/fox-passport-republic-api/pull/305) to `staging` is open and mergeable, but its CI check "Lint, Build & Test" **fails**, so it must not merge yet.
- **Done so far:**
  - `loginRateLimit` failed-login limits raised in a 15-minute window: per IP 30 to 100, per account 10 to 30, because the old limits locked out legitimate testing and sign-in. PR opened 2026-11-11. (eyyannnn, 2026-11-11)
  - Checked the CI log on 2026-11-11: two tests still expect the old limits. `tests/auth.rate-limit.spec.ts:88` expects 429 and gets 401; `tests/better-auth.brute.spec.ts:173` expects 429 and gets 200. (eyyannnn, 2026-11-11)
- **Next steps:**
  1. Update both specs to the new limits (derive the attempt counts from the config rather than hard-coding them), run them, push to `fix/relax-login-rate-limit`.
  2. Re-check `gh pr checks 305`; merge is the owner's.
  3. Decide whether 100 per IP is acceptable for production (the limit protects against password guessing).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; API: `fix/relax-login-rate-limit` (pushed, PR #305). The API clone is currently on `feat/booking-event-coordinates`.
- **PR mode:** inherits from the project README.
- **Issues:** none.
- **Blockers and open questions:** none, besides the failing specs. The PR body notes `build` fails locally on missing modules (`@jobuntux/psgc`, `libphonenumber-js/max`) with or without this change, and `test` did not finish locally, so the CI run was the first full test run.
- **Last verified:** 2026-11-11 (CI log read: lint and build pass in CI, the two specs above fail).

## Objective

Stop failed-login limits from locking out real users and testers, without removing the protection.

## Affected repositories

- `fox-passport-republic-api`: `loginRateLimit` and its specs.

## Requirements

- **In scope:** the per-IP and per-account failed-login limits and the tests that assert them.
- **Out of scope:** other rate limiters, the window length.

## Acceptance criteria

- Failed logins are limited at the new thresholds, and both rate-limit specs pass in CI.

## Testing requirements

`pnpm validate`, `validate:rbac`, `lint`, `build`, and the two specs named above; full `pnpm test` compared with the baseline (9 failures that also fail on a clean `origin/staging`).

## Dependencies and open questions

Whether the new thresholds are the right production values.

## Implementation notes

The tests hard-code the old counts; reading the thresholds from the same config as the limiter avoids this recurring.

## QA outcomes

CI on PR #305: lint and build passed, test failed (two assertions above). Vercel checks passed.

## Known limitations

A higher limit lets more password guesses through per window.

## Permanent documentation updated

None.
