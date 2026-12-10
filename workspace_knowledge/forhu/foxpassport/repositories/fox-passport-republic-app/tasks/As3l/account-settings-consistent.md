---
title: Account Settings, the same page at every screen width
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Account Settings, the same page at every screen width

## Status and resume point

- **State:** done (merged into `staging`: `app#270` (2026-11-10); archived by rmValdez, 2026-12-10)
- **Done so far:** created the issue and put it on board #29 as In progress / XS; created the branch from `origin/staging` (As3l, 2026-11-10). Implementation: `/user/settings` renders `ProfileSettingsClient` at every width; deleted `MobileSettingsView`; the back button goes to `/user` at every width. validate, type-check, lint (0 errors), 824 tests and build pass (As3l, 2026-11-10)
  Added on the same branch at the developer's request: the `/search` Filters sheet on a phone showed two X buttons. `SheetContent` takes `showCloseButton` (default `true`), and the Filters sheet passes `false`, keeping the X next to the "Filters" title. All five checks pass again (As3l, 2026-11-10)
  Added on the same branch at the developer's request: the Foxer dashboard top bar pushed the bell and the user menu (burger) button off the bar between `md` and `xl` (e.g. 887px), because it showed every tab at once. Below `xl` it now shows 4 tabs and lists the rest in More, and hides the name/role text. 2 header tests added; all five checks pass (826 tests) (As3l, 2026-11-10)
  Committed `95fc96a8`, pushed, and opened PR #270 to `staging` at the developer's request (As3l, 2026-11-10)
- **Next steps:**
  1. Browser check, signed in, at desktop and phone width (under 1024px): header dropdown → Account settings opens the editor, back goes to `/user`, and `/user/settings?section=security` opens Security; on `/search` at phone width the Filters sheet shows one X, and it closes the sheet (as do Escape, an overlay tap and "Show results"); another sheet (mobile nav menu) still shows its X; on `/creator-dashboard` as a multi-role Foxer at 768, 887, 1023, 1024, 1279 and 1280px the burger is visible and opens the menu, no tab is cut off, More lists the hidden tabs below 1280px, and the active tab is highlighted even inside More
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/account-settings-consistent`, clean
- **Pull request:** https://github.com/FORHU/fox-passport-republic-app/pull/270, Merged into `staging`; CI `Lint, Build & Test`: pass (3m26s, on `95fc96a8`)
- **Issues:** `fox-passport-republic-app#269` (https://github.com/FORHU/fox-passport-republic-app/issues/269), board status `Dev - Done`, closed (merged to staging)
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

In the header dropdown, Account settings opens `/user/settings`. At `lg` and up that page is the settings editor. Under `lg` it showed a separate menu (Edit Profile, Roles & Verification, Wishlists, Log Out) instead, and all four of those links are already in the header dropdown. Both widths should open the same Account Settings page, with no duplicate buttons.

## Affected repositories

- `fox-passport-republic-app`: the settings route and the settings editor header; the `/search` Filters sheet close button; the Foxer dashboard top bar at tablet and small-laptop widths

## Requirements

- **In scope:** `/user/settings` shows the editor at every width; remove the phone-only menu; fix the phone back button that pointed to the menu.
- **Out of scope:** the header dropdown items, `/kyc`, `/wishlists`, the logout flow.

## Acceptance criteria

- `/user/settings` opens the Account Settings editor at every screen width
- The phone-only menu is removed
- The settings back button goes to `/user` at every width
- `/user/settings?section=<profile|privacy|security|danger>` still opens that section
- validate, lint, type-check, tests and build pass

## Testing requirements

All five repository checks, because a route file changed, plus a signed-in browser check at both widths.

## Dependencies and open questions

None.

## Implementation notes

- `src/app/user/settings/page.tsx`: always returns `ProfileSettingsClient` with `initialSection` from `?section=`. When the param is missing or invalid, the client defaults to `profile`. `requireAuth()` stays as the auth gate.
- `src/features/user/components/ProfileSettingsClient.tsx`: the two responsive `BackButton`s became one `BackButton href="/user"`. The phone one had pointed to `/user/settings`, which is now the page itself.
- `src/features/user/components/MobileSettingsView.tsx`: deleted. The settings page was its only importer.
- `src/shared/components/ui/sheet.tsx`: `SheetContent` takes an optional `showCloseButton` (default `true`, as in shadcn/ui). `src/app/search/_components/SearchClient.tsx` passes `false` for the Filters sheet, because `SearchFilters` draws its own "Close filters" X when given `onClose`.
- `src/features/dashboard/components/DashboardHeader.tsx`: `DESKTOP_TAB_SLOTS = 4`. Tabs past that get `hidden xl:inline` and are listed first in More with `xl:hidden`. More shows whenever there are tools or tabs that don't fit, and only below `xl` when it holds just those tabs. When the active page is one of those tabs, More is highlighted below `xl` only. The name/role block is `hidden sm:block md:hidden xl:block`, so the bell and burger always fit. Tests: `src/__tests__/responsive/DashboardHeader.test.tsx`.
- Other links to `/user/settings` (`SidebarWidgets`, `MobileCreatorBottomNav` "Profile") now land on the editor too.

## QA outcomes

- `pnpm validate`: passed
- `pnpm type-check`: passed. The first run showed 6 errors, all in stale `.next/types` from another branch's `/foxer` layout and none in `src/`. They cleared after `pnpm build` regenerated the types.
- `pnpm lint`: passed (0 errors, 89 warnings). No warnings on the changed lines; the one in `ProfileSettingsClient.tsx` (line 83) was already there.
- `pnpm test`: passed (117 files, 824 tests)
- `pnpm build`: passed
- After the Filters sheet fix: validate, type-check (0 errors), lint (0 errors, 89 warnings), 824 tests and build passed again
- After the dashboard header fix: validate, type-check (0 errors), lint (0 errors, 89 warnings), 826 tests and build passed. The jsdom network errors in the `DashboardHeader` test output were already there before this change (checked against the original test file).
- Browser check: pending

## Known limitations

None known.

## Permanent documentation updated

None needed.
