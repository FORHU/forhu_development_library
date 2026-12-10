---
title: Remove Contact Owner button
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Remove Contact Owner button

## Status and resume point

- **State:** done (merged into `staging`: `app#388` (2026-11-23); archived by rmValdez, 2026-12-10)
- **Done so far:** Branch created from `origin/staging` (`b46c6fd3`). Issue #364 moved to `In progress`. Deliverables package written. Button and its wrapper removed from `HostBio`; trailing margin cleared. Type-check, lint, validate and detail tests passed. Committed `d6436e68`. PR [app#388](https://github.com/FORHU/fox-passport-republic-app/pull/388) opened to `staging`, linked to #364 via `addCloseIssueReferences`. Status: Open (awaiting review). CI `Lint, Build & Test`: passed (3m53s).
- **Next steps:** visual check on a venue detail page → mark done → library integration
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/remove-contact-owner-button` (pushed; PR #388)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-app#364` (https://github.com/FORHU/fox-passport-republic-app/issues/364), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Remove the Contact Owner button from the venue detail host section. It is not wired to anything, and Message Owner already lets guests contact the venue owner.

## Affected repositories

- `fox-passport-republic-app`: `HostBio` in `src/features/venue/components/detail/VenueExtras.tsx`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-21-remove-contact-owner-button/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-21-remove-contact-owner-button/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-21-remove-contact-owner-button/diagrams.md)

## Requirements

- **In scope:** remove the Contact Owner button; close the spacing it leaves.
- **Out of scope:** Message Owner (`BookingWidget.tsx`), messaging behaviour, the "Contact owner for specific rules" copy in `HouseRules`.

## Acceptance criteria

- Contact Owner is gone from the venue detail page.
- Message Owner is still there and still works.
- No leftover gap under "Listed by …".

## Testing requirements

- `pnpm type-check`, `eslint` on the changed file, `pnpm validate`, `vitest` on `src/features/venue/components/detail`.
- `pnpm build` and the full `pnpm test` skipped (markup-only change in one component).
- Visual check on a venue detail page.

## Dependencies and open questions

None.

## QA outcomes

2026-11-21, local:

- `pnpm type-check`: **passed**.
- `eslint VenueExtras.tsx`: **passed**.
- `pnpm validate`: **passed**.
- `vitest run src/features/venue/components/detail`: **passed** (4 tests). No test covers `HostBio`.
- `pnpm test` (full) and `pnpm build`: **skipped** (markup-only change in one component; no routing, caching or config change).
- Visual check: **pending**.

## Permanent documentation updated

None.
