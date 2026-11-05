---
title: Multi-module small defects (BUG-27)
status: done
updated: 2026-11-05
created_by: As3l
updated_by: []
owner: As3l
---

# Multi-module small defects (BUG-27)

## Status and resume point

- **State:** done
- **Done so far:**
  - Checked every item against staging. The Providers merge (app PR #216) combined the gear and service *roles* only; the two studios and the `Asset`/`Service` models are still separate, so the issue still applies. (As3l, 2026-11-05)
  - Fixed all six items with tests, and ran `/code-reviewer`; its two suggestions are applied. (As3l, 2026-11-05)
  - Applied the 6 pending staging migrations to the local test DB `foxpassportrepublic_test` (with approval) so the full API suite could run. (As3l, 2026-11-05)
- **Next steps:**
  1. The lead reviews and merges app PR #229 and api PR #248 (manual; never auto-merged).
  2. `/create-issue` for:
     - admin-created users who can't sign in
     - older `salt:hash` hashes failing the bcrypt-only verify
     - the mobile reset rule
- **Working branches:**
  - library: `docs/foxpassport-workspace`, PR https://github.com/FORHU/forhu_development_library/pull/109, merged into `staging`
  - `fox-passport-republic-app`: `fix/multi-module-small-defects`, PR https://github.com/FORHU/fox-passport-republic-app/pull/229, Open (Awaiting review), CI pass (Lint, Build & Test)
  - `fox-passport-republic-api`: `fix/multi-module-small-defects`, PR https://github.com/FORHU/fox-passport-republic-api/pull/248, Open (Awaiting review), CI pass (Lint, Build & Test; Vercel)
  - Working trees clean.
- **Issues:** `fox-passport-republic-api#172` (https://github.com/FORHU/fox-passport-republic-api/issues/172) and `fox-passport-republic-app#141` (https://github.com/FORHU/fox-passport-republic-app/issues/141), both board status `Dev - Done`. Both close when their PRs merge into `staging`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-05

## Objective

Fix the six smaller defects reported in BUG-27: Gear Studio wording, empty owner bio, saved equipment hub location, missing confirmation before revoke and remove, Sign In after logout, and an inconsistent password policy.

## Affected repositories

- `fox-passport-republic-app`: labels, empty state, location picker, confirmation dialogs, auth modal, frontend password rules.
- `fox-passport-republic-api`: owner `bio` in the venue response, and backend password policy for sign-up, reset, change-password and admin user routes.

## Requirements

- **In scope:**
  - Gear wording in Gear Studio (the internal `"inventory"` type value stays).
  - Owner bio from the API, plus an empty state.
  - The picker always saves the pin's coordinates: on drag, Center on Me and auto-detect, with no stale state.
  - `useConfirm` dialogs before revoke affiliation and remove/withdraw helper.
  - Sign In works after logout.
  - Password policy of **12–128 characters, with uppercase, lowercase, digit and special**, enforced in frontend and API (decided by As3l, 2026-11-05).
- **Out of scope** (separate issue to be filed):
  - admin-created users can't sign in (no credential `Account` row)
  - older `salt:hash` password hashes fail Better Auth's bcrypt-only verify
  - mobile password rules

## Acceptance criteria

- Gear Studio title, labels and type say "Gear".
- A venue with a blank host bio shows "This host hasn't added a bio yet.", not `""`.
- A saved hub's lat/lng matches the pin after dragging the pin, using Center on Me or searching an address.
- Revoke and Remove each ask for confirmation, and Cancel does nothing.
- Signing in after logout works.
- Signup, reset and change-password (frontend, API and admin routes) all apply the same 12–128, four-character-type policy.

## Testing requirements

- App: `npm run lint`, `npm run type-check`, `npm test`, `npm run validate`.
- API: `pnpm lint`, `pnpm build`, `pnpm test`, `pnpm validate`, `pnpm validate:rbac`.
- New unit tests for the picker, the confirmations and the password policy. Manual checks for each acceptance criterion.

## Dependencies and open questions

- Item 5 root cause is unconfirmed. Suspects: a duplicate `<AuthModal />` (`app/layout.tsx` + `app/page.tsx`), `openLogin` doing nothing when `isOpen` is already true, a late 401 redirect, and `signOut` with no timeout.

## Implementation notes

The plan is at `C:\Users\Admin\.claude\plans\double-check-this-issue-spicy-ripple.md` on the author's machine. Key files:
- App: `features/asset/components/listing-builder/*`, `shared/lib/server/data.ts`, `features/venue/components/VenueDetailClient.tsx`, `features/investment/components/InvestmentLocationPicker.tsx`, `VenueAffiliatesSection.tsx`, `TeamPanel.tsx`, `shared/lib/schema.ts`.
- API: `src/modules/venue/venue.repository.ts`, `src/infrastructure/auth/better-auth.ts`, `profile.controller.ts`, `users.controller.ts`.

## QA outcomes

All run 2026-11-05 on `fix/multi-module-small-defects`.

**App (`fox-passport-republic-app`)**
- `validate`: Passed.
- `type-check`: Passed.
- `lint`: Passed.
- `test`: Passed, 657 tests in 91 files.
- `build`: Passed.
- Regression check: the 3 new picker tests fail against the old picker and pass against the new one.

**API (`fox-passport-republic-api`)**
- `validate`: Passed.
- `validate:rbac`: Passed, with no banned guards. The "unguarded" list it prints already exists on staging.
- `lint`: Pre-existing failure. It reports 2298 prettier errors that are already on staging; every file this task changed or added lints clean.
- `build`: Passed.
- `test`: Passed, 1637 tests in 119 files. The test DB first had to be migrated (see above).

**Manual (Playwright on Edge, against the running dev servers on 6001/6002)**
- Sign in, log out, then sign in again: passes for a mayor and a citizen; from the modal opened by logout and from the header Sign In; on `/`, on `/?location=Manila` and at phone size.
- The search page showed 2 stacked auth dialogs before the fix and 1 after.
- The live venue endpoint now returns `mayor.bio`.

## Known limitations

- **Sign In after logout could not be reproduced** on current staging, in any of the variants above. The only real defect found, the duplicate `<AuthModal />` on the search page, is fixed. The original report likely predates fixes already on staging.
- **Owner bio is cached:** a changed owner bio reaches venue pages only after the venue cache TTL (`venueCache`, `VENUE_TTL`).
- **Mobile reset is now looser than the API:** the mobile reset form still accepts 8+ characters with no special character (`lib/core/utils/validators.dart`). The API now refuses some of those with a clear 400 message. Mobile sign-up (16+) already passes the policy.
- **Out of scope:** admin-created users can't sign in (no credential `Account` row), and older `salt:hash` hashes fail Better Auth's bcrypt-only verify. Both go in a separate issue.

## Permanent documentation updated

None yet.
