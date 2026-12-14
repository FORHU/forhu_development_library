---
title: FoxPassport decision and action register (owner)
status: active
created_by: rmValdez
updated_by: [rmValdez]
updated: 2026-12-14
---

# Decision and action register

Everything that waits on the owner (rmValdez) or on someone outside the agents. Agents don't act on these until the owner answers here or in chat; the answer is then recorded on the row with its date. Flow status lives in the [release tracker](release-tracker.md).

## Actions

| # | Action | Unblocks | Who | Status |
|---|---|---|---|---|
| A1 | Review and merge Claude Code's PRs: [api#757](https://github.com/FORHU/fox-passport-republic-api/pull/757) (#744 audit), [api#763](https://github.com/FORHU/fox-passport-republic-api/pull/763) (#747 seed), [api#765](https://github.com/FORHU/fox-passport-republic-api/pull/765) (#748 message), [api#764](https://github.com/FORHU/fox-passport-republic-api/pull/764) (#749 queue cache), [api#762](https://github.com/FORHU/fox-passport-republic-api/pull/762) (#759 favourite race) | Tracker F3, F12, F13, F14, seed tool | Owner | **Done 2026-12-14:** owner approved; Claude Code merged all five into `staging` (#757 `281994da`, #762 `6997b6f0`, #764 `ab2f576b`, #765 `1d19b8d0`, #763 `6f2299a8`); combined verification on `6f2299a8` passed (4,492 tests, 0 failed) |
| A2 | Private document storage, rescoped by D10: (1) approve the small API change that lets documents use the existing bucket; (2) Clyde, or whoever has AWS access, adds one Deny statement to the media bucket policy for `users/*/private/*` and sets the dev variable `AWS_S3_PRIVATE_BUCKET` to the media bucket's name; (3) the read-only check of where existing documents sit. Details: [infra checklist](audits/system-audit-2026-12-12/infra-checklist-private-storage.md) | [api#737](https://github.com/FORHU/fox-passport-republic-api/issues/737), tracker F2, audit sign-off, api#679 | Owner (1), Clyde (2, 3) | **Reopened 2026-12-14 (owner, revised D10): one bucket.** (1) [api#771](https://github.com/FORHU/fox-passport-republic-api/pull/771) revised to the minimum (runtime probe removed), **ready for owner review**, plus admin web [app#566](https://github.com/FORHU/fox-passport-republic-app/pull/566) (expired 5-minute links refreshed on demand); links stay 5 minutes (owner); **merged into `staging` 2026-12-14 by owner authorization** (api#771 `ba77d2f0`, app#566 `a936ce73`); (2) **authorized for Clyde 2026-12-14**: review readers, Deny rule, S3/CDN/role/public-media checks (6 steps in the infra checklist; stop and report if any fails). **No variable:** the owner removed `AWS_S3_PRIVATE_BUCKET` entirely (final D10; API PR from `fix/737-one-bucket-setting`). Because uploads then switch on with the release, the rule must be verified **before** that release. Shared EC2 instance role: existing limitation, future hardening; (3) optional. Order and checks: [infra checklist](audits/system-audit-2026-12-12/infra-checklist-private-storage.md) |
| A3 | Roll out the internal build in Play Console | mobile#518, [play-internal-release](repositories/fox-passport-republic-mobile/tasks/rmValdez/play-internal-release.md) | Owner | Open |
| A4 | Test Facebook sign-in with a real account; supply the login app's native client token | mobile#44, [google-facebook-login](tasks/rmValdez/google-facebook-login.md) | Owner | Open |
| A5 | Release `staging` to `main` when ready | Tracker F1, F3 and every later Merged row reaching dev | Owner | Open |
| A6 | Approve the one-time move of identity documents uploaded **before 2026-10-01**: they are stored as ordinary public media (`users/<id>/uploads/`, public link saved), outside the protected prefix. First Clyde counts them per environment (read-only); then copy to `users/<id>/private/`, update the rows, delete the old objects and invalidate the CDN | Security audit sign-off, tracker F2 | Owner (approve), Clyde (count, run) | **Deferred 2026-12-14** (owner). Nothing moved, deleted or changed. The exposure stays an **open security risk**, not resolved |
| A7 | Revised by the owner (2026-12-14, latest): "Restore existing business functionality through storage-layer compatibility alignment rather than suspending Foxer applications, identity verification, or supporting document uploads." Earlier options C1 (admin list marks unlinkable documents unavailable), C2 (503 on uploads) and C3 (web/mobile notice) are superseded and on hold (api#773, api#774 on Backlog; code kept local, no PRs). Today on dev no one can apply to be a Foxer or verify an ID, and the admin Foxer application list returns an error once any application has a stored document | Foxer applications, identity verification, the admin review list, release notes | Owner, Clyde | **In progress:** restored through A2 (revised api#771 plus the bucket policy). Flows stay unavailable on dev until A2 is applied and released. [storage task](repositories/fox-passport-republic-api/tasks/rmValdez/private-document-storage-security.md) |

## Decisions

| # | Decision needed | Context | Status |
|---|---|---|---|
| D1 | Approve or reject the booking migration | [ADR 0015](https://github.com/FORHU/fox-passport-republic-api/blob/staging/docs/adr/0015-booking-methods-and-lifecycle-decisions.md), [booking-architecture](tasks/rmValdez/booking-architecture.md) | Open |
| D2 | Which Provider fields are public | api#680 (SEC-04), [independent-engineering-audit](tasks/rmValdez/independent-engineering-audit.md) | Open |
| D3 | Anonymisation rules for deleted accounts | api#684 (DB-03), DEC-005 | Open |
| D4 | Which "Truffle" product the UI/UX research means | [ui-ux-research-initiative](tasks/rmValdez/ui-ux-research-initiative.md) | Open |
| D5 | Go-ahead to design the supplier-replacement flow | DEC-006, api#725 | Open (decided in principle, building not authorized) |
| D6 | Require a reason when rejecting a listing or role application (packages already require one) | Rule only in a draft requirement; [coverage matrix §6, task 3](audits/system-audit-2026-12-12/coverage-matrix.md) | Open |
| D7 | Let admins add new service and gear listing categories (today fixed in code) | Raised 2026-12-14; not needed for v1 | Open, recommended later |
| D8 | Restart the Partners app | Paused 2026-12-10, [partners-app-epic](repositories/fox-passport-republic-partners-app/tasks/rmValdez/partners-app-epic.md) | Open |
| D9 | Approve claim duration, reservation policy, notification channels, Citizen eligibility and ordering. FIFO remains proposed. | [Waitlist roadmap](deliverables/rmValdez/2026-12-14-citizen-waitlist/deliverables.md) | Open. Confirm before implementing these rules |

## Answered

2026-12-14 — **D10, final (owner):** remove the `AWS_S3_PRIVATE_BUCKET` requirement entirely; one bucket, one bucket setting (`AWS_S3_BUCKET`); documents under `users/<id>/private/`; ownership, authorization, audit, 5-minute links and the admin link refresh kept; removing the variable is not removing access control: the bucket rule must be verified before uploads go live. A7: restore flows through this alignment.

2026-12-14 — **D10, revised again (owner; superseded by the final entry above):** "Retain the existing AWS S3 bucket. The dedicated private bucket initiative is deferred. Align document storage with the existing infrastructure while preserving ownership, authorization, audit logging, and appropriate object-level access protection." No new bucket; documents under `users/<id>/private/` in the media bucket; the bucket policy (not the code) denies unsigned and CDN reads of that prefix. A6 stays deferred and an open security risk.

2026-12-14 — **D10, identity document storage (owner, approved):** the dedicated private bucket (api#737's provisioning) is **deferred**. Identity documents stay in the existing storage, tied to the uploader's `user_id` in the database, readable only through the API's ownership and role checks, with audit logging and 5-minute signed links. Direct public access must still be impossible: if the existing bucket can't block it, the smallest configuration change is proposed rather than assumed. Public media must keep working. Design and checks: [infra checklist](audits/system-audit-2026-12-12/infra-checklist-private-storage.md); flow: tracker F2. **Implementation approved by the owner the same day.** **Revised later on 2026-12-14 (owner): "Private storage initiative deferred. Existing storage infrastructure retained. Proposed dedicated and shared-bucket protection implementations are not proceeding at this time. Existing compatibility and security risks remain subject to review."** The compatibility review is in the [storage task](repositories/fox-passport-republic-api/tasks/rmValdez/private-document-storage-security.md).

2026-12-14 — The owner approved [Web #552](https://github.com/FORHU/fox-passport-republic-app/issues/552) for per-template membership only and approved eight linked follow-ups. Phase 1 may proceed independently while the full experience remains partially implemented. Its review PR is [app#561](https://github.com/FORHU/fox-passport-republic-app/pull/561) (CI pending). Ordering, claim duration, reservation, notification channels and Citizen eligibility remain open under D9. See the [product decision](deliverables/rmValdez/2026-12-14-citizen-waitlist/architecture.md) and [waitlist roadmap](deliverables/rmValdez/2026-12-14-citizen-waitlist/deliverables.md).
