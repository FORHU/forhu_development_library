---
title: Staging integration of the 12-27 fixes
project: foxpassport
created_by: rmValdez
updated_by: [rmValdez]
date: 2026-12-27
status: done
---

# Staging integration of the 12-27 fixes (2026-12-27 night, Claude)

Every check here is Claude's own: Claude is the only agent while Codex is unavailable. The code review was done by an AI subagent. None of it is an independent human review.

## PR inventory before merging

| PR | Issue | Head | CI | Mergeable | Reviews |
|---|---|---|---|---|---|
| api#896 (test only) | api#791 follow-up | `c3b150cd` | pass | yes | none |
| api#895 | api#894 | `41149347` | pass | yes | none |
| api#898 | api#897 | `121ab4ef` | pass | yes | none |
| app#627 | api#894 (Web) | `add1c3a3` | pass | yes | none |
| app#629 | app#628 | `0bd07417` | pass | yes | none |
| app#631 | app#630, api#795 (Web) | `cb11c563` | pass | yes | none |
| mobile#801 | api#894 (Mobile) | `d043adca` | pass | yes | none |
| mobile#802 | mobile#799, api#795 (Mobile) | `5e04ce0a` | pass | yes | none |
| mobile#800 | mobile#796 | `63905588` | pass | yes | none |
| mobile#798 | mobile#797 | `03ee1ed2`, then `50c279df` | pass | yes | none |

- **Branch protection:** `staging` is unprotected in all three repos, and no PR had a requested change.
- **Deploys:** they trigger on `main` or a manual run only, so merging to `staging` deployed nothing.
- **Dependencies:** none are required for correctness. Each client change only hides a button that the API now refuses anyway.
- **Shared file:** #800 and #802 make identical formatting changes to the generated `app_localizations.dart`.

## Review (AI subagent, read-only)

No PR had a blocking defect. Findings:

- **mobile#798, should-fix, fixed before merging.**
  - The problem: editing a published event whose category came back as `other` with no label was stuck on Basics. All 10 seeded events are like this.
  - The fix: the label is now asked of drafts only (`50c279df`).
  - The test: it fails without the fix (mutation check).
- **mobile#800, device check.** The Philippine province now comes only from `subAdministrativeArea`. A Metro Manila address may therefore fill in no province. This is added to the physical-device check on mobile#796.
- **Nits, left as they are:**
  - api#895: if a booking ends between the check and the write, the citizen sees the generic "cannot be cancelled at this stage" message.
  - app#627: the Cancel button stays on a page left open past the booking's end. The API then refuses with the clear message.
  - app#629: one test ends without an assertion.
  - mobile#800: the Plus Code regex is weaker than its comment says. The comma rule covers the gap.
- **Pre-existing, not a link bug:** an old `@handle` in someone else's post text leads to the normal "not found" page once that person is deleted. This is now a question in the api#794 decisions.

## Merges (merge commits, branches kept)

| Repo | Order | staging after |
|---|---|---|
| API | #896 `1e112e46`, #895 `2da0d3b8`, #898 `23349da6` | `23349da6` |
| Web | #627 `cdf02b6f`, #629 `30979ca4`, #631 `99e06ef1` | `99e06ef1` |
| Mobile | #801 `4fc2b9a4`, #802 `d1477548`, #800 `a3d30eaa`, #798 `59474390` | `59474390` |

CI on each final staging head: **success** (API, Web and Mobile).

## Full suites on the integrated staging (local)

| Repo | Result |
|---|---|
| API `23349da6` | validate and lint pass; build (`prisma generate && tsc`, the type check) passes. Tests: 394 files, **5,075 passed**, 25 skipped, 0 failed. |
| Web `99e06ef1` | validate, lint (0 errors, 81 warnings), type-check: pass. Tests: 321 files, **2,334 passed**. Build: passes with `NEXT_PUBLIC_API_URL` set; it fails without it because the worktree has no `.env`. |
| Mobile `59474390` | Tests: **3,053 passed**. `flutter analyze` finds 30 *info* items (no warnings or errors) with the local Flutter 3.44.9. CI's pinned 3.47.7 analyzer passes clean. |

## Live checks on the QA API at API staging `23349da6`

All of these used synthetic seed accounts and the isolated QA database.

- **api#894:** the ended, confirmed booking `seed-abooking-speakers-xl`:
  - The preview shows `eligible: false` with the "over" message.
  - `DELETE` answers 400 with "Report a problem instead".
  - The status stays `confirmed`.
- **api#897:** the role application and its rejection notification:
  - Applying shows "Application for Event Foxer submitted successfully".
  - The admin's rejection notifies "Your Event Foxer application was rejected. Reason: …".
- **Cross-role authorization,** with a citizen account:
  - Admin role list and review: 403.
  - Admin disputes list and resolve: 403.
  - Another person's booking, read and cancel preview: 404.
  - Changing another person's booking status: 403.
  - Withdrawing another person's application: 404.
  - No session: 401.
  - Nothing changed in the database.
- **New defect, api#899 (low):** cancelling someone else's booking answered "Only the person who booked this can cancel it". A missing id says "not found", so the route confirmed the id exists. Fixed on `fix/899-cancel-not-found`; PR left open.

## Live check of the mobile#798 fix (Android emulator, Mobile staging `59474390`)

- **Account:** synthetic Event Foxer `ef-01@foxers.ph` (seed data; it was given the QA password in the isolated QA database).
- **Setup:** opened the published package "Mini Music Festival" (category Other, no label) and chose Edit event.
- **Result:** Basics shows Other selected with an empty label. Continue moved to step 2 (Location); before the fix it held on Basics. Nothing was saved.
- **Evidence:** `evidence/full-platform-live-qa-2026-12-21/qa-1227-798-live-basics.png` and `qa-1227-798-live-continue.png`.
- **Follow-up:** api#899's fix is in PR api#900, left open for review.

## Issues

- **Closed with evidence:** api#894, api#897, api#795, mobile#797, mobile#799, app#628, app#630.
- **mobile#796 stays open:** the fix is merged, but a check on a real phone is pending.
- **Board:** the closed items are Done, and api#899 is In progress.

## Worktrees

Removed **34** worktrees. Each one was checked first:

- no changes, untracked files included;
- the branch equal to its pushed copy;
- the PR merged;
- no lock on it.

What was removed:

- **Web:** `_wt-cl-555/605/607/608/609/610/615/618/620/621`, plus all 11 `_wt-cl-wuix*`.
- **API:** `_wt-cl-572/821/839/840/842/844/850`.
- **Mobile:** `_wt-cdx-mob-d5-supplier-withdrawal`, `_wt-cl-656/733/738`, `_wt-cl-mob-725/729`.

Their branches are all kept. Windows path limits left some partial folders behind; Git had already deregistered them, and they were then deleted.

Kept on purpose:

- **`_wt-cdx-837-local-isolation`:** holds Codex's api#837 verification logs, which are ignored files found nowhere else.
- **`_wt-cl-856-required-items`:** holds an API test env file.
- **`_wt-cl-mob-741-price-quote`:** holds the full Mobile `.env.dev`/`.env.prod`. These differ from the main clone's files, and the removed copies were byte-identical to them.
- **Unchanged from the morning audit:** `_wt-private-passport` (unfinished merge, backup branch verified), the Codex QA worktrees with uncommitted changes, `_wt-cdx-mob-item-cancel` (1 uncommitted file), local-only detached heads (`_wt-cl-843-*`, `_wt-e2e-fixes`), `_wt-cl-preview`, the `_wt-cl-merge-*` branches, and the QA runtimes.
