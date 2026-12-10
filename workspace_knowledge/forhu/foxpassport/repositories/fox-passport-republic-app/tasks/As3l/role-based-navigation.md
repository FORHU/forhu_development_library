---
title: Role-based navigation, dashboard switching and access control
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [As3l, rmValdez]
owner: As3l
---

# Role-based navigation, dashboard switching and access control

## Status and resume point

- **State:** done (merged into `staging`: `app#200` (2026-11-03), `library#52` (2026-10-30); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Mapped route guards, per-role navigation, and a visibility audit of the nav shell,
    content pages and the creator dashboard (about 80 findings, grouped A/B/C plus bugs; see
    Requirements). (As3l, 2026-10-29)
  - Created issue #199 and put it on board #29 (In progress, XL). Created the branch from
    `origin/staging` `e6f940b3`. (As3l, 2026-10-29)
  - Implemented sections 1–6 with tests: 39 changed files plus 12 new ones, all
    uncommitted. Formatted only new files and files that were Prettier-clean on staging.
    (As3l, 2026-10-29)
  - Ran `/code-reviewer`: no blockers; suggestions are under Known limitations.
    (As3l, 2026-10-29)
  - Published a private before/after page of drawn mockups for review:
    https://claude.ai/artifact/53WNEtt1e3Nok3EFkAZ669 (As3l, 2026-10-29)
  - Reran lint, type-check and test (81 files, 562 tests: passed), committed `68245bb4`,
    pushed, and opened PR #200 into `staging`
    (https://github.com/FORHU/fox-passport-republic-app/pull/200), with `Closes #199`.
    CI `Lint, Build & Test` passed. (As3l, 2026-10-30)
  - PR #200 hit merge conflicts with `staging` (the new shared `BackButton`); they were
    resolved on GitHub with "accept both", which left `src/app/scanner/page.tsx` with an
    un-imported `Link` and two back buttons (CI lint failed). Fixed with one role-aware
    `BackButton href={back}`, committed `3172bcfc` and pushed; lint and type-check pass and
    CI `Lint, Build & Test` passes again. (As3l, 2026-10-30)
- **Next steps:**
  0. Check `/scanner` as a plain user ("Passport" to `/user`) and a creator ("Dashboard").
  1. Browser check on `pnpm dev`, for each role (see the plan's Verification).
  2. Draft the separate issues (old headers, group A, group C, bugs) and create each only
     on the user's confirmation.
  3. Ask the repo owner to review PR #200. Merging is manual on GitHub.
- **Working branches:** library: `docs/foxpassport-workspace` (pull request:
  https://github.com/FORHU/forhu_development_library/pull/52);
  `fox-passport-republic-app`: `fix/role-based-navigation` (from `origin/staging`
  `e6f940b3`), pull request #200 into `staging`
- **Issues:** `fox-passport-republic-app#199`
  (https://github.com/FORHU/fox-passport-republic-app/issues/199), board status `In progress`
- **Blockers and open questions:** the "Venue listings open with a Foxer role" message
  contradicts the public venue map; that's for the user to decide.
- **Last verified:** 2026-12-10

## Objective

Each user sees the menus, pages, buttons and dashboard that fit their role and
permissions. Multi-role users switch dashboards without signing out. Shared pages are
reachable from every dashboard. Role-specific pages refuse users without the role, even
when opened by URL.

## Affected repositories

- `fox-passport-republic-app`: navigation, the user menu, dashboard headers, page guards,
  role-gated controls

## Requirements

- **In scope:**
  - One access rule for the creator dashboard, shared by the menu, sign-in landing and
    `requireHost`.
  - The user menu shows only dashboards the user can open, merges the duplicate
    Creator/Investor entries, and adds a "Go to" section in the dashboard and admin headers.
  - Admin header gets the user menu.
  - Page guards for stripe-onboard and stripe-dashboard, partnerships, affiliations,
    marketplace-requests, venue edit, messages and progress.
  - Consistent sign-in redirects.
  - Audit group B: role and permission visibility in the admin console, the creator dashboard
    (desktop and mobile) and the shared shell.
- **Out of scope** (each becomes its own issue, created only on confirmation):
  - The old hand-built headers on booking, checkout and notifications.
  - Group A: protected actions where a signed-out click signs the visitor "out" through the
    401 handler (`src/shared/lib/axios.ts:39`). Affects block, the favorite hearts,
    post options, poll vote, comment like and reply, and saved posts.
  - Group C: owner and self actions, such as booking or messaging your own listing, the entry
    QR shown to the host, the review form for non-guests, and cancelling a booking already
    in progress.
  - Bugs found during the audit:
    - Performer builder categories and editing.
    - Wishlist event removal.
    - The mobile venue studio mockup.
    - Reviews on mobile.
    - Republic embed links and the compose pickers.
    - Share and Save on venue and event pages.
    - Earnings, Connect Bank.
  - API gaps (`fox-passport-republic-api` on `main`):
    - Affiliation approve and reject need sign-in only.
    - `PATCH /event-transactions/:id/review` needs sign-in only.
    - `POST /stripe-connect/account-session` not found.

## Acceptance criteria

The checklist in issue #199. In brief:
- **Menu and access rules:** menu, landing and guards agree. An admin secretary and an admin
  see only what they can open. A Foxer who invests sees one creator entry. Admin has the user
  menu.
- **Role pages:** they refuse users without the role when opened by URL.
- **Sign-in:** every sign-in method honours the remembered return path.
- **Visibility:**
  - Admin tables and Refunds follow their permissions.
  - Creator tabs and Create New follow permissions.
  - Every dashboard tab is reachable on mobile.
  - "Apply" is not offered for roles the user holds.
  - Notifications are reachable on mobile.
  - The Partner badge is shown to investors only.

## Testing requirements

The app's `AGENTS.md`: `pnpm validate`, `lint`, `type-check`, `test`, `build`. A CI pass
(`gh pr checks`) is needed before the pull request is called ready.

## Implementation notes

The plan's six sections:
1. `canAccessCreatorDashboard` in `src/shared/lib/dashboard-path.ts`, used by
   `requireHost`.
2. `RoleDef.canOpen`, the merged creator entry, and `showAppNav` in the user menu.
3. The admin header gets the user menu and its tab titles.
4. Page guards.
5. Redirects: the admin email-login return path, "My Bookings" on item success, and the
   scanner back link.
6. Group B visibility, including the `useCreatorNavLinks()` hook shared by the desktop tabs
   and both mobile bars.

Background facts the code depends on:
- **Check-in** is decided per event by the API (`AppointmentAccess.canOnEvent`). It is allowed
  for the event owner, organizers, check-in helpers (who can be plain users) and the venue's
  Mayor or staff on the day. The global `booking:check-in` permission doesn't grant it on its
  own.
- **Admin secretary** holds only `admin:access`, `queue:read`, `queue:decide` and
  `content:moderate`.

## QA outcomes

- `pnpm validate`: passed (As3l, 2026-10-29).
- `pnpm lint`: passed. The first run failed on a missing display name in a new test stub;
  fixed (As3l, 2026-10-29).
- `pnpm type-check`: passed (As3l, 2026-10-29).
- `pnpm test`: passed, 81 files and 562 tests. New: `dashboardAccess`, `roleGuards`,
  `roleVisibility`, `adminVisibility`, `adminQueueDecide`, plus two `VenueEditSwitch`
  cases (As3l, 2026-10-29).
- `pnpm build`: passed, on the final code after the Prettier pass. Validate, lint,
  type-check and tests were also rerun on the final code and passed (As3l, 2026-10-29).
- Browser check: pending.

## Known limitations

- **Decline on pending requests:** hidden only from users with no listing role. The API's
  client inbox doesn't return each event's owner, so an owner who also organises someone
  else's event still sees Decline there. The API refuses it with a 403. A precise fix needs
  the API to return the owner per event.
- **Admin row in the user menu:** uses `canAccessAdmin`, based on permissions. A stale
  stored user without `permissions` doesn't see it until the menu's session sync on mount.
- **Venue edit page for admins:** without `venue:manage`, admins now get the Venue Studio's
  access-denied page. Before, they got the studio, but the API refused every save.
- **Still unformatted (Prettier):** six touched files were already unformatted on staging
  and were left as they are, under the minimal-change rule: `scanner/page.tsx`,
  `useAuth.ts`, `ItemSuccessClient.tsx`, `DashboardHeader.tsx`,
  `MobileCreatorBottomNav.tsx`, `UserMenuNavLinks.tsx`.
- **Not covered by tests:** the scanner back link, the held and pending states on `/earn`,
  the email-login return path for admins, the "Become a Partner" buttons, the filter tabs
  in `MobileMyListingsView`, and the "More" sheet in `MobileCreatorBottomNav`.

## Permanent documentation updated

None yet.
