---
title: FoxPassport business flow change and release tracker
status: active
created_by: rmValdez
updated_by: []
updated: 2026-12-14
---

# Business flow change and release tracker

One shared list of every business flow that is changing, for the owner, Claude Code and Codex. It tracks status only: the detail lives in the linked issue, PR, task record or decision. Decisions and actions that need the owner are in the [decision and action register](owner-decisions-and-actions.md).

**Who updates it:** whoever moves a row (opens a PR, merges, deploys, verifies) updates that row and `updated` in the same library commit. Codex keeps its rows current from [codex-issue-fixes](tasks/rmValdez/codex-issue-fixes.md); Claude Code keeps the rest.

## Status words

A change moves through these in order. Never mark a later one without evidence. **Merged, deployed and verified are three different things**: a merged PR is not on dev, and a passing PR check is not verification.

| Status | Meaning | Evidence needed |
|---|---|---|
| Proposed | Suggested, not yet approved by the owner | Issue, finding or register entry |
| Approved | Owner approved building it | Register entry or owner message, with date |
| In progress | Branch exists, being built | Branch name |
| PR opened | PR to `staging` open, not merged | PR link |
| CI passed | The PR's required checks pass | `gh pr checks` result |
| **Merged into staging** | In `staging`. **Not** on dev yet | Merge commit |
| **Deployed to dev** | `staging` delivered to `main`; dev.foxpassport.com runs it (dev deploys from `main`) | Commit is an ancestor of `origin/main` and the dev deploy succeeded |
| **Verified on dev** | Checked working on dev. Where dev can't be used, "Verified on isolated <commit>" and say why | Test, date, link to the result |
| Released | In the store build or production release the owner authorized | Release tag or store build |
| Deferred | Owner postponed it | Register entry |
| Blocked | Can't move until something else happens | What it waits on |

Older rows may still say "PR open" (= PR opened), "Merged" (= Merged into staging), "Deployed" (= Deployed to dev) and "Verified" (= Verified on dev); each owner updates their own rows.

Releases to `main` are done by the owner by hand. Nobody merges or deploys without the owner's authorization.

## Flows changing

