---
title: D6 mandatory rejection reasons
status: done
updated: 2026-12-27
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
agent: Claude (sole agent from 2026-12-27 on rmValdez's instruction, because Codex is unavailable; Codex history preserved)
issues: [fox-passport-republic-api#782, fox-passport-republic-app#570]
prs: [fox-passport-republic-api#784, fox-passport-republic-app#572, fox-passport-republic-api#811, fox-passport-republic-app#579, fox-passport-republic-app#581]
---

# D6: every admin rejection needs a reason

Approved by the owner on 2026-12-15. The rule: trimmed, 10 to 1,000 characters; the applicant sees the reason; it's audited; no internal note in v1; no backfill; resubmission rules unchanged. Scope: [D6 scope](../../deliverables/rmValdez/2026-12-15-decision-brief/d6-rejection-reasons-scope.md). Issues: [api#782](https://github.com/FORHU/fox-passport-republic-api/issues/782), [app#570](https://github.com/FORHU/fox-passport-republic-app/issues/570).

## Status and resume point

- **2026-12-27 night (Claude): done.** app#631 and mobile#802 are merged to `staging` and pass the full suites on the integrated staging, so api#795 is closed with evidence. Every check was Claude's own; there is no independent human review (PR #581 never had one either).

- **2026-12-27 evening (Claude):** api#795 parts 1 and 2 are on `staging`. Web's dispute reject sent no reason (app#630), fixed in PR app#631. Part 3 (event rejection emails) was verified with no defect. Waiting on app#631, mobile#802 and the owner's closure of #795.

- **2026-12-27 afternoon (Claude):** the Mobile gap is now mobile#799, implemented in PR mobile#802 and checked live: the admin reject refuses a short reason, and the applicant sees NOT APPROVED with the reason. api#795's own API scope (specialty suggestion and dispute reasons) is unchanged and still open.

- **Refresh (2026-12-27, Claude):**
  - **PR #581:** merged to `staging` on 2026-12-17 with no reviews recorded, so it was never independently reviewed before merging. The resume point's "refresh #581 and request review" step is therefore out of date.
  - **Merged:** API #784 and #811, Web #572 and #579, and the dispute-rejection reason commit `4a949c68` are all on `staging`. api#782 and app#570 are closed.
  - **Re-verified** on API `staging` `5b1331c5` in a fresh isolated test DB. These suites passed, as part of a 32-file / 256-test run with no failures: rejection-reason integration, admin dispute-rejection (2 suites), role-reason, decline-reason-text, and provider-specialty suggestion/edit/search.
  - **Remaining:** api#795 is OPEN because #811 said it does not close it. The 12-18 gap (Mobile does not show a Foxer-application rejection reason) still needs the assigned human's confirmation.
  - **Next:** the owner either accepts and closes #795, or opens a Mobile issue for that gap.
- **Acceptance refresh (2026-12-18):** API full suite passed (371 files / 4,697 tests), and focused rejection-reason integration passed **32/32** on the isolated synthetic DB. Focused Web reason/admin/applicant tests passed **8/8**; Mobile identity rejection-reason tests passed **7/7**. Read-only GitHub refresh confirms Web PR #581 merged to `staging` on 2026-12-17 with CI success; its merge commit is in Web release candidate #584 but not `main`. API #811 is already merged to `main`; follow-up issue #795 remains OPEN and unassigned. Source inspection confirms identity applicants see the stored reason; the Foxer-application rejection reason is still not shown in Mobile. **Next:** retain #795 open; confirm the Mobile Foxer-application requirement with the assigned human and obtain owner acceptance before closure.

- **GitHub refresh and self-review (2026-12-17):** Web #581 remains OPEN to `staging`, mergeable, with CI `49973287735` SUCCESS and no review requests/reviews. Codex reviewed the queue/dialog implementation; this is self-review, not independent review. Per the owner's instruction, Codex will not request reviewers for #581; the owner will coordinate that review. The `staging` branch has no required-review branch protection and no repository ruleset was returned, so this is an owner/process review request rather than an enforced GitHub gate. API #795 remains OPEN. API #811 and Web #579 are already present on `main` through release PRs #813 and #580; API/Web Deploy Dev checks passed, but no D6 business-flow smoke test was evidenced. No issue was closed.

- **Latest known (2026-12-17; not refreshed):** API PR [#811](https://github.com/FORHU/fox-passport-republic-api/pull/811) and Web PR [#579](https://github.com/FORHU/fox-passport-republic-app/pull/579) are on `main` via #813/#580; API and Web Deploy Dev workflows passed. Web PR [#581](https://github.com/FORHU/fox-passport-republic-app/pull/581) was open to `staging` with CI passed (run `49973287735`); local architecture validation, type-check, scoped lint, formatting, 10 focused tests, `git diff --check`, and production build passed. GitHub state and review requirements could not be refreshed because the execution environment's proxy is unreachable and cached `gh` authentication is invalid. The authorized independent review request was not sent. API issue #795 remains open.
- **Next action:** restore GitHub access, refresh #581 and request independent review; address findings, then coordinate issue #795 closure with the owner after the Web PR is merged into `staging`. Mobile Release Android was previously waiting; its current state is not refreshed.
- **Current follow-up (2026-12-17):** API PR [#811](https://github.com/FORHU/fox-passport-republic-api/pull/811) and Web PR [#579](https://github.com/FORHU/fox-passport-republic-app/pull/579) are merged into `staging`. Web PR [#581](https://github.com/FORHU/fox-passport-republic-app/pull/581) contains the specialty-suggestion queue and reason dialog on a branch from latest `staging`; focused local checks, production build, and GitHub CI run `49973287735` pass.
- **Current blockers:** PR #581 review and owner issue closure remain pending. API issue #795 is still open; no reviewer request was made.
- **Now (2026-12-15):** PRs open for owner review, **not merged, not deployed**:
  - API [#784](https://github.com/FORHU/fox-passport-republic-api/pull/784). Local: validate, RBAC and build passed; test 354 files / 4,549 passed. Lint caught one unused import, fixed; re-run clean (0 errors, 6 existing warnings). CI passed.
  - Web [#572](https://github.com/FORHU/fox-passport-republic-app/pull/572). Local: validate, lint, type-check, test (282 files / 2,017) and build passed. The build first failed only for a missing worktree `.env`. CI passed.
- **Merged (owner-approved, 2026-12-15):** API #784 as `ce3cd7d1` and web #572 as `f2f9787c`, into `staging`, after D3. Pre-merge checks passed. Staging CI passed. Issues api#782 and app#570 are closed and on Dev - Done. **Not on `main` or dev.** On release: an old web build's ID-check or reject-entire dialog can send under 10 characters and gets a 400 toast. The fix is to release the API and web together.
- **Owner decisions after the review:** a reason is also required for the specialty-suggestion reject and the dispute reject. Both host and client may be emailed on an event rejection, with the recipient rules to be verified. Follow-up: [api#795](https://github.com/FORHU/fox-passport-republic-api/issues/795) (To-Do).
- **Next action:** dev verification after a release is authorized; then api#795.
- **Formal review (2026-12-15, independent reviewer agent, read-only):** PASS with warnings, no blockers.
  - **Confirmed and fixed** (API commit `910467ca`): a listing rejected while a published package still held it served its reason through the public `GET /event-templates/browse/:id`, because the package read included the full venue, asset and service rows. Package reads and line writes now omit the nested `rejectionReason`. The test fails on the old code and passes with the fix. Added tests for number, array and object reasons, which were already refused.
  - **Fixed** (web commit `16d99231`): the "To reject the whole application" hint now also shows when documents are flagged, so the disabled button is explained.
  - **Passed:** all seven operations; 10 to 1,000 characters after trimming; RBAC unchanged (`queue:decide`, 403 tested); audit `metadata.reason`; approve clears the reason; old rejections without a reason still read; resubmission unchanged; safe rendering (React text, escaped email).
  - **Mobile: no break.** Mobile calls none of the seven endpoints; the only reject it sends is the unchanged venue-affiliation reject.
  - **Old web builds:** old admin dialogs still work. The old ID-check and reject-entire dialogs could send under 10 characters; they now get a 400 shown as a toast.
  - **Scope questions for the owner:**
    1. Should two admin rejections not in the seven also need a reason: specialty-suggestion reject (no reason today) and dispute resolve with `action: reject` (optional `adminNotes`)?
    2. Is the double email on event rejection intended (host and client)?
  - **Not fixed (low impact):** `publishEventTemplate` and event approve don't clear an old reason (a rejected package can't reach approve). Web tests for each dialog's disabled state are missing.
  - **After the fixes:** API full suite 354 files / 4,550 passed (before the last formatting-only change); validate, RBAC, lint (0 errors) and build passed; D6 test 32/32. Web type-check, lint (0 errors), validate and admin tests (5 files / 21) passed. Web build skipped: copy and condition change only.
- **Next action:** wait for the owner's review and merge decision (do not merge). Points to confirm in review:
  - the web listing dialogs go from a 20 to a 10-character minimum;
  - reasons are now in audit metadata, reversing api#744's choice.
- **After release:** verify on dev: reject a synthetic listing without a reason (400) and with one, then check the owner sees it.
- **API** (`feat/mandatory-rejection-reasons`, worktree `_wt-api-d6`, test DB `foxpassport_d6_test`):
  - One rule in `src/utils/rejection-reason.ts`, enforced in the services. It covers venue, gear, service, package, event request, role application and identity check. A failure is a 400 with code `REJECTION_REASON_REQUIRED` or `_TOO_LONG`.
  - Found during the work:
    - Venue, gear and service rejections never stored their reason. The columns existed but were never written; the reason went only into the notification and email. They now store it.
    - Identity checks already required a non-empty reason. The D6 scope document was wrong on this; corrected.
  - The reason is now in the rejection's audit event. api#744 had deliberately left it out, and the owner's D6 rule reverses that. The two api#744 tests are updated accordingly.
  - Privacy: the owner lists (`GET /asset`, `/service`, `/venues` by owner) answer without sign-in, so the reason is removed there unless the viewer is the owner or an admin. Approval clears an earlier reason.
  - Test: `tests/rejection-reason.integration.test.ts` (31 tests).
- **Web** (`feat/mandatory-rejection-reasons`, worktree `_wt-web-d6`):
  - Shared `shared/lib/rejectionReason.ts`. The four listing dialogs used a 20-character minimum and now use the approved 10; flag for the owner.
  - The phone admin view no longer sends "No reason given". Role-application and ID-check dialogs follow the same rule.
  - The applicant sees the reason: role applications on `/kyc`; rejected venues, gear and services on the owner dashboard (`RejectionNote`).
- **Mobile:** no admin rejection on mobile. The applicant identity page already shows the reason. The Foxer-application rejection reason isn't shown on mobile: coordinate with Paul.

- **Last verified:** 2026-12-15. Library branch `docs/rmValdez-foxpassport-workspace` (no library PR: mid-task). Code worktrees `_wt-api-d6` and `_wt-web-d6` are clean and pushed. Board: api#782 and app#570 In progress.
