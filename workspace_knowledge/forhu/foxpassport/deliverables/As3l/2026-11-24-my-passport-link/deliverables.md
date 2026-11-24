---
title: My Passport button opens the passport page — deliverables
status: active
updated: 2026-11-24
created_by: As3l
updated_by: []
---

# My Passport button opens the passport page — deliverables

Branch: `fix/my-passport-link` (app), from `origin/staging` (`b251af21`).

## Steps

1. [x] `PublicCitizenProfileView.tsx`: My Passport links to `/user/passport`.
2. [x] Update the own-profile test's expected href.
3. [x] Checks:
   - the profile test passed (17/17)
   - lint on the changed files passed
   - `pnpm type-check` passed, after regenerating the stale `.next/types`
4. [x] `/code-reviewer` (pass), then PR [#413](https://github.com/FORHU/fox-passport-republic-app/pull/413) to `staging`.

## Scope extension: Passport tab opens the public passport

Same branch and PR (#413), at the developer's request.

5. [x] `src/shared/lib/app-nav.ts`:
   - add `appNavForUser(userId)`. The Passport tab opens `/user/<id>` instead of `/user`, and keeps the label "Passport" (the developer's choice).
   - Without an id, the item is left out.
   - `APP_NAV` is unchanged. `UserMenuAppNav` still uses it.
6. [x] `LandingHeader.tsx` (desktop Topbar):
   - use `appNavForUser(user?.id)`.
   - add `whitespace-nowrap` to the tabs.
7. [x] `MobileBottomNav.tsx`: use `appNavForUser(user.id)`.
8. [x] Tests: `appNav.test.tsx`, `landingHeader.test.tsx`.
9. [ ] Browser check. Blocked: it needs a signed-in account. Check that the Topbar and mobile Passport tabs open `/user/<id>`.
10. [x] Commit, push to `fix/my-passport-link`, update the title and body of PR #413. Merged `origin/staging` (kept the deletion of `useUserDashboard.ts`); CI passed.

## Scope extension: remove the Citizen Dashboard

At the developer's request. `/user` redirects to `/user/<own id>`, the developer's choice.

11. [x] `src/app/user/page.tsx` is now a redirect: `requireAuth()`, then `redirect('/user/<id>')`.
12. [x] Deleted:
    - `src/app/user/_components/UserDashboardClient.tsx`
    - `src/features/user/components/citizen/` (8 files)
    - `src/features/user/hooks/useUserDashboard.ts`
    - `getUserDashboard()` in `src/shared/lib/server/data.ts`
13. [x] Tests:
    - removed the `UserSavedVibes` cases from `loadingStates.test.tsx`
    - removed the hook from `POLLING_HOOKS` in `realtimeInvalidation.test.ts`
    - new `src/__tests__/user/userIndexRedirect.test.ts`
14. [ ] Browser check (signed in): `/user` → `/user/<id>`, and the passport page's back link lands on your passport.
