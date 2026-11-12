---
title: RR-3: Provider specialties from the category catalog
status: done
updated: 2026-11-12
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# RR-3: Provider specialties from the category catalog

## Status and resume point

- **State:** done. I1, I2 and I3 merged into `staging` as [api#315](https://github.com/FORHU/fox-passport-republic-api/pull/315) on 2026-11-11 (merged by rmValdez, CI green). Issue #300 closed (merged to staging) and moved to Dev - Done. Open for rmValdez: whether Provider groups should be a new `provider` catalog root (I used listing subcategories that are not venue categories). Behaviour change: a Provider application with no valid specialty is refused, so the apply forms need the specialties field (mobile E2, web RR-4).
- **Follow-up (2026-11-11):** [api#324](https://github.com/FORHU/fox-passport-republic-api/pull/324) (closed 2026-11-12 as superseded by [api#326](https://github.com/FORHU/fox-passport-republic-api/pull/326), the same endpoint by rmValdez; branch kept) added `GET /categories/provider-specialties` (`{slug, name}`), so apps read the valid list instead of hardcoding it. Checks: `tsc`, `validate`, `validate:rbac`, `lint` clean; new spec plus `category.http.spec` pass (11); full `pnpm test` not run (needs a test database). Nothing left to merge: after merging staging the branch had no code difference.
- **Done so far:**
  - Started the task: read issue [api#300](https://github.com/FORHU/fox-passport-republic-api/issues/300) and the spec (sections 7 and 8), checked the library-update gate (all acknowledged), moved the issue from To-Do to In progress on board #29. (eyyannnn, 2026-11-11)
  - Read the existing pieces: `FoxerSpecialization` (userId, roleType, category, source `declared` or `earned`, unique per user, role and category) already stores specialties; `ProviderFoxerApplication.specializations String[]` holds the declared ones and `role-request.service.ts` copies them into `FoxerSpecialization` on approval; `Category` has two roots (`event`, `listing`) and subcategories whose `slug` matches the enum values listings carry. (eyyannnn, 2026-11-11)
  - **I1 done locally (2026-11-11):** `CategoryRepo.getProviderSpecialties()` (listing subcategories that are not venue categories); `ProviderSpecialtySvc.check()` in `modules/users/provider-specialty.service.ts` (at least one, each slug once, names every unknown slug); `role-request.controller.ts` runs it for `providerFoxer` before any document is stored, and the 3-specialization cap now applies to Venue and Event Foxers only. New `tests/provider-specialty.spec.ts` (12 tests). Checked: `tsc` clean, `pnpm validate` passes, the new spec and the category, organizer-role, retired-supply-roles and role-approval-once specs pass (60 tests). Not yet run: `lint` on the whole project, `validate:rbac`, `build`, full `pnpm test`. (eyyannnn, 2026-11-11)
  - **I2 done locally (2026-11-11):** `PUT /profile` accepts `specialties: string[]` (Providers only; others get "Only Providers have specialties"); `ProfileSvc.setProviderSpecialties` checks the catalog, keeps at least one, refuses to remove a specialty with an open service or asset booking still ahead, and replaces the set in one transaction (`ProfileRepo.replaceProviderSpecialties`); a refusal names the `specialties` field; `GET /profile` returns `specialties: [{ slug, name }]` for Providers. New `tests/provider-specialty-edit.spec.ts` (14 tests); with the I1 spec 26 pass; the profile update and commission specs still pass. `tsc` clean and `pnpm validate` passes. Earned specialties can be removed like declared ones (the spec is silent); an asset or service booking counts as "ahead" while it is not completed or cancelled and has not ended. (eyyannnn, 2026-11-11)
  - **Behaviour change to flag:** a Provider application with no valid specialty is now refused (400), so the current apply forms fail until RR-4 (web) and RR-5 (mobile) add the specialties field.
- **Next steps:**
  1. Commit I2 (waiting on the developer's go-ahead).
  2. **I2 leftover:** `specialties: [{ slug, name }]` on the public Foxer listing and profile reads (done together with I3).
  3. **I3** (due Mon 16): `specialty=<slug>` filter in search; each specialty searchable on its own (also the leaderboard filter, rmValdez's A3).
  4. Five repo checks, `/code-reviewer`, then PR to `staging` saying `Closes #300`.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; API: `feat/rr-3-provider-specialties` (from `origin/staging` `8ac2413`, clean, not pushed).
- **PR mode:** inherits from the project README (`auto`).
- **Issues:** `fox-passport-republic-api#300` (https://github.com/FORHU/fox-passport-republic-api/issues/300), board status `In progress`.
- **Blockers and open questions:**
  - **Provider groups:** the catalog has only the roots `event` and `listing`, so no "Provider group" exists in the data. My default: a valid specialty is a catalog subcategory under `listing` that is not a venue category, so an admin adding a subcategory needs no deploy. Confirm with rmValdez (spec author); the alternative is a new `provider` root group.
  - Related work in flight: RR-1 PR #308 (mine) touches `users.repository.ts`; expect a small merge when both land.
- **Last verified:** 2026-11-11 (branch created; nothing run).

## Objective

Every Provider says what they specialise in, has at least one, may have many, and is still booked for one thing at a time (already enforced by `availability.service.ts`).

## Affected repositories

- `fox-passport-republic-api`: application validation, specialty edit rules, search filter.

## Requirements

- **In scope:** spec section 8 and the issue's scope: catalog-checked slugs, at least one, edit rules, `specialties: [{ slug, name }]` on Provider responses, `specialty=<slug>` on search.
- **Out of scope:** the leaderboard specialty filter (rmValdez, RR-2 A3, after I1), web and mobile screens (RR-4, RR-5), the Organizer specializations, a catalog admin UI.

## Acceptance criteria

- An unknown slug, or an empty list, is refused with a clear message.
- Removing a specialty with upcoming bookings, or the last one, is refused.
- A Provider with Photography and Videography appears in both searches.
- Booking one of their services still blocks the others for that day.
- `pnpm validate`, `validate:rbac`, `lint`, `test` and `build` pass.

## Testing requirements

The five repo checks, reported as passed, failed, pre-existing or blocked. New specs for the validation helper, the edit rules and the search filter. `pnpm test` needs a real test database (without one about 30 database specs fail).

## Dependencies and open questions

See Blockers. Mobile E1 and E2 and web J3 build against the response fields above.

## Implementation notes

Pending: not yet implemented. Files to touch: `modules/role-request/*` (application validation), `modules/users/specialization.service.ts` and `users.*` (profile settings), `modules/search/search.repository.ts` (filter), `modules/category/*` (the valid-slug helper).

## QA outcomes

None yet.

## Known limitations

None yet.

## Permanent documentation updated

None yet.
