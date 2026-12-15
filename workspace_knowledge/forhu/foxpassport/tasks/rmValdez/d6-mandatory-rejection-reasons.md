---
title: D6 mandatory rejection reasons
status: in progress
updated: 2026-12-15
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
agent: Claude Code     # Codex: not yours; skip this task on resume
issues: [fox-passport-republic-api#782, fox-passport-republic-app#570]
prs: [fox-passport-republic-api#784, fox-passport-republic-app#572]
---

# D6: every admin rejection needs a reason

Approved by the owner on 2026-12-15. The rule: trimmed, 10 to 1,000 characters; the applicant sees the reason; it's audited; no internal note in v1; no backfill; resubmission rules unchanged. Scope: [D6 scope](../../deliverables/rmValdez/2026-12-15-decision-brief/d6-rejection-reasons-scope.md). Issues: [api#782](https://github.com/FORHU/fox-passport-republic-api/issues/782), [app#570](https://github.com/FORHU/fox-passport-republic-app/issues/570).

## Status and resume point

- **Now (2026-12-15):** PRs open for owner review, **not merged, not deployed**:
  - API [#784](https://github.com/FORHU/fox-passport-republic-api/pull/784). Local: validate, RBAC and build passed; test 354 files / 4,549 passed. Lint caught one unused import, fixed; re-run clean (0 errors, 6 existing warnings). CI passed.
  - Web [#572](https://github.com/FORHU/fox-passport-republic-app/pull/572). Local: validate, lint, type-check, test (282 files / 2,017) and build passed. The build first failed only for a missing worktree `.env`. CI passed.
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
