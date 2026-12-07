---
title: Profile Passport Hub link in the tab row Deliverables
status: active
updated: 2026-12-01
created_by: As3l
updated_by: []
---

# Profile Passport Hub link in the tab row Deliverables

## 1. Steps

1. [x] Remove the passport link from the header; add **Passport Hub ↗** after Milestone Badges in the tab row (As3l, 2026-12-01).
2. [x] Update `PublicCitizenProfileView.test.tsx`; run it, `pnpm type-check` and ESLint (As3l, 2026-12-01).
3. [ ] Manual browser check (see §3).
4. [x] Commit, push, and open the PR to `staging`: [app#452](https://github.com/FORHU/fox-passport-republic-app/pull/452) (As3l, 2026-12-01).

## 2. Files

- `src/features/user/components/PublicCitizenProfileView.tsx`
- `src/features/user/components/__tests__/PublicCitizenProfileView.test.tsx`

## 3. Acceptance criteria

- [ ] Own profile: the header shows only **Account settings**.
- [ ] Own profile: the tab row reads `Republic Activity | Venue Stamps | Milestone Badges | Passport Hub ↗`, and Passport Hub opens `/user/passport`.
- [ ] The row still scrolls sideways on a phone.
- [ ] Someone else's profile: no Passport Hub.
