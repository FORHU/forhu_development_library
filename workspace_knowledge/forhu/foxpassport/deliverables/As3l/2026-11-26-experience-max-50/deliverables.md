---
title: Years of Experience capped at 30, with CV-verified claims up to 50 — deliverables
status: active
created_by: As3l
updated_by: []
updated: 2026-11-26
---

# Years of Experience capped at 30, with CV-verified claims up to 50 — deliverables

1. [x] Branches `fix/experience-max-50` from `origin/staging` in the app and the api, and #423 moved to In progress.
2. [x] API schema and migration `20261126120000_experience_claim_cv`:
   - `claimedExperience` on all three application models;
   - `portfolioFile` on Provider and Organizer.
3. [x] API `src/utils/years-of-experience.ts`: the 30 cap, and claims up to 50 that need a CV. Wired into apply for all three roles.
4. [x] API review `experienceDecision` (`base` / `claimed`), and the CV included in the admin list.
5. [x] Web util and hook with a `max`, the `ExperienceClaim` component, and the claim wired into the Event Foxer, Provider and Organizer forms.
6. [x] Web admin: the claim badge, Approve at N / at 30, and "Can't confirm: set to 30 and flag the CV".
7. [x] Tests: API apply, organizer and review-decision specs; web util, hook, `ExperienceClaim` and admin claim tests.
8. [x] Checks:
   - app: `pnpm validate`, `pnpm type-check`, eslint on the changed files, tests
   - api: `pnpm validate`, `pnpm validate:rbac`, `pnpm build`, eslint on the changed files, role-request specs
   - the migration was applied to the local database, and the schema diff is empty
9. [ ] Browser check of the full flow on all three forms (see the task record).
10. [ ] `/code-reviewer`, then the PRs to `staging` (closes #423) and a comment on #423.
11. [ ] Mobile note to the mobile owner.

## Acceptance criteria (#423)

- [ ] The normal maximum is 30, and the field refuses more with a message.
- [ ] More than 30 (up to 50) only with the box ticked and a CV uploaded.
- [ ] The CV instructions ask for every role with dates, and at least 2 references.
- [ ] The API rejects over 50, and over 30 without a CV, for every role.
- [ ] The admin sees the claim and the CV, and can approve at the claim or at 30.
- [ ] "Can't confirm" sets experience to 30, flags the CV with a note, and keeps the claim.
- [ ] After a re-upload, the admin can approve at the claimed number.
- [ ] Valid values (0–30) and existing data still work.
