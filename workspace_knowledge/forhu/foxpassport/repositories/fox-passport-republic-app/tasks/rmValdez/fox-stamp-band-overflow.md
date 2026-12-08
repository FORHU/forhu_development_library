---
title: Fox stamp band overflow on the web (app#495)
status: active     # active until State is done, then archived
updated: 2026-12-08
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Fox stamp band overflow on the web (app#495)

## Status and resume point

- **State:** in progress (PR app#496 open to `staging`, awaiting CI and review)
- **Done so far:**
  - Found on dev (`/user/regular`, signed out): long names clipped at both ends of the band; cause: `fitFontSize` assumed Arial Narrow; Chromium on Windows draws weight 800 in Arial Black (A 0.778, M 0.944, W 1.0 em, measured). Issue app#495 created, board `In progress` (rmValdez, 2026-12-08).
  - Fix on `fix/fox-stamp-band-overflow` from `staging` `5c01d95`: per-character widest-font width table, letter spacing counted, 4% safety; see [architecture](../../deliverables/rmValdez/2026-12-08-fox-stamp-band-overflow/architecture.md). Real component rendered in Chromium: all 10 test names inside the band, including 16 W's and a 56-letter name (squeezed) (rmValdez, 2026-12-08).
  - Committed `721f0bb`, pushed, [PR app#496](https://github.com/FORHU/fox-passport-republic-app/pull/496) to `staging` (`Closes #495`) (rmValdez, 2026-12-08).
- **Next steps:**
  1. Owner review and merge PR app#496 (manual); CI `Lint, Build & Test` passed (run 47981830376, 2026-12-08).
  2. Check stamps on dev after the next release.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `fix/fox-stamp-band-overflow` (`721f0bb`, pushed, clean); PR app#496 open.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#495` (https://github.com/FORHU/fox-passport-republic-app/issues/495), board status `In progress`. Related: api#622 (Place stamps on public profiles), parent task [fox-stamp](../../../../tasks/rmValdez/fox-stamp.md).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-08

## Objective

Keep every Venue or Place name inside the fox stamp's band on the web, in any font the browser uses.

## Affected repositories

- `fox-passport-republic-app`: `FoxStamp` width estimate and its tests.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-08-fox-stamp-band-overflow/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-08-fox-stamp-band-overflow/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-08-fox-stamp-band-overflow/diagrams.md)

## Requirements

- **In scope:** the name line's size and squeeze.
- **Out of scope:** the date/city line (fixed size 12, short); mobile (not affected); Place stamps on public profiles (api#622).

## Acceptance criteria

See app#495 and [deliverables](../../deliverables/rmValdez/2026-12-08-fox-stamp-band-overflow/deliverables.md#3-acceptance-criteria).

## Testing requirements

Fox stamp unit tests; `pnpm validate`, lint, type-check, `pnpm test`; `pnpm build` in CI; a real-browser width check.

## Dependencies and open questions

None.

## Implementation notes

Widths measured in Chromium (Windows) with the component's font stack at weight 800. Arial Narrow, where installed, is narrower, so names just leave more room there.

## QA outcomes

2026-12-08, on `fix/fox-stamp-band-overflow`:
- `src/__tests__/gamification/foxStamp.test.tsx`: passed (7 tests; the dev-names test fails on the old code).
- `pnpm test`: passed (229 files, 1,670 tests).
- `pnpm validate`: passed.
- ESLint on the 2 changed files: passed (full `pnpm lint` runs in CI).
- `tsc --noEmit`: no errors in `src`; 12 errors only in the stale local `.next/` output from 2026-11-19 (removed `calendar` route), not from this change.
- `pnpm build`: skipped locally (one presentational component); runs in CI.
- Real render: the component rendered to HTML and measured in headless Chromium; every name within the 306-unit band.

## Known limitations

A font wider than Arial Black (not in the stack on any common system) could still exceed the estimate's 4% margin.

## Permanent documentation updated

None needed: component behavior is documented in its code comments.
