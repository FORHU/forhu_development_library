---
title: D3 deleted accounts no longer publicly reachable
status: in progress
updated: 2026-12-27
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
agent: Claude (sole agent from 2026-12-27 on rmValdez's instruction, because Codex is unavailable; Codex history preserved)
issues: [fox-passport-republic-api#781]
prs: [fox-passport-republic-api#783, fox-passport-republic-app#571, fox-passport-republic-api#808, fox-passport-republic-mobile#699]
---

# D3: deleted accounts no longer publicly reachable

Approved by the owner on 2026-12-15 (targeted implementation of the gaps in the [D3 specification](../../deliverables/rmValdez/2026-12-15-decision-brief/d3-deleted-accounts-spec.md)). Issue: [api#781](https://github.com/FORHU/fox-passport-republic-api/issues/781).

## Status and resume point

- **2026-12-27 afternoon (Claude):** live on the QA API, a deleted author's card returns `isDeleted: true` and the profile returns 404. Web didn't use the flag (app#628), so it's fixed in app#629. Part 3 retention proposal: [deliverable](../../deliverables/rmValdez/2026-12-27-deleted-account-content-retention/architecture.md), waiting on owner decisions. #794 stays open.

- **Refresh (2026-12-27, Claude):**
  - **Merged:** all D3 code is on `staging`: API #783 and #808, Web #571, and Mobile #699 (2026-12-18). api#781 is closed.
  - **Re-verified** on API `staging` `5b1331c5` in a fresh isolated test DB. The account-deletion public-access, follow-ups, anonymize and obligations integration suites passed, as part of a 32-file / 256-test run with no failures.
  - **Remaining, owner only:** api#794 is still OPEN because #808 only refers to it. Parts 1 and 2 are implemented. Part 3 (retained content that can identify a person) is an owner decision, not code.
  - **Next:** the owner decides part 3 and closes #794.
- **Acceptance refresh (2026-12-18):** read-only GitHub refresh confirms API issue #794 is OPEN; Mobile PR #699 merged to `staging` with exact-head Flutter CI success. In isolated `foxpassport_794_test` (210 migrations) and local Redis, four API D3 integration suites passed 26/26; focused Web public-profile/history regressions passed 24/24. Mobile Republic feed/comment/video/saved tests passed 54/54. Two previously failing profile-navigation tests shared the LaunchOverlay disabled-disposal defect; after separate fix #722, all 70 tests across the eight affected files pass, and the combined Mobile suite passes 2,620/2,620. No customer account or shared database was used. **Next:** keep #794 open pending owner acceptance/closure decision; run Dev-side acceptance when an authorized synthetic session is available.

- **Final GitHub refresh (2026-12-17):** Mobile PR [#699](https://github.com/FORHU/fox-passport-republic-mobile/pull/699) remains OPEN to `staging`; exact-head Flutter CI passed (`49993722997`), with no review or merge. Local scoped analysis had no findings and Republic tests passed 223/223. API #808 and Web #571 are released to `main` through API #813 and Web #580; D3 follow-up issue #794 remains OPEN pending acceptance/owner closure decision. No issue was closed.
- **Codex recovery refresh (2026-12-17):** Mobile PR [#699](https://github.com/FORHU/fox-passport-republic-mobile/pull/699) is open to `staging` from `fix/deleted-author-links` (`71daece`); its latest Flutter CI passed (run `49993722997`). Local formatting, diff check, scoped Flutter analysis (no issues), and Republic tests (223/223) pass. API `isDeleted` parsing and navigation suppression were checked across feed, saved posts, videos, and comment voice cards. No independent review, merge, or issue closure is recorded.

- **Latest (2026-12-17):** Web PR [#571](https://github.com/FORHU/fox-passport-republic-app/pull/571) and API follow-up [#808](https://github.com/FORHU/fox-passport-republic-api/pull/808) are on `main` via release PRs #580/#813; API and Web Deploy Dev workflows passed. Mobile author-link work is implemented locally on `fix/deleted-author-links` (six modified files); `dart format` and `git diff --check` pass. API author cards include boolean `isDeleted`, including comment authors. The deletion service sets the display name to `Deleted User`, clears username/avatar fields, and feed mapping removes the deletion timestamp. Flutter analysis/tests cannot launch child processes in this execution sandbox, so no Mobile PR has been opened. API issue #794 remains open; GitHub state could not be refreshed because the injected proxy is unreachable and cached `gh` authentication is invalid.
- **Next action:** run Mobile analyze and targeted/regression tests in an execution environment that can launch Flutter/Dart child processes; then open a PR to staging if they pass. Keep issue #794 open until all acceptance evidence and GitHub linkage are current.
- **Current (2026-12-16):** API follow-up [#808](https://github.com/FORHU/fox-passport-republic-api/pull/808) is open to `staging` at `f8e71651`; exact-head GitHub CI and Vercel passed. The correction ensures only the first paid booking for the referred account determines referral eligibility. Targeted integration tests (7 files / 74 tests), architecture/RBAC, scoped lint and build passed. Worktree `_wt-api-794` is clean. Existing D3 behaviors remain as described below. Web [#571](https://github.com/FORHU/fox-passport-republic-app/pull/571) is open with CI passed; Mobile author-link work remains with Paul. Independent review and owner merge approval remain pending. No merge or deployment.
- **Prior checkpoint (2026-12-15, evening): api#794 in progress**, branch `fix/deleted-account-follow-ups`, worktree `_wt-api-794` (from `staging` `f4dffd6b`), test DB `foxpassport_794_test`. Uncommitted at that checkpoint:
  - deletion voids pending referrals that can no longer be earned, on either side (`void`, `account_deleted`); an earned one (the friend's paid booking checked in or stamped) stays pending; rewarded, void and unrelated referrals are untouched; the count goes into the admin audit;
  - author cards on posts, reposts, media tags and comments carry `isDeleted`, never the date;
  - `GET /achievements/user/:id` and `GET /foxer-score/:id` answer 404 for a deleted (or unknown) account;
  - the leaderboard moved onto a versioned cache that deletion clears.
  - New test `tests/account-deletion.follow-ups.integration.test.ts`. Type-check passed. **Tests not yet passing:** the first run was stopped; it showed one expected failure (`feed.saved-posts.spec` needs `isDeleted` in its expectations) and load failures from a missing worktree `.env` (now restored).
  - **Next action:** re-run the related tests, update the feed mock expectations, run the full checks, then open the PR (Closes #794). Web and mobile: stop linking an author marked `isDeleted` (mobile with Paul). Content-deletion recommendation for identifying post text and media: still to write.

- **Now (2026-12-15):** PRs open for owner review, **not merged, not deployed**:
  - API [#783](https://github.com/FORHU/fox-passport-republic-api/pull/783), `fix/deleted-account-public-access`. Local: validate, RBAC, lint, test (354 files / 4,525) and build all passed. CI passed.
  - Web [#571](https://github.com/FORHU/fox-passport-republic-app/pull/571), `fix/deleted-user-label`. Local: validate, lint, type-check and the relevant test passed. Full test and build skipped (copy-only change). CI passed.
- **Formal review (2026-12-15, independent reviewer agent, read-only):** WARN with one blocker, now fixed.
  - **Blocker, fixed:** public feed posts (`GET /feed`, `/feed/:id`, signed-out) still carried a deleted author's badges and recent stamps through `AUTHOR_SELECT`. The author card now drops the passport (and `deletedAt`) for a deleted account; the post stays under "Deleted User". Commit `8aad2d6a`; the test fails on the old code and passes with the fix.
  - **Suggestion, applied:** caches are now cleared before the slower storage removal on deletion.
  - **Passed:** profile, passport, QR and door, referral, history, Deleted User label, sign-in revocation, active users unaffected, and mobile compatibility (404 handled on `citizen_profile_page.dart` and `check_in_page.dart`).
  - **Open questions for the owner:**
    1. Should a deleted user's public posts and comments stay visible under "Deleted User" (current), or be hidden?
    2. Should a pending referral whose referrer was deleted be voided when payouts are built?
    3. Do accounts deleted before this PR need a one-off backfill (name, codes, profile)? The new filters already block their lookups.
  - **Minor, not fixed:** the leaderboard cache can show the old name for up to 5 minutes. Achievement and foxer-score counts stay public; they are numbers only.
  - **After the fix:** local feed and D3 tests passed (14 files / 123 tests and 14 tests); build and lint passed. The full suite ran 4,524 passed with 2 failed (feed mocks without an author), then those were fixed and the feed tests re-run.
- **Merged (owner-approved, 2026-12-15):** API #783 as `30a90cf5` and web #571 as `b3ffaa63`, into `staging`. Pre-merge checks: reviewed head current, CI green, no blockers, merge-tree clean. Staging CI after all four D3/D6 merges passed: API `ce3cd7d1`, web `f2f9787c`. Issue api#781 is closed and on Dev - Done. **Not on `main` or dev:** the 14:25 release (API #789, App #573) went out before these merges.
- **Owner decisions after the review:** keep public posts under "Deleted User" with no identifying author metadata; void unearned pending referrals and keep earned ones; investigate earlier deletions read-only. Follow-up: [api#794](https://github.com/FORHU/fox-passport-republic-api/issues/794) (To-Do).
- **Earlier deletions (read-only dev check, 2026-12-15):** dev has **0** deleted accounts and **0** referrals, so there is nothing to clean up.
- **Next action:** after a release is authorized, verify on dev with a synthetic account. Then api#794.
- **API** (`fix/deleted-account-public-access`, worktree `active_workspace/_wt-api-d3`, test DB `foxpassport_d3_test` in `foxpassport-audit-postgres`):
  - Public profile (by id or username) and `GET /passport/:userId` answer 404 for a deleted account.
  - Personal-code and referral-code lookups skip deleted accounts. Deletion replaces the personal code and clears the referral code. Accounts deleted earlier are covered without a backfill. Referrals already made keep their record and rewards.
  - Deletion also scrubs the `user_profiles` row (photo, phone, address, city, state, country). This was a gap the spec missed: public views fall back to that row.
  - Name "Deleted User"; the passport cache is invalidated on deletion.
  - Test: `tests/account-deletion.public-access.integration.test.ts` (7 tests; 5 fail on the old code, all pass with the fix).
- **Web** (`fix/deleted-user-label`, worktree `_wt-web-d3`): the "Deleted user" fallback becomes "Deleted User" in two admin and package-history views.
- **Mobile follow-up (2026-12-17):** branch `fix/deleted-author-links`, worktree `_wt-mob-deleted-author-links` from latest staging. `PostAuthor` now parses `isDeleted`; feed, saved-post and video author links plus comment voice-card links are disabled for deleted authors. A focused model assertion was added. All six modified files were reviewed (the request referred to seven; current diff contains six). `dart format --output=none --set-exit-if-changed` and `git diff --check` pass. Analysis and tests are blocked because Flutter/Dart cannot spawn child executables in the Codex sandbox; direct `dart.exe --version` works, while `dart` batch bootstrap hangs on a cache lock outside the writable workspace. No commit or PR until SDK checks run.
- **Not covered here:** the deleted account's old avatar file stays in media storage, unreferenced. Retention periods wait for legal and privacy review.

- **Last verified:** 2026-12-17. API #808 and Web #571 are on main via release PRs #813 and #580; API/Web Deploy Dev passed. Mobile author-link follow-up is implemented on `fix/deleted-author-links`, pending SDK verification. Independent review and owner merge decisions remain with the team.
