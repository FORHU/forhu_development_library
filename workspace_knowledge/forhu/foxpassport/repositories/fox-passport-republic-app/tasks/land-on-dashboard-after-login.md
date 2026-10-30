---
title: Land on your dashboard after login
status: archived
updated: 2026-10-29
created_by: As3l
updated_by: []
owner: As3l
---

# Land on your dashboard after login

## Status and resume point

- **State:** done. PR #198 was merged into `staging` on 2026-10-29 with CI passing. The
  manual browser check is still pending, and the follow-up work is in
  `role-based-navigation.md`.
- **Done so far:**
  - The user menu's "My Dashboards" list marks the dashboard you're in as **Current** (the
    developer's earlier uncommitted work; the extra blank line between every line removed).
    (As3l, 2026-10-29)
  - Sign-in (email, Google, Facebook) now falls back to the user's dashboard
    (`getDashboardPath`) instead of `/search`; a remembered return path still wins. Tests
    added. (As3l, 2026-10-29)
  - "My Dashboards" lists only the dashboards the user can open; the greyed-out locked
    rows with an "Apply" tag are gone ("Apply for a Role" in the same menu covers every
    role), and the now-unused `RoleLockDialog.tsx` is deleted. (As3l, 2026-10-29)
  - One app nav: every desktop header (`LandingHeader`, `UserHeader`, `RepublicHeader`) and
    the mobile bottom nav read the same list, `src/shared/lib/app-nav.ts`: Foxers · Map ·
    Republic · Bookings · Passport. "Profile" became "Passport" (still `/user`, the Citizen
    Dashboard); "Explore" and the citizen header's own link set are gone. Signed-out
    visitors see the public three. The creator dashboard's section tabs are unchanged.
    (As3l, 2026-10-29)
  - One top bar: `/user`, `/messages` and `/republic/investments` now use `LandingHeader`
    like every other app page, so Passport no longer swaps the bar. `UserHeader.tsx` and
    `RepublicHeader.tsx` deleted; `/republic/investments` dropped its own
    `MobileBottomNav` (the header renders it) and got `sm:pt-32`. (As3l, 2026-10-29)
  - "My Dashboards" no longer lists Citizen Dashboard or Republic Foxer Hub (they are
    Passport and Republic in the top bar); a **Foxers** entry (`/search`) comes first
    instead. A fresh sign-in lands a plain citizen on Foxers via the new `getLandingPath`;
    admins and Foxer roles still land on their dashboards. `getDashboardPath` (the
    "Go to dashboard" buttons) is unchanged. (As3l, 2026-10-29)
  - Investors get their own **Investor Dashboard** entry, opening the creator dashboard
    overview (`/creator-dashboard`); Creator Dashboard is for supply-side roles only, so
    they had no way in. Investors land on the same overview after login. (First built to
    open Partnerships; changed to the overview at the user's request.) (As3l, 2026-10-29)
  - All five app checks pass (validate, lint, type-check, 492 tests, build). (As3l, 2026-10-29)
  - Committed (`0c254879`), pushed, and opened
    [PR #198](https://github.com/FORHU/fox-passport-republic-app/pull/198) into `staging`.
    (As3l, 2026-10-29)
- **Next steps:**
  1. Check it in the browser on `pnpm dev` (see Acceptance criteria).
  2. Merged into `staging` (done).
- **Working branches:** library: `docs/foxpassport-workspace` (pull request: none);
  `fox-passport-republic-app`: `fix/land-on-dashboard-after-login` (from `origin/staging`
  `d78de753`), pushed, [PR #198](https://github.com/FORHU/fox-passport-republic-app/pull/198)
- **Issues:** none
- **Blockers and open questions:** none
- **Last verified:** 2026-10-29

## Objective

After logging in, the app sent everyone to `/search`, which isn't part of any dashboard, so
the user menu marked none as Current and a user couldn't tell which dashboard they were in.
Logging in now lands in a dashboard, so one is always marked.

## Affected repositories

- `fox-passport-republic-app`: sign-in redirects and the user menu

## Requirements

- **In scope:** where email, Google and Facebook sign-in land an existing user when no
  return path is remembered; the Current marker in the user menu.
- **Out of scope:** new users (still go to `/onboarding`); a signed-in visit to `/`
  (`home-redirect.ts`, still `/search`); `getDashboardPath` itself.

## Acceptance criteria

- A user with a Foxer or organizer role lands on `/creator-dashboard` and the menu shows
  Creator Dashboard as Current.
- An investor-only user lands on `/creator-dashboard` and the menu shows Investor
  Dashboard as Current; a Foxer who also invests sees both entries.
- A plain citizen lands on `/search` (Foxers, Current in the menu).
- An admin lands on `/admin` (Admin Dashboard, Current).
- "My Dashboards" shows Foxers plus only the role dashboards the user can open (a plain
  citizen sees Foxers alone); "Apply for a Role" stays for non-admins.
- Signed in, the top bar on every app page and the mobile bar offer the same five places
  (Foxers, Map, Republic, Bookings, Passport), with the current one highlighted, and it is
  the same bar (`LandingHeader`) on every app page except the creator dashboard.
- Signing in partway through a booking still returns to the booking page.

## Testing requirements

The app's `AGENTS.md` §4, localized change: `pnpm type-check`, `pnpm lint`, `pnpm validate`,
`pnpm test`.

## Implementation notes

- `src/shared/auth/returnTo.ts`: `takeReturnTo(fallback = APP_HOME)`; other callers
  (onboarding) keep `/search`.
- `src/features/auth/hooks/useAuth.ts`, `src/app/auth/google/callback/page.tsx`,
  `src/app/auth/facebook/callback/page.tsx`: pass `getLandingPath(user)` from
  `src/shared/lib/dashboard-path.ts` (`getDashboardPath`, except a plain citizen gets
  `/search`).
- `src/shared/components/layout/user-menu/UserMenuRoleSection.tsx`: lists
  `ROLE_DEFS.filter(hasRoleAccess)` only; Current marker, longest matching dashboard path
  wins.
- `src/shared/components/layout/UserMenuButton.tsx`: selecting a dashboard just navigates;
  `RoleLockDialog.tsx` deleted (nothing opened it any more). `applyHref` in `types.ts` is
  kept.
- `src/shared/lib/app-nav.ts`: `APP_NAV` (the five places, with icons and `requiresAuth`),
  `appNavFor(isAuthenticated)`, and the segment-safe `isNavActive`. Add or rename a main
  nav place here, never in a header. `LandingHeader` tabs use `px-4` below `xl` so five
  tabs plus the search box fit at 1024px.

## QA outcomes

- `pnpm type-check`: passed. (As3l, 2026-10-29)
- `pnpm lint`: passed. (As3l, 2026-10-29)
- `pnpm validate`: passed. (As3l, 2026-10-29)
- `pnpm test`: passed, 71 files, 479 tests; the Google callback test was updated from
  `/search` to the dashboard, with two new cases. (As3l, 2026-10-29)
- After hiding locked dashboards: type-check, lint, validate passed; `pnpm test` passed, 71
  files, 480 tests (role section test updated: lists unlocked, hides locked, no "Apply").
  (As3l, 2026-10-29)
- `pnpm build`: skipped for the menu changes (localized). (As3l, 2026-10-29)
- After the app nav change: validate, lint, type-check passed; `pnpm test` passed, 72
  files, 484 tests (new `appNav.test.tsx`, new signed-in case in `landingHeader.test.tsx`);
  `pnpm build` passed. (As3l, 2026-10-29)
- After moving every app page onto `LandingHeader`: validate, lint, type-check passed;
  `pnpm test` passed (72 files, 484 tests); `pnpm build` passed. (As3l, 2026-10-29)
- After the Foxers menu entry and citizen landing: validate, lint, type-check passed;
  `pnpm test` passed (73 files, 489 tests; new `landingPath.test.ts`, Google callback now
  expects `/search` for a citizen); `pnpm build` passed. The first run failed only on my
  new admin test case (it lacked the `admin:access` permission); fixed the test.
  (As3l, 2026-10-29)
- After the Investor Dashboard entry: validate, lint, type-check passed; `pnpm test`
  passed (74 files, 492 tests; investor cases in `landingPath.test.ts`, new
  `userMenuInvestor.test.tsx`); `pnpm build` passed. (As3l, 2026-10-29)
- After pointing Investor Dashboard at the overview: validate, lint, type-check passed;
  `pnpm test` passed (74 files, 492 tests). `pnpm build` skipped: a one-line route change
  in data plus tests, and the build passed one step earlier. (As3l, 2026-10-29)
- Before opening PR #198 (after the top-bar redesign was reverted): validate, lint,
  type-check passed; `pnpm test` passed (74 files, 492 tests); `pnpm build` passed.
  (As3l, 2026-10-29)
- Browser check: pending.

## Known limitations

- `/user/<id>` (any public profile) highlights Passport in the top bar.

## Permanent documentation updated

None yet.
