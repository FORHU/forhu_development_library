---
title: D6 mandatory rejection reasons
status: in progress
updated: 2026-12-16
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
agent: Codex (primary active agent; Claude Code historical contributor)
issues: [fox-passport-republic-api#782, fox-passport-republic-app#570]
prs: [fox-passport-republic-api#784, fox-passport-republic-app#572, fox-passport-republic-api#811, fox-passport-republic-app#579]
---

# D6: every admin rejection needs a reason

Approved by the owner on 2026-12-15. The rule: trimmed, 10 to 1,000 characters; the applicant sees the reason; it's audited; no internal note in v1; no backfill; resubmission rules unchanged. Scope: [D6 scope](../../deliverables/rmValdez/2026-12-15-decision-brief/d6-rejection-reasons-scope.md). Issues: [api#782](https://github.com/FORHU/fox-passport-republic-api/issues/782), [app#570](https://github.com/FORHU/fox-passport-republic-app/issues/570).

## Status and resume point

- **Current follow-up (2026-12-16):** API PR [#811](https://github.com/FORHU/fox-passport-republic-api/pull/811) is open against `staging` for provider-specialty rejection reasons, the confirmed duplicate event-rejection email fix, and the dispute-rejection reason contract. API GitHub CI and exact-head local full suite passed on `4a949c68` (363 files / 4,614 tests); focused D6/API tests 27/27; architecture/RBAC, TypeScript/build passed; lint has 0 errors and 6 existing warnings. [Web PR #579](https://github.com/FORHU/fox-passport-republic-app/pull/579) adds the reason field to the existing refund-disputes admin panel and depends on API #811 merging first. Web GitHub CI passed; local full suite passed 284 files / 2,026 tests; type-check, scoped lint, focused test, and production build passed. The Web app has no provider-specialty review queue/dialog, so that specialty UI remains unimplemented.
- **Current blockers:** Keep #795 open until the provider-specialty queue/UI scope is resolved, the dispute reason and recipient visibility receive independent review (including Ian's financial review where applicable), and owner review/merge order is approved. No merge or deployment is authorized by this checkpoint.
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
