---
title: D3 deleted accounts no longer publicly reachable
status: in progress
updated: 2026-12-15
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
agent: Claude Code     # Codex: not yours; skip this task on resume
issues: [fox-passport-republic-api#781]
prs: [fox-passport-republic-api#783, fox-passport-republic-app#571]
---

# D3: deleted accounts no longer publicly reachable

Approved by the owner on 2026-12-15 (targeted implementation of the gaps in the [D3 specification](../../deliverables/rmValdez/2026-12-15-decision-brief/d3-deleted-accounts-spec.md)). Issue: [api#781](https://github.com/FORHU/fox-passport-republic-api/issues/781).

## Status and resume point

- **Now (2026-12-15):** PRs open for owner review, **not merged, not deployed**:
  - API [#783](https://github.com/FORHU/fox-passport-republic-api/pull/783), `fix/deleted-account-public-access`. Local: validate, RBAC, lint, test (354 files / 4,525) and build all passed. CI passed.
  - Web [#571](https://github.com/FORHU/fox-passport-republic-app/pull/571), `fix/deleted-user-label`. Local: validate, lint, type-check and the relevant test passed. Full test and build skipped (copy-only change). CI passed.
- **Next action:** wait for the owner's review and merge decision (do not merge). Then, after release, verify on dev with a synthetic account: delete it, then check that the profile, passport and QR code answer 404.
- **API** (`fix/deleted-account-public-access`, worktree `active_workspace/_wt-api-d3`, test DB `foxpassport_d3_test` in `foxpassport-audit-postgres`):
  - Public profile (by id or username) and `GET /passport/:userId` answer 404 for a deleted account.
  - Personal-code and referral-code lookups skip deleted accounts. Deletion replaces the personal code and clears the referral code. Accounts deleted earlier are covered without a backfill. Referrals already made keep their record and rewards.
  - Deletion also scrubs the `user_profiles` row (photo, phone, address, city, state, country). This was a gap the spec missed: public views fall back to that row.
  - Name "Deleted User"; the passport cache is invalidated on deletion.
  - Test: `tests/account-deletion.public-access.integration.test.ts` (7 tests; 5 fail on the old code, all pass with the fix).
- **Web** (`fix/deleted-user-label`, worktree `_wt-web-d3`): the "Deleted user" fallback becomes "Deleted User" in two admin and package-history views.
- **Mobile:** no change needed. A 404 profile shows the same error state as a nonexistent user. To confirm with Paul.
- **Not covered here:** the deleted account's old avatar file stays in media storage, unreferenced. Retention periods wait for legal and privacy review.

- **Last verified:** 2026-12-15. Library branch `docs/rmValdez-foxpassport-workspace` (no library PR: mid-task). Code worktrees `_wt-api-d3` and `_wt-web-d3` are clean and pushed. Board: api#781 In progress.
