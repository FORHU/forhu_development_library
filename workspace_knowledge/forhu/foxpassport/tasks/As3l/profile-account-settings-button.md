---
title: Account settings button on your own passport profile (app#312)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Account settings button on your own passport profile (app#312)

## Status and resume point

- **State:** done (merged into `staging`: `app#339` (2026-11-17), `app#338` (2026-11-17); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Investigated: the `isMe` CTA in `PublicCitizenProfileView.tsx` was a single "My Dashboard" link to `/user` with the `manage_accounts` icon. There was no link to settings.
  - Created `fix/profile-account-settings-button` from `fix/wishlists-default-header` with `gh issue develop`, so it is linked under #312's Development panel. Moved #312 to In progress.
  - Implemented, uncommitted: "My Passport" (`/user`, `person`) and "Account settings" (`/user/settings`, `settings`), plus 2 tests.
  - All 5 checks pass, and `/code-reviewer` passed. (As3l, 2026-11-17)
- **Done so far (cont.):** The user reviewed the code and asked for the PR.
  - Committed `c9c4c6fc` and pushed `fix/profile-account-settings-button`.
  - Opened stacked PR app#339 (https://github.com/FORHU/fox-passport-republic-app/pull/339) with base `fix/wishlists-default-header`.
  - Linked it under #312's Development panel with GraphQL `addCloseIssueReferences`. Verified: `closingIssuesReferences` = [312].
  - `gh pr checks 339`: no checks yet. CI runs only on PRs into `main` or `staging`. (As3l, 2026-11-17)
- **Next steps:**
  1. Signed-in browser check at 390px and 1280px, on your own profile and on another user's.
  2. After #338 merges, retarget #339 to `staging` and run `gh pr checks 339`.
  3. Mark done once it merges.
- **Working branches:** library: `docs/As3l-foxpassport-workspace`; `fox-passport-republic-app`: `fix/profile-account-settings-button` (PR app#339), **stacked on `fix/wishlists-default-header`** (app#338 → #337 → #336). This was the user's choice.
- **PR mode:** `manual` for this task (the user reviews first; no PR yet).
- **Issues:** `fox-passport-republic-app#312` (https://github.com/FORHU/fox-passport-republic-app/issues/312), board status `In progress`.
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Your own passport profile links straight to Account settings, and the Passport button's label and icon match where it goes.

## Affected repositories

- `fox-passport-republic-app`: `src/features/user/components/PublicCitizenProfileView.tsx` and `src/features/user/components/__tests__/PublicCitizenProfileView.test.tsx`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-17-profile-account-settings-button/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-17-profile-account-settings-button/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-17-profile-account-settings-button/diagrams.md)

## Requirements

- **Decision:** rename "My Dashboard" to **My Passport** with the `person` icon, matching the bottom-nav Passport tab that also opens `/user`. (As3l, 2026-11-17)

## Acceptance criteria

- [x] On your own profile, an **Account settings** button opens `/user/settings`. Covered by a test.
- [x] It isn't shown on other people's profiles, which keep Follow / Message / ⋯. Covered by a test.
- [x] The buttons wrap cleanly on mobile: `w-full` below `sm`, the same as the previous CTA. The browser check is pending.
- [x] My Passport's label and icon match its destination.

## Testing requirements

`pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`, and a signed-in browser check.

## Implementation notes

- On Windows, run Vitest from a cwd with an uppercase `C:\`.

## QA outcomes

- `pnpm validate`: passed (2026-11-17)
- `pnpm lint`: passed, 0 errors. None of the 86 warnings are in the changed files. (2026-11-17)
- `pnpm type-check`: passed (2026-11-17)
- `pnpm test`: passed, 136 files / 946 tests (2026-11-17)
- `pnpm build`: passed on the retry, after the Next.js `SecurityFatalError` upgrade notice (2026-11-17)
- `/code-reviewer`: passed, no blockers. Optional suggestion: share the repeated CTA `className` in a const. (2026-11-17)
- Signed-in browser check: pending
- CI: N/A until a PR into `staging` exists

## Permanent documentation updated

None yet.
