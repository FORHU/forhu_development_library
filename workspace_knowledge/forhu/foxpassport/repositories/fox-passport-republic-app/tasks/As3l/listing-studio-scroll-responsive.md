---
title: Listing Studio scroll lock and small-screen layout
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Listing Studio scroll lock and small-screen layout

## Status and resume point

- **State:** done (merged into `staging`: `app#436` (2026-11-26), `library#178` (2026-11-25), `app#434` (2026-11-26); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Found the cause: the Initial Status `sr-only` radio escapes the sidebar scroller, so clicking a status scrolls the `overflow-hidden` row and the user can't scroll it back (As3l, 2026-11-25).
  - The plan was approved, with columns stacking below `lg` for small screens. Created the branch, linked #406 and moved it to In progress (As3l, 2026-11-25).
  - Made the changes: `relative` on the status label; columns stack below `lg` in the 4 studio pages and 3 panels; compact header on phones. Added `ListingSidebar.test.tsx`, which fails without the fix (As3l, 2026-11-25).
  - `/code-reviewer` passed with no blockers. Committed `39a93dd7`, pushed, and opened PR [#436](https://github.com/FORHU/fox-passport-republic-app/pull/436) to `staging`, linked to #406 with GraphQL. CI (`Lint, Build & Test`) passed in 4m39s. Status: open, awaiting review, not merged (As3l, 2026-11-25).
- **Next steps:**
  1. In-app browser check, signed in as a creator: the steps to reproduce in deliverables.md, at desktop, tablet and phone widths. Also check the header fits at 390px.
  2. Review and merge, which is the owner's call. Rebase if #434 merges first.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: [#178](https://github.com/FORHU/forhu_development_library/pull/178), merged into `staging` 2026-11-25). `fox-passport-republic-app`: `fix/406-listing-studio-scroll-responsive`, from `origin/staging` (`59181ece`), pushed, PR #436 open, working tree clean.
- **PR mode:** `auto` (visibility: `ready`), from the project README.
- **Issues:** `fox-passport-republic-app#406` (https://github.com/FORHU/fox-passport-republic-app/issues/406), board status `Dev - Done` (set on the board; checked 2026-11-25).
- **Blockers and open questions:** Open PR #434 (#405) edits `create-service/page.tsx`, `ServiceEditClient.tsx` and `ListingStatusPanel.tsx`. Different lines, but whichever merges second may need a rebase.
- **Last verified:** 2026-12-10

## Objective

Fix #406. In the Listing/Service Studio, the user can't scroll back to the top and an empty band shows at the bottom. Also make the studio usable on tablet and phone widths.

## Affected repositories

- `fox-passport-republic-app`: the shared listing-builder components and the four studio pages that use them.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-25-listing-studio-scroll-responsive/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-25-listing-studio-scroll-responsive/deliverables.md) (includes steps to reproduce)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-25-listing-studio-scroll-responsive/diagrams.md)

## Requirements

- **In scope:**
  - the studios built on `ListingSidebar`: create service/gig, create listing, the asset edit page, the service edit page
- **Out of scope:**
  - the event and venue studios (different components, no `sr-only` leak)
  - the mobile app

## Acceptance criteria

See [deliverables.md](../../../../deliverables/As3l/2026-11-25-listing-studio-scroll-responsive/deliverables.md#acceptance-criteria-406).

## Testing requirements

- `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`
- a regression test for the status label
- a browser check at desktop, tablet and phone widths

## QA outcomes

2026-11-25, app on `fix/406-listing-studio-scroll-responsive`:
- `pnpm validate`: passed.
- `pnpm type-check`: passed.
- `pnpm lint` (touched files): passed, 0 errors. The 6 `label-has-associated-control` warnings in `ListingSidebar`/`ListingPreviewCard` are pre-existing.
- `pnpm test`: 1278 of 1279 passed. The new `ListingSidebar` test passes, and fails with `relative` removed. **Pre-existing failure:** `permissions.test.ts` "the vocabulary matches the API's" reads the sibling API clone, which is on another branch. No permission files touched.
- `pnpm build`: skipped. Class-only change, no routing or config.
- Layout harness (scratchpad HTML with the studio's before/after CSS, run with Playwright in system Edge). Row offset after clicking Paused/Unavailable:
  - Before, 1280×800: 154px, stuck (wheel can't undo it), with a 154px band at the bottom.
  - Before, 390×844: 110px, the same failure.
  - After, 1280×800 and 1714×951: 0.
  - After, 768×1024 and 390×844: one page scroll that wheels back to 0, no band, no horizontal scroll.
- CI on PR #436 (`Lint, Build & Test`): passed in 4m39s.
- In-app browser check: **pending**. It needs a signed-in creator, and there's no local dev server or test login.
