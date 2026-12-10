---
title: Foxer ♥ favourite on /search (app#313)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Foxer ♥ favourite on /search (app#313)

## Status and resume point

- **State:** done (merged into `staging`: `api#383` (2026-11-17), `app#340` (2026-11-17), `app#339` (2026-11-17); archived by rmValdez, 2026-12-10)
- **Done so far:** Investigated. The ♥ on Foxer cards (`EventFoxersSection.tsx`) only stopped the click. Favourites accepted only `venue | event`, but the `Favorite` table is generic (`entityId` + `entityType`), so no schema change is needed. Created `fix/foxer-favourite` in app and API with `gh issue develop`, so both branches are linked under #313's Development panel. Moved #313 to In progress. (As3l, 2026-11-17)
- **Done so far (cont.):** Implemented, uncommitted:
  - **API:** `type: "foxer"` is accepted on add, remove and check, and any other type answers 400. Adding is now idempotent; before, it reused toggle, so a second add removed the favourite. Adding an unknown Foxer id answers 400. The list joins each Foxer's public fields (`id, name, imgId, city, state, roleType`).
  - **Web:** `useFavorites` takes a type (default `venue`). Signed out, ♥ remembers the save, opens sign-in back to the same page, and finishes the save once signed in. The Foxer card ♥ toggles with `aria-pressed`, a "Save / Remove {name}" label and a filled heart, and is hidden on your own card. Wishlists list Foxer cards (link to `/foxer/:id`, avatar, role · city), and removing a card passes its type. That also fixes event removal, which used to call the venue remove.
  - Tests added on both sides. (As3l, 2026-11-17)
- **Done so far (cont.):** The user reviewed the code and asked for stacked PRs.
  - Committed api `011e36b` and app `fa8cf58b`, and pushed both.
  - Opened api#383 (https://github.com/FORHU/fox-passport-republic-api/pull/383), base `fix/tin-country-format`.
  - Opened app#340 (https://github.com/FORHU/fox-passport-republic-app/pull/340), base `fix/profile-account-settings-button`.
  - Linked both under #313's Development panel with GraphQL `addCloseIssueReferences`. Verified: `closedByPullRequestsReferences` = app#340, api#383.
  - `gh pr checks`: app#340 has no checks yet (CI runs only on PRs into `main`/`staging`). api#383 shows Vercel preview pending. (As3l, 2026-11-17)
- **Done so far (cont.):** At the user's request (option "API: rebase onto staging; app: wait"), made api#383 independent of #378:
  - Rebased `fix/foxer-favourite` onto `origin/staging` without the TIN commit. The old head was `011e36b`; the new one is `235614c`.
  - Force-pushed with lease, retargeted #383 to `staging`, and updated its body.
  - Re-ran checks on the new base: validate, validate:rbac, build and the changed-file lint pass. `pnpm test` is 178/179 files: `reward-settings.integration.test.ts` is **blocked locally** because the local DB lacks staging's `20261116110000_add_reward_settings` migration. Unrelated to this task.
  - Retargeting alone didn't start Actions CI, since a base change isn't a `pull_request` trigger; it needs a new push or a close/reopen. (As3l, 2026-11-17)
- **Next steps:**
  1. Start Actions CI on api#383 with a new push or a close/reopen (waiting on the user's OK), then run `gh pr checks 383`.
  2. Signed-in and signed-out browser check on `/search` and `/wishlists`.
  3. Merge order: api#383 deployed before app#340. app#340 stays stacked; after #339 merges, retarget it to `staging` and run `gh pr checks`.
  4. Mark done once both merge.
- **Working trees:** both clones are clean on `fix/foxer-favourite` (everything is committed and pushed). Library changes were committed at the 2026-11-17 checkpoint.
- **Working branches:** library: `docs/As3l-foxpassport-workspace`. `fox-passport-republic-app`: `fix/foxer-favourite` (PR app#340), **stacked on `fix/profile-account-settings-button`** (app#339). `fox-passport-republic-api`: `fix/foxer-favourite` (PR api#383), **targets `staging` directly** (rebased off #378 at the user's request).
- **PR mode:** `manual` for this task (the user reviews first).
- **Issues:** `fox-passport-republic-app#313` (https://github.com/FORHU/fox-passport-republic-app/issues/313), board status `In progress`.
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Make the ♥ on every Foxer card on `/search` save and remove the Foxer, show the saved state, prompt signed-out users to sign in, and list saved Foxers in `/wishlists`, where they can be removed.

## Affected repositories

- `fox-passport-republic-api`: `src/modules/favorite/` (new `favorite.constants.ts`, controller, service, repository), new `tests/favorite.http.spec.ts`, `tests/favorite.repository.spec.ts`.
- `fox-passport-republic-app`: `src/shared/api/favorites.ts`, `src/shared/hooks/useFavorites.ts`, new `src/shared/auth/pendingFavorite.ts`, `src/features/search/components/EventFoxersSection.tsx`, new `src/features/wishlist/helpers/favoriteCard.ts`, `src/app/wishlists/WishlistsClient.tsx`, `src/features/wishlist/components/MobileWishlistView.tsx`, tests in `src/__tests__/search/` and `src/app/wishlists/__tests__/`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-17-foxer-favourite/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-17-foxer-favourite/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-17-foxer-favourite/diagrams.md)

## Requirements

- **Decision:** no interim hide of the ♥. The button gets fixed directly. (user, 2026-11-17)
- **In scope:** the Foxer type on the API, the ♥ on Foxer cards, sign-in then save, and Foxers in Wishlists.
- **Out of scope:**
  - `DELETE /favorites/:id` has no ownership check (pre-existing).
  - `/favorites/check` returns `{ isFavorite }` while the web reads `{ isFavorited }` (pre-existing, `EventPackagesSection`).
  - The mobile wishlist heart is a `span` inside a `button` (pre-existing).
  - The Flutter mobile app.

## Acceptance criteria

- [x] API: favourites accept `type: "foxer"` (`targetId` = the Foxer's user id) on add, remove, check and list.
- [x] The ♥ toggles the favourite through `useFavorites`, shows a filled heart when saved, and sets `aria-pressed` with a "Save / Remove {name}" label.
- [x] Signed-out users are asked to sign in (`signInThen`, as on PostCard and ComposePostBox), and then the save completes. Covered by a hook test; the browser check is pending.
- [x] Saved Foxers appear in `/wishlists` and can be removed there.
- [x] ~~Hide the ♥ until this ships~~: not needed, per the user's decision.

## Testing requirements

- API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
- Web: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.
- Browser check.

## Implementation notes

- On Windows, run Vitest from a cwd with an uppercase `C:\`.
- **Merge order:** API first. A web build talking to an API without this change gets 400 on a Foxer save; the heart rolls back and shows "Could not update favorites".

## QA outcomes

- API `pnpm validate`: passed (2026-11-17)
- API `pnpm validate:rbac`: passed (2026-11-17)
- API `pnpm lint`: **pre-existing failure**. 1,170 CRLF `prettier/prettier` errors in `booking.controller.ts`, `cancellation-policy.controller.ts` and `venue.controller.ts`, which this branch doesn't touch. The changed favourite files lint clean. (2026-11-17)
- API `pnpm test`: passed, 177 files / 2,307 tests. After the review fix (refuse saving yourself), the favourite specs were re-run: 19/19 pass, plus `tsc` and `pnpm validate`. (2026-11-17)
- API `pnpm build`: passed (2026-11-17)
- Web `pnpm validate`, `pnpm lint`, `pnpm type-check`: passed (2026-11-17)
- Web `pnpm test`: passed, 138 files / 955 tests (2026-11-17)
- Web `pnpm build`: the first run stopped with the Next.js `SecurityFatalError` upgrade notice; the retry passed (2026-11-17)
- `/code-reviewer`: no blockers. Fixed in review: the API refuses a Foxer saving themself (a pending save replayed after signing in as that Foxer), and one comment line was reflowed. (2026-11-17)
- Browser check: pending
- CI: N/A until the PRs exist

## Permanent documentation updated

None yet.
