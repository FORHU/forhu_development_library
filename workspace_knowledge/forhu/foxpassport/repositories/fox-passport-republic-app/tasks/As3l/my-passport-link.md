---
title: Passport links open your public passport; Citizen Dashboard removed
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Passport links open your public passport; Citizen Dashboard removed

## Status and resume point

- **State:** done (merged into `staging`: `app#413` (2026-11-24); archived by rmValdez, 2026-12-10)
- **Done so far** (As3l, 2026-11-24):
  1. **My Passport button:** on your own profile, it opens `/user/passport`. Commit `e5b52b96`.
  2. **Passport tab:** the desktop Topbar and mobile bottom nav open `/user/<own id>` instead of `/user`. The label stays "Passport" (the developer's choice). This uses `appNavForUser` in `src/shared/lib/app-nav.ts`. Commit `7ceb3699`.
  3. **Citizen Dashboard removed:** `/user` now redirects to `/user/<own id>`. Deleted:
     - `UserDashboardClient`
     - `features/user/components/citizen/*` (8 files)
     - `useUserDashboard`
     - `getUserDashboard`

     A new redirect test was added. Commit `7438df36`.
  4. **Merged `origin/staging`:** it conflicted on `useUserDashboard.ts`, which staging #418 had changed and this branch deleted. The deletion was kept. Merge commit `080ce0cd`.
  5. **Checks after the merge:**
     - `pnpm validate`, `pnpm type-check`, `pnpm lint` (0 errors): passed.
     - `pnpm build`: passed before the merge.
     - `pnpm test`: 1201/1202. The one failure, `permissions.test.ts`, is pre-existing: it compares against the local API clone, which has `rewards:manage`.
     - `/code-reviewer`: passed.
  6. **PR [app#413](https://github.com/FORHU/fox-passport-republic-app/pull/413):** retitled "fix(passport): Passport links open your public passport; remove the Citizen Dashboard". CI "Lint, Build & Test" passed. The PR is mergeable.
- **Next steps:**
  1. Browser check, signed in:
     - the Passport tabs (desktop and mobile) and `/user` open your own passport
     - the passport page's back link lands on your passport
     - signed out, `/user` → sign in
  2. Owner review and merge of #413 (manual).
  3. Mark done → `/checkpoint` for library integration.
- **Working branches:**
  - library: `docs/As3l-foxpassport-workspace` (pull request: none yet; mid-task checkpoint)
  - `fox-passport-republic-app`: `fix/my-passport-link` (pushed at `080ce0cd`, clean working tree; PR #413)
- **PR mode:** `auto` (visibility: `ready`), from the project README.
- **Issues:** none. The developer chose not to create one.
- **Blockers and open questions:** the browser check needs a signed-in account (the developer's).
- **Last verified:** 2026-12-10

## Objective

1. On your own public passport, the **My Passport** button opens the passport page (`/user/passport`), not the dashboard (`/user`).
2. The **Passport** tab (desktop Topbar and mobile) opens the signed-in user's own public passport (`/user/<id>`).
3. The Citizen Dashboard frontend is removed. `/user` redirects to `/user/<own id>`.

## Affected repositories

- `fox-passport-republic-app`:
  - `src/features/user/components/PublicCitizenProfileView.tsx`
  - `src/shared/lib/app-nav.ts`
  - `src/shared/components/layout/LandingHeader.tsx`
  - `src/shared/components/layout/MobileBottomNav.tsx`
  - `src/app/user/page.tsx`
  - the deleted dashboard files
  - `src/shared/lib/server/data.ts`
  - tests

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-24-my-passport-link/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-24-my-passport-link/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-24-my-passport-link/diagrams.md)

## Requirements

- **In scope:**
  - the own-profile My Passport button
  - the desktop Topbar's Passport tab and the mobile bottom nav's avatar tab
  - removing the Citizen Dashboard, with `/user` kept as a redirect so the existing links and the role-less fallback in `getDashboardPath` keep working
- **Out of scope:**
  - the user menu's "My Public Passport" entry (unchanged)
  - the "Go to" list in the dashboard header menus (`UserMenuAppNav`, still Passport → `/user`, which now redirects)
  - the back links to `/user`

## Acceptance criteria

- On your own profile, My Passport opens `/user/passport`.
- Account settings still opens `/user/settings`.
- Neither button shows on other people's profiles.
- Signed in, the desktop Topbar's **Passport** tab opens `/user/<own id>`. No tab links to `/user`.
- The mobile avatar tab (Passport) opens `/user/<own id>`. The other mobile tabs are unchanged.
- Signed-out visitors see the landing tabs and the menu sheet as before.
- Signed in, `/user` redirects to `/user/<own id>`. Signed out, `/user` still sends you to sign in.

## Testing requirements

This changes routing and shared navigation, so run all 5 checks:
- `pnpm validate`
- `pnpm lint`
- `pnpm type-check`
- `pnpm test`
- `pnpm build`

Then do a signed-in browser check.

## QA outcomes

- **First fix (My Passport button)** (As3l, 2026-11-24):
  - Profile test: passed, 17/17.
  - Lint on the changed files: passed.
  - `pnpm type-check`: passed, after regenerating the stale `.next/types`.
- **Full change, after the staging merge** (As3l, 2026-11-24):
  - validate, lint (0 errors), type-check: passed.
  - build: passed.
  - test: 1201/1202. The one failure is the pre-existing `permissions.test.ts`.
  - CI on #413: passed.
- **Browser check:** pending; it needs a signed-in account.

## Permanent documentation updated

None.
