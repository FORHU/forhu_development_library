---
title: Profile Passport Hub link in the tab row
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Profile Passport Hub link in the tab row

## Status and resume point

- **State:** done (merged into `staging`: `app#452` (2026-12-02); archived by rmValdez, 2026-12-10)
- **Done so far:** moved the passport link from the own-profile header into the tab row after Milestone Badges, renamed **Passport Hub ↗**. Updated the profile tests; tests, type-check and ESLint pass (As3l, 2026-12-01).
- **Done so far (cont.):** committed `d4dd8e68`, pushed, opened [app#452](https://github.com/FORHU/fox-passport-republic-app/pull/452) to `staging` on request (As3l, 2026-12-01).
- **Next steps:** 1. Manual check (see Acceptance criteria). 2. Lead review and merge of app#452 (manual). 3. Mark done once merged into `staging`.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `feat/profile-passport-hub-link` (pushed), clean
- **Pull request:** [app#452](https://github.com/FORHU/fox-passport-republic-app/pull/452), Open (awaiting review), CI "Lint, Build & Test" passed
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README
- **Issues:** none
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

The user asked for **My Passport** to sit beside the Milestone Badges tab on their profile, and for a better name for it. The chosen name is **Passport Hub**, with an ↗ because it opens the separate passport page.

## Affected repositories

- `fox-passport-republic-app`: `src/features/user/components/PublicCitizenProfileView.tsx` and its test

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-12-01-profile-passport-hub-link/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-12-01-profile-passport-hub-link/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-12-01-profile-passport-hub-link/diagrams.md)

## Requirements

- **In scope:** the own-profile header and tab row.
- **Out of scope:** the user menu's "My Passport" entry, and the passport page.

## Acceptance criteria

See [deliverables.md §3](../../../../deliverables/As3l/2026-12-01-profile-passport-hub-link/deliverables.md#3-acceptance-criteria).

## Testing requirements

Localized component change: the profile view test, `pnpm type-check`, and ESLint on the two files. `pnpm validate` and `pnpm build` are skipped.

## QA outcomes

- `PublicCitizenProfileView.test.tsx`: **passed**, 22/22. The test checks Passport Hub is the sibling right after the Milestone Badges tab and that "My Passport" is gone.
- `pnpm type-check`: **passed**.
- ESLint on the two files: **passed**, 0 problems.
- `pnpm validate`, `pnpm build`, full `pnpm test`: **skipped** (localized change).
- Manual browser check: **pending**.

## Permanent documentation updated
