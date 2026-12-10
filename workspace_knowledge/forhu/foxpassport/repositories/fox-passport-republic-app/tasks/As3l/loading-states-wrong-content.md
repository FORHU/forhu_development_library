---
title: Loading states, no wrong content while data loads, and a shared skeleton
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Loading states, no wrong content while data loads, and a shared skeleton

## Status and resume point

- **State:** done (merged into `staging`: `app#272` (2026-11-10); archived by rmValdez, 2026-12-10)
- **Done so far:** audited the loading state of all 95 routes in `src/app`, following each page into the components it renders (As3l, 2026-11-10). Created the issue and put it on board #29 as In progress / L; created the branch from `origin/staging` at `6f7399c3` (As3l, 2026-11-10)
  Phase 0: `Skeleton`, `SkeletonGroup`, `SkeletonRows` (`ui/skeleton.tsx`) and `Spinner` (`ui/spinner.tsx`), 5 tests. Phase 1: all 13 fixes under **Requirements**; 12 new tests (`src/__tests__/ui/loadingStates.test.tsx`, one in `CreateInvestmentWizard.test.tsx`). validate, type-check, lint (0 errors), 840 tests and build pass (As3l, 2026-11-10)
  Code review: no blockers. Fixed formatting that prettier would flag in 3 files, and redid the `PassportSidebarContent` perks edit as an early return so the file isn't re-indented. All five checks pass again (841 tests). Committed `e20cabfd`, pushed, and opened PR #272 to `staging` at the developer's request (As3l, 2026-11-10)
- **Next steps:**
  1. Browser check, signed in, on Slow 4G at desktop and phone width (not done yet): `/categories`, `/calendar` (phone), `/creator-dashboard/earnings` (desktop and phone), `/foxer/create-investment?edit=<id>`, `/onboarding` with a pending application, `/user/passport` (desktop and phone), `/user`, `/kyc`, `/booking/{asset,service,venue}/<id>`, `/earn/<role>`, `/republic/saved` with the API stopped; check reduced motion. Step-by-step guide: https://claude.ai/artifact/QXWZMQKisUC8iov94hUCDC (private to the developer)
  2. Open follow-up issues for Phase 2 (list and detail skeletons), Phase 3 (loader fixes), Phase 4 (route `loading.tsx`, stacked loaders), and the `MobileVenueStudio` mock-data bug
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/loading-states-wrong-content`, clean
- **Pull request:** https://github.com/FORHU/fox-passport-republic-app/pull/272, Merged into `staging`; CI `Lint, Build & Test`: pass (3m53s, on `e20cabfd`)
- **Issues:** `fox-passport-republic-app#271` (https://github.com/FORHU/fox-passport-republic-app/issues/271), board status `Dev - Done`, closed (merged to staging)
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Several client-loaded pages show wrong content while their data loads, for example "Nothing booked", totals of 0, "Your passport is empty", booked dates shown as free, or a form that loads empty and is then overwritten. There is also no shared Skeleton or Spinner: about 15 hand-built `animate-pulse` blocks and about 20 copy-pasted spinners. This task adds the shared primitives and fixes the wrong-content cases.

## Affected repositories

- `fox-passport-republic-app`: shared UI primitives; the loading branches of the pages below

## Requirements

- **In scope:**
  - `/categories` desktop: the client refetch replaces the server-rendered content with a spinner (`CategoriesClient.tsx`)
  - `/calendar`, mobile agenda: shows the empty state while loading (`CalendarView.tsx`)
  - Earnings, desktop (`FoxerEarningsClient.tsx`) and mobile (`MobileEarningsView.tsx`): totals and counts read 0; "Connect Bank" flashes
  - `/foxer/create-investment?edit=`: the empty form is overwritten when the fetch returns (`CreateInvestmentWizard.tsx`)
  - `/onboarding`: jumps from step 1 to step 3 (`OnboardingClient.tsx`)
  - `/user/passport`, desktop (`PassportClient.tsx`) and mobile hero (`MobilePassportView.tsx`)
  - `/user` Saved Vibes (`UserSavedVibes.tsx`); `/kyc` identity pill (`IdentitySection.tsx`)
  - Booking calendars: `AvailabilityCalendar`, `VenueAvailabilitySection`
  - `/earn/[role]` CTA (`RoleDocs.tsx`); `/republic/saved` error state
- **Out of scope:** list and detail skeletons that replace spinners or "Loading…" text, Stripe Connect loaders, scanner, header placeholders, route `loading.tsx` files and stacked loaders (follow-up issues); `MobileVenueStudio` shows mock data (separate bug); the Flutter mobile app.

## Acceptance criteria

See issue #271. None of the listed pages show an empty state, zero, or default value while their data loads; the shared primitives respect reduced motion and expose `role="status"`/`aria-busy`.

## Testing requirements

validate, lint, type-check, test, build. A vitest case per fix that renders the loading state and asserts no empty, zero or default text, and that a skeleton is shown.

## Dependencies and open questions

None.

## Implementation notes

The full audit and phases are in the developer's plan for this session. The main findings are summarized in issue #271 and in **Requirements** above.

## QA outcomes

2026-11-10, on the uncommitted branch: `validate` passed; `type-check` passed; lint of the changed files: 0 errors, 3 pre-existing label warnings in `CreateInvestmentWizard.tsx`; `vitest run`: 119 files, 840 tests passed; `next build --webpack` passed. Browser check: pending.

## Known limitations

- `/categories`: the client still refetches what the server rendered (the server's cards now stay on screen meanwhile). The view after the `if (type)` branch can never render, since `type` always falls back to `"all"`. Left for a follow-up.
- Desktop earnings: if the signed-in user has no id, the bookings query never runs and the summary skeletons stay up. The old bookings spinner behaved the same way.
- `MobilePassportHeader` passes no level to the booklet card (so it would show Lvl 1), but nothing imports it.

## Permanent documentation updated

None yet.
