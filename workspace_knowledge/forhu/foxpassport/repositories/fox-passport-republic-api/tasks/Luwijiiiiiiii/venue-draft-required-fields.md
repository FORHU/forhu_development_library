---
title: Venue draft with only a name, full check on publish (api#365)
status: done
updated: 2026-11-20
created_by: Luwijiiiiiiii
updated_by: [Luwijiiiiiiii]
owner: Luwijiiiiiiii
---

# Venue draft with only a name, full check on publish (api#365)

## Status and resume point

- **State:** done: PR #409 merged to `staging` 2026-11-19 12:01 UTC; #365 closed and moved to `To QA` (Luwijiiiiiiii, 2026-11-20)
- **Done so far:** picked api#365 from Luwijiiiiiiii's assigned issues (Stripe issues set aside at their request; co-assigned As3l); board To-Do → `In progress`; branch `fix/venue-draft-required-fields` from `origin/staging` `81cd434`; draft-only optional create fields, blank placeholders, `assertPublishableVenue` on create and draft → `pending`, live venues can't drop every image; new spec and address-spec fixture fix; five repo checks run (see QA outcomes); `/code-reviewer` passed, no blockers; committed `815f198`, pushed, opened [PR #409](https://github.com/FORHU/fox-passport-republic-api/pull/409) to `staging` (`Closes #365`); CI `Lint, Build & Test` passed (3m9s), Vercel passed; local full-suite result commented on the PR (Luwijiiiiiiii, 2026-11-19)
- **Next steps:**
  1. None. QA on `staging`.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (library [PR #167](https://github.com/FORHU/forhu_development_library/pull/167) merged into `staging` 2026-11-20 10:00 UTC); `fox-passport-republic-api`: `fix/venue-draft-required-fields` (PR #409, merged), working tree clean
- **PR mode:** `auto` (visibility: `ready`; project README)
- **Issues:** `fox-passport-republic-api#365` (https://github.com/FORHU/fox-passport-republic-api/issues/365), closed 2026-11-20, board status `To QA`
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-20

## Objective

Venue Studio's Save Draft sends only what is filled so far (no `imgIds`, no `category` until a type is picked), but `POST /venues/create` required every publish field for drafts, so every new venue draft was refused. Let a draft save with only a name; enforce the full set when it is published.

## Affected repositories

- `fox-passport-republic-api`: venue create/update validation and service.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-19-venue-draft-required-fields/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-19-venue-draft-required-fields/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-19-venue-draft-required-fields/diagrams.md)

## Requirements

- **In scope:** `VenueCtrl.createVenue` schema; `VenueSvc.createVenue` placeholders; `assertPublishableVenue` on create and draft → `pending`; refuse removing every image from a venue out of draft.
- **Out of scope (already the case, noted on the PR):** `GET /venues?mayorId=` returns that Mayor's drafts to any caller; admin approve doesn't check status; the Studio's "Other" type sends free text that `VenueCategory` refuses.

## Acceptance criteria

- [x] `POST /venues/create` with `status: "draft"` and only `name` returns 201 and creates a draft.
- [x] `description`, `capacity`, `address`, `city`, `country`, `imgIds` (and `category`) optional for drafts, required for any non-draft status.
- [x] Publishing a draft (`PATCH` to a non-draft status) enforces the full set, including at least one image.
- [x] Venue Studio's Save Draft works with only a venue name (API side; payload unchanged).

## Testing requirements

`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`; regression spec per criterion.

## Implementation notes

See the deliverables architecture. Blank placeholders follow the event (#353) and listing draft fixes. `updateVenue` reads `venue.images` only for a draft going out, so live-venue edits don't depend on it.

## QA outcomes

- `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm build`: passed. Prettier on changed files: clean.
- Venue specs (`venue.draft-required-fields` 24 new, `venue.address-strict`, `organizer-permissions`): 46 passed.
- `pnpm test`: 2706 passed, 58 skipped; 5 files failed, pre-existing/local environment (local test DB lacks migration `20261118100000_add_post_views_and_action_counts`, `feed_posts.sendsCount`); none touch venues.
- PR #409 CI: `Lint, Build & Test` passed (3m9s); Vercel passed.
- Manual check in Venue Studio: not run by the agent.

## Known limitations

- A name-only draft shows capacity 0 and no category in the Mayor's own lists until filled.

## Permanent documentation updated

- Project [`architecture.md`](../../../../architecture.md) deliverables index.
