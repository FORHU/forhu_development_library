---
title: Sign In button text in Light Theme
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Sign In button text in Light Theme

## Status and resume point

- **State:** done (merged into `staging`: `app#391` (2026-11-23), `app#390` (2026-11-23); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Branch created from `origin/staging` (`b46c6fd3`). Issue moved to `In progress`. Deliverables package written.
  - Removed the white hover wipe from the header Sign In button. Added a regression test.
  - Checks: `pnpm type-check` passed. `pnpm lint` (changed files) passed. The header test passed (6/6). `pnpm validate` and `pnpm build` were skipped because this is a styling-only change.
  - Visual check passed (Edge via Playwright, signed out, `/`): light and dark, at rest and on hover, at 1440, 768 and 390px. Hover contrast is 17.9:1 in light and 21:1 in dark. `/code-reviewer` passed.
  - Committed `85c1ad67`, pushed, and opened PR [app#391](https://github.com/FORHU/fox-passport-republic-app/pull/391) to `staging`. The PR is linked to #367 via GraphQL `addCloseIssueReferences`.
  - CI `Lint, Build & Test` on #391: **passed** (4m22s).
- **Next steps:** owner review of #391 → mark done → library integration
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/login-button-light-theme` (pushed; PR #391)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-app#367` (https://github.com/FORHU/fox-passport-republic-app/issues/367), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

In Light Theme, make the header's Sign In ("Login") button label readable, keep the button styled consistently across themes, and verify it at different screen sizes.

## Affected repositories

- `fox-passport-republic-app`: `src/shared/components/layout/LandingHeader.tsx` and its test

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-21-login-button-light-theme/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-21-login-button-light-theme/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-21-login-button-light-theme/diagrams.md)

## Requirements

- **In scope:** the signed-out header's Sign In button (desktop and tablet; on a phone the same pill shows in the header).
- **Out of scope:**
  - the phone menu's Sign In, which is already readable;
  - the auth form's Log In submit button;
  - the `globals.css` light-mode rules.

## Acceptance criteria

- The Sign In label is readable at rest and on hover in Light and Dark themes.
- Hover styling mirrors across themes.
- Checked at desktop, tablet and phone widths.

## Testing requirements

- Regression test in `src/__tests__/landing/landingHeader.test.tsx`.
- Run `pnpm type-check`, `pnpm lint` and the header test. `pnpm validate` and `pnpm build` are skipped because this is a single-component styling change.
- Visual check in both themes.

## Dependencies and open questions

None. Open PR app#390 edits the signed-in branch of the same file.

## Implementation notes

See [architecture.md](../../../../deliverables/As3l/2026-11-21-login-button-light-theme/architecture.md).