| # | Flow | Who notices | Today (on dev) | After the change | Issue / PR | Owner | Status | Verification | Depends on |
|---|---|---|---|---|---|---|---|---|---|
| F1 | Creating or editing gear | Providers, admins | A Provider can make their own gear live without approval | New gear is draft or pending; only an admin approval makes it live; approved gear still toggles among live states | [api#745](https://github.com/FORHU/fox-passport-republic-api/issues/745) / [api#746](https://github.com/FORHU/fox-passport-republic-api/pull/746) | Claude Code | **Merged** 2026-12-14 (`273daf3`); not deployed | Verified on isolated `staging` copy 2026-12-14 ([coverage matrix §6, task 5 re-run](audits/system-audit-2026-12-12/coverage-matrix.md)). Dev has no self-published gear (124 live, all seed). Re-check dev after release | Owner release to `main` |
| F2 | Identity documents in Foxer and ID applications | Applicants, admins | Code deployed, but dev has no private bucket configured, so identity-document uploads are switched off (they fail closed) | Revised by owner decision D10 (2026-12-14): documents stay in the existing media bucket under `users/<id>/private/`, readable only through 5-minute links the API issues to authorized admins; one bucket-policy Deny blocks anonymous and CDN reads of that prefix | [api#700](https://github.com/FORHU/fox-passport-republic-api/pull/700), bucket [api#737](https://github.com/FORHU/fox-passport-republic-api/issues/737) | Claude Code (verify), Clyde (bucket) | **Approved** (D10, implementation approved 2026-12-14). Code: **PR opened** [api#771](https://github.com/FORHU/fox-passport-republic-api/pull/771). Bucket policy and dev variable: **Blocked** on Clyde. Documents uploaded before 2026-10-01: outside the protected prefix, remediation needs owner approval. api#700 itself is Deployed to dev but uploads are off there | **Verified on isolated MinIO** (shared bucket, PR branch): fails closed when the prefix is readable; with the Deny, upload, ownership, 403 for unsigned reads, public media 200, admin links open and expire after 5 minutes, others refused. Not verified on dev. Task: [private-document-storage-security](repositories/fox-passport-republic-api/tasks/rmValdez/private-document-storage-security.md) | Owner approval of the code change; Clyde (or whoever has AWS access) adds the policy Deny and sets the dev variable ([api#737](https://github.com/FORHU/fox-passport-republic-api/issues/737), rescoped) |
| F3 | Admin decides a role application or an ID check | Admins (audit only, nothing on screen) | Decision not recorded in the audit log | Each decision recorded: admin, applicant, role, before and after status; no reason text | [api#744](https://github.com/FORHU/fox-passport-republic-api/issues/744) / [api#757](https://github.com/FORHU/fox-passport-republic-api/pull/757) | Claude Code | **Merged into staging** 281994da (#757), 2026-12-14; **verified on isolated `staging` 6f2299a8** (all five checks, 4,492 tests, 0 failed). **Not deployed to dev** (needs the owner's release to `main`) | New integration test 3/3; validate, validate:rbac, lint, build passed; suite 4,483 passed, 2 unrelated load timeouts pass alone | Owner review and merge |
| F4 | Refund of a completed service or gear booking | Admins, suppliers | The supplier's payout still goes out | Payout not yet sent: cancelled or held. Already sent: recorded as owed, admin settles by hand. No automatic Stripe reversal | [api#702](https://github.com/FORHU/fox-passport-republic-api/issues/702) | Codex | In progress (`_wt-cdx-702`) | Pending | None |
| F5 | Paying for a booking (Stripe confirms) | Citizens | Confirmation notification and email only when confirmed by hand | Sent when Stripe confirms too, once only | [api#707](https://github.com/FORHU/fox-passport-republic-api/issues/707) | Codex | Not started | Pending | None |
| F6 | Bad page number on payouts; follow list of an unknown user | Nobody normally | Server error (500) | Clear 400 or 404 | [api#716](https://github.com/FORHU/fox-passport-republic-api/issues/716) | Codex | Not started | Pending | None |
| F7 | Creating a venue with images | Venue Foxers | Failure seen on `main` in November | Fixed only if it still happens | [api#484](https://github.com/FORHU/fox-passport-republic-api/issues/484) | Codex | Not started (check first) | Pending | None |
| F8 | My Waitlist page | Citizens | Calls routes that don't exist | Uses the real waitlist routes | [app#552](https://github.com/FORHU/fox-passport-republic-app/issues/552) | Codex | Not started | Pending | API routes exist (Codex checks) |
| F9 | Login form | Everyone | Form has no fallback without JavaScript; 4 login tests fail | The form or the tests are fixed, whichever is wrong | [app#557](https://github.com/FORHU/fox-passport-republic-app/issues/557) | Codex | Not started (check first) | Pending | None |
| F10 | Browse by category | Citizens | Calls a venue route that doesn't exist | Uses the existing venue filter | [app#553](https://github.com/FORHU/fox-passport-republic-app/issues/553) | Codex | Not started | Pending | None |
| F11 | Sync Account | Signed-in users | Fix already on dev | No change; check only | [app#531](https://github.com/FORHU/fox-passport-republic-app/issues/531) (closed) | Codex | **Deployed**; not verified | Pending check on dev | None |
| F12 | Submitting a package after a supplier declined a line | Event Foxers | Error says "Waiting on <line>", as if the supplier hasn't answered | Message says the line was declined and must be removed or replaced. Rule unchanged: a declined required line still blocks submission | [api#748](https://github.com/FORHU/fox-passport-republic-api/issues/748) / [api#765](https://github.com/FORHU/fox-passport-republic-api/pull/765) | Claude Code | **Merged into staging** 1d19b8d0 (#765), 2026-12-14; **verified on isolated `staging` 6f2299a8** (all five checks, 4,492 tests, 0 failed). **Not deployed to dev** (needs the owner's release to `main`) | Unit test 3/3 (declined, expired, waiting); suite 4,484 passed, the old-wording test updated (12/12). Found in [coverage matrix §6, task 1](audits/system-audit-2026-12-12/coverage-matrix.md) | None |
| F13 | A newly submitted package in the admin queue | Admins | Can take up to 30 seconds to appear | Appears as soon as admins are told to refresh. **Defect confirmed:** user-side writes announce the change, but only admin decisions cleared the 30 s queue cache, so the refetch got the old page. Same for new venues, gear, services and role applications. Cache time unchanged | [api#749](https://github.com/FORHU/fox-passport-republic-api/issues/749) / [api#764](https://github.com/FORHU/fox-passport-republic-api/pull/764) | Claude Code | **Merged into staging** ab2f576b (#764), 2026-12-14; **verified on isolated `staging` 6f2299a8** (all five checks, 4,492 tests, 0 failed). **Not deployed to dev** (needs the owner's release to `main`) | Unit test: cache dropped before admins are told; full suite 4,483 passed, 0 failed. Found in coverage matrix §6, task 1 | None |
| F14 | Adding a favourite (double click, two devices) | Citizens | Two adds at the same moment can fail with a server error (158 of 200 racing adds failed in a repro) | Every add succeeds; one favourite is kept | [api#759](https://github.com/FORHU/fox-passport-republic-api/issues/759) / [api#762](https://github.com/FORHU/fox-passport-republic-api/pull/762) | Claude Code | **Merged into staging** 6997b6f0 (#762), 2026-12-14; **verified on isolated `staging` 6f2299a8** (all five checks, 4,492 tests, 0 failed). **Not deployed to dev** (needs the owner's release to `main`) | Race tests fail without the fix (2 of 7) and pass with it (7/7); two users stay separate; other DB errors still fail; full suite 4,485 passed, 0 failed. Also the flaky CI test from the audit backlog | None |

## Decided, not scheduled

Approved by the owner but not authorized for building yet. Nobody starts these without the owner's go-ahead (register: [decision and action register](owner-decisions-and-actions.md)).

| Flow | Decision | Where it's recorded | Build issue |
|---|---|---|---|
| A supplier leaves a package that has bookings | Event Foxer can replace them; bookings not auto-cancelled; paid bookings keep their price, replacement needs consent | DEC-006 in [findings](audits/system-audit-2026-12-12/findings.md) | [api#725](https://github.com/FORHU/fox-passport-republic-api/issues/725) (design first) |
| Booking methods and lifecycle | 7 answers recorded; migration not authorized | [ADR 0015](https://github.com/FORHU/fox-passport-republic-api/blob/staging/docs/adr/0015-booking-methods-and-lifecycle-decisions.md), [booking-architecture](tasks/rmValdez/booking-architecture.md) | Migration approval pending |

## Testing tools (not business flows)

| Tool | Problem | Owner | Status |
|---|---|---|---|
| API `seed:organizers` test-data script | Its accounts can't sign in, and none meets the Event Coordinator rule (Provider + `event_coordinators` specialty + approved background clearance) | Claude Code | [api#747](https://github.com/FORHU/fox-passport-republic-api/issues/747) / [api#763](https://github.com/FORHU/fox-passport-republic-api/pull/763): **Merged into staging** 6f2299a8 (#763), 2026-12-14; verified on isolated `staging` 6f2299a8 (4,492 tests, 0 failed); full suite 4,482 passed, 0 failed. Verified on a throwaway database: no `organizer` role, Ben and Olive pass the Coordinator rule, all 10 accounts sign in, Ben accepts his invitation |

## History

- 2026-12-14: created (rmValdez, via Claude Code).
- 2026-12-14: Claude Code opened api#757, #762, #763, #764, #765 for owner review; scope frozen after these (owner).
- 2026-12-14: status words aligned with the owner's list; F2 rescoped by owner decision D10 (identity documents stay in the existing bucket, protected by API authorization and a bucket-policy Deny).
- 2026-12-14: owner approved and Claude Code merged api#757, #762, #764, #765, #763 into `staging` (6f2299a8); combined verification on it passed. D10 implementation approved; PR opened.
