---
title: Standardize the Take a Tour option
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Standardize the Take a Tour option

## Status and resume point

- **State:** done (merged into `staging`: `app#390` (2026-11-23), `app#387` (2026-11-23); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Branch created from `origin/staging` (`b46c6fd3`). Deliverables package written. Issue moved to `In progress`.
  - Implemented:
    - the top-bar `TourHeaderButton`;
    - tours on Foxers, Map, Republic and Bookings;
    - Passport's welcome-card link moved to the top bar;
    - two engine fixes: the phone card moves to the top for low elements, and tall sections scroll to their start.
  - Checks run. Playwright visual and behaviour check passed at 1440px and 390px. `/code-reviewer` passed after one copy fix.
  - Committed `83db076c`, pushed, and opened PR [app#390](https://github.com/FORHU/fox-passport-republic-app/pull/390) to `staging`. The PR is linked to #366 via GraphQL `addCloseIssueReferences`.
  - CI `Lint, Build & Test` on #390: **passed** (3m48s). This includes the production build that was blocked locally.
- **Next steps:** owner review of #390 → mark done → library integration
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `feat/standardize-take-the-tour` (pushed; PR #390)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-app#366` (https://github.com/FORHU/fox-passport-republic-app/issues/366), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Make the Take a Tour option the same on Foxers, Map, Republic, Bookings and Passport:
- each page has its own tour;
- the button is always in the same place and looks the same;
- the tour starts, moves between steps and closes the same way on every page, on desktop and mobile.

## Affected repositories

- `fox-passport-republic-app`: `ProductTour.tsx`, `LandingHeader.tsx`, and the five page client components

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-21-standardize-take-the-tour/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-21-standardize-take-the-tour/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-21-standardize-take-the-tour/diagrams.md)

## Requirements

- **In scope:**
  - one "Take the tour" icon button in the shared top bar, next to the bell;
  - a tour for each of the five pages;
  - removing the Passport welcome-card replay link.
- **Decisions (As3l, 2026-11-21):**
  - the button goes in the header, not in each page's own header;
  - tours are for signed-in users only, and signed-out visitors see no button.
- **Out of scope:**
  - the creator dashboard tour;
  - the mobile app.

## Acceptance criteria

- The button sits in the same place on all five pages, at desktop and phone widths.
- Each tour covers that page's main regions.
- No step points at nothing.
- Starting, Next, Back, Skip, Esc and the arrow keys behave the same on every page.
- Each tour plays once on its own on the first signed-in visit and can be replayed from the button.

## Testing requirements

- New cases in `src/__tests__/ui/productTour.test.tsx` for the header button.
- `pnpm type-check`, `lint`, `validate`, `test` and `build`. The build is included because the shared header changes.
- Visual check, signed in, at 1440px and 390px.

## Dependencies and open questions

None. PR app#387 touches the same map and search files, but different lines.

## Implementation notes

See [architecture.md](../../../../deliverables/As3l/2026-11-21-standardize-take-the-tour/architecture.md).

## QA outcomes

2026-11-21, local:

- `productTour.test.tsx` and `landingHeader.test.tsx`: **passed** (15 tests). New cases: the header button is hidden without a tour, starts the tour, and goes when the page goes; the phone card placement; the tall-section scroll.
- `pnpm type-check`, `pnpm validate`, and `eslint` + Prettier on the changed files: **passed**.
- `pnpm test`: 1088/1089 passed. The 1 failure is **pre-existing / environment**: `permissions.test.ts` compares against the local API clone, which is on an unrelated branch.
- `pnpm build`: **passed** on the first implementation. A re-run after the final tweaks is **blocked (environment)**: the local `node_modules` has Next 16.4.2, while `staging` requires `^16.4.6` (app#359). The compile itself succeeded, and the build then stopped on Next's security-version check.
- Visual and behaviour check (Playwright + Edge, dev server on 6001, seed accounts `user@example.com` and `host@example.com`) at 1440px and 390px, on all five pages: **passed**.
  - The button sits in the same spot on every page: x=1175 on desktop, x=265 on phone.
  - Each tour auto-starts once on the first visit and does not start again on reload.
  - The button replays the tour, and Esc closes it.
  - On Map at 390px, both the list and map views were checked; steps for the hidden view are skipped.
  - The Mine/Received switch step shows only for a host.
  - Signed out, Foxers, Map and Republic show no button and no tour.
- `/code-reviewer`: **pass**. One fix: the sign-off copy no longer says "next to your notifications", because phones don't show the bell in the top bar.

## Known limitations

- On a phone, the step card can cover the lower part of a section that is taller than half the screen. Examples: the Map list, the Bookings month strip, and the Passport wallet. This is the engine's existing behaviour.
- The creator dashboard keeps its own `TourReplayButton`, because it has no `LandingHeader`.
- `UserWelcome`'s `extra` prop no longer has a caller. It was left in place to keep the diff surgical.

## Permanent documentation updated

None yet.
