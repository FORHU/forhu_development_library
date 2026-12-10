---
title: Preview during service creation
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Preview during service creation

## Status and resume point

- **State:** done (merged into `staging`: `app#434` (2026-11-26), `library#178` (2026-11-25); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Found the cause: the create page passes no `previewHref` to `ListingStatusPanel` (As3l, 2026-11-25).
  - The plan was approved. Created the branch, linked #405 and moved it to In progress (As3l, 2026-11-25).
  - Built `ServiceListingSummaryCard` (now used by the public booking page), `ServicePreviewModal` and `ListingStatusPanel.onPreview`, and wired the create and edit pages. The create page now saves city, country and coordinates to the store. Added tests (As3l, 2026-11-25).
  - `/code-reviewer` passed with no blockers. Committed `7191dd42`, pushed, and opened PR [#434](https://github.com/FORHU/fox-passport-republic-app/pull/434) to `staging`, linked to #405 with GraphQL. Before/after page: https://claude.ai/artifact/W8iV3ZMe1qco7zCaopid7k (As3l, 2026-11-25).
- **Next steps:**
  1. Browser check (see QA outcomes).
  2. Review and merge, which is the owner's call.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: [#178](https://github.com/FORHU/forhu_development_library/pull/178), merged into `staging` 2026-11-25). `fox-passport-republic-app`: `feat/service-create-preview`, from `origin/staging`, pushed, working tree clean.
- **PR mode:** `auto` (visibility: `ready`), from the project README.
- **Issues:** `fox-passport-republic-app#405` (https://github.com/FORHU/fox-passport-republic-app/issues/405), board status `Dev - Done` (set on the board; checked 2026-11-25).
- **Blockers and open questions:** `pnpm build` stops at Next.js's post-build security-advisory gate for the installed Next 16.4.6. The build compiles and generates pages; the upgrade is out of scope and needs the owner's call.
- **Last verified:** 2026-12-10

## Objective

Make the Service Studio's Preview Page button work. It should show the listing as customers will see it, from the current unsaved form, and let the creator return to editing without losing anything.

## Affected repositories

- `fox-passport-republic-app`: the studio, the preview overlay, and the shared summary card on the public booking page.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-25-service-create-preview/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-25-service-create-preview/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-25-service-create-preview/diagrams.md)

## Requirements

- **In scope:**
  - the create page (service and gig)
  - the service edit page (agreed 2026-11-25)
  - the shared summary card
- **Out of scope:**
  - the asset and venue studios
  - the mobile app

## Acceptance criteria

See [deliverables.md](../../../../deliverables/As3l/2026-11-25-service-create-preview/deliverables.md#acceptance-criteria-405).

## Testing requirements

- `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`
- new component tests
- a browser check

## Dependencies and open questions

None.

## Implementation notes

- The preview is a portalled dialog (`z-300`) built from the Studio's state. Closing it only hides it.
- Features may not import other features (`pnpm validate`), so the modal takes `lowerNoun: string` rather than the asset feature's `ListingLabels`.
- The Service Studio used to drop the creator's country and city picks: the sidebar's handlers defaulted to no-ops, so publish sent `city: "N/A"`. The create page now wires `setCity`, `setCountry`, `setLat` and `setLng`, the same as `ListingBuilderClient`.
- The edit page passes no location, because `useHostServiceEdit` doesn't load or save it, so the preview leaves that section out.

## QA outcomes

2026-11-25, app on `feat/service-create-preview`:
- `pnpm validate`: passed.
- `pnpm type-check`: passed.
- `pnpm lint`: passed (0 errors; no warnings in the new code; the warnings in `ListingSidebar` and `ListingPreviewCard` are pre-existing).
- `pnpm test`: 1260 of 1261 passed. The new `ServicePreviewModal` (7) and `ListingStatusPanel` (3) tests pass. **Pre-existing failure:** `permissions.test.ts`, "the vocabulary matches the API's", reads the sibling API clone, which is on `fix/382-verified-tag-identity-only` (31 vs 30 permissions). This branch touches no permission files.
- `pnpm build`: **blocked**. It compiles and generates all 51 pages, then Next.js's security-advisory gate fails on the installed Next version. No dependency changes on this branch.
- CI on PR #434 (`Lint, Build & Test`): passed in 3m32s.
- Browser check: pending.

## Known limitations

- The public page's rate label shows "/ hr" for anything that isn't `per_session` or `per_event`, but services are saved as `hourly`, `daily` and so on. So a "Per Day" service shows "/ day" in the preview and "/ hr" on the public page. That's a pre-existing public-page bug and isn't changed here.
- Draft saves still send `city: "N/A"` (`useServicesBuilder` draft payload). Only publish uses the store's city.
- The service edit page can't change the location.

## Permanent documentation updated

None yet.
