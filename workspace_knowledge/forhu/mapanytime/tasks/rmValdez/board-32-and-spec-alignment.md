---
title: Align CLAUDE.md to FORHU Project #32 and sync completed statuses in MASTER_EXECUTION_PLAN & REQUIREMENTS
status: done
updated: 2026-11-09
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Align CLAUDE.md to FORHU Project #32 and sync completed statuses in MASTER_EXECUTION_PLAN & REQUIREMENTS

Saved in `workspace_knowledge/forhu/mapanytime/tasks/rmValdez/board-32-and-spec-alignment.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Moved 14 already-merged issues (`api#124`, `#128`, `#130`, `#170`, `#172`, `#174`, `#176`, `#178`, `#180`, `#182`, `#184`, `app#72`, `#76`, `#82`) to `Done` on FORHU Project Board #32 (rmValdez, 2026-11-09).
  - Updated `CLAUDE.md` in `mapanytime-api` and `mapanytime-market-web` to reference FORHU Project #32 (`https://github.com/orgs/FORHU/projects/32`) and removed retired `mapanytime-market-admin` references (rmValdez, 2026-11-09).
  - Updated `docs/specs/MASTER_EXECUTION_PLAN.md` (§4, §50–§54, §59) and `docs/specs/REQUIREMENTS.md` in `mapanytime-api` with code-verified statuses (`ID-5`, `ID-6`, `STO-6`, `CAT-6`, `CAT-7`, `ORD-6`, `PAY-7`, `FEE-7`, `LED-3`–`LED-5`, `ADS-5`, `ANL-3`–`ANL-7`, `ADM-3`, `ADM-6`, `AGT-3`–`AGT-4`, `PLT-6`, `PLT-7`, `PLT-10`, `ECO-1`–`ECO-10`) (rmValdez, 2026-11-09).
  - Ran full CI validation, pushed `docs/board-32-and-spec-alignment`, opened PRs to `staging` (`FORHU/mapanytime-api#187` and `FORHU/mapanytime-market-web#105`), verified GitHub Actions CI passed on both PRs, and moved linked issues `#186` and `#104` to `Done` on Project Board #32 (rmValdez, 2026-11-09).
- **Next steps:**
  1. Merge `FORHU/mapanytime-api#187` and `FORHU/mapanytime-market-web#105` into `staging` after human review.
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace` (auto-merged to `staging`)
  - `mapanytime-api`: `docs/board-32-and-spec-alignment` (`3735aa3`, clean; PR https://github.com/FORHU/mapanytime-api/pull/187 targeting `staging`, CI passed)
  - `mapanytime-market-web`: `docs/board-32-and-spec-alignment` (`e3c0e9d`, clean; PR https://github.com/FORHU/mapanytime-market-web/pull/105 targeting `staging`, CI passed)
- **Issues:**
  - `mapanytime-api#186` (https://github.com/FORHU/mapanytime-api/issues/186), board status `Done` (PR `#187` open to `staging`)
  - `mapanytime-market-web#104` (https://github.com/FORHU/mapanytime-market-web/issues/104), board status `Done` (PR `#105` open to `staging`)
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-09

## Objective

Synchronize repository instructions (`CLAUDE.md`) with the unified FORHU Project #32 ("MapAnytime") and update `docs/specs/MASTER_EXECUTION_PLAN.md` and `docs/specs/REQUIREMENTS.md` in `mapanytime-api` so the documented requirement/execution checklists match the code merged into `staging`.

## Affected repositories

- `mapanytime-api`: Update `CLAUDE.md`, `docs/specs/MASTER_EXECUTION_PLAN.md`, and `docs/specs/REQUIREMENTS.md` ([PR #187](https://github.com/FORHU/mapanytime-api/pull/187)).
- `mapanytime-market-web`: Update `CLAUDE.md` ([PR #105](https://github.com/FORHU/mapanytime-market-web/pull/105)).

## Requirements

- **In scope:** Project board number alignment (`#23`/`#24`/`#25` → `#32`), retiring `mapanytime-market-admin` references in `CLAUDE.md`, and updating `MASTER_EXECUTION_PLAN.md` & `REQUIREMENTS.md` statuses to reflect implemented code.
- **Out of scope:** Runtime logic changes in `mapanytime-api` or `mapanytime-market-web`.

## Acceptance criteria

- `CLAUDE.md` in both repositories points to FORHU Project #32 (`https://github.com/orgs/FORHU/projects/32`).
- `MASTER_EXECUTION_PLAN.md` and `REQUIREMENTS.md` accurately reflect completed P0–P3 and requirement items.
- CI validation checks pass in both repositories.

## Testing requirements

- `mapanytime-api`: `npm run format:check`, `npm run lint`, `npm run build`, `npm run test:unit`
- `mapanytime-market-web`: `pnpm lint`, `pnpm type-check`, `pnpm validate`, `pnpm test`, `pnpm build`

## Dependencies and open questions

None.

## Implementation notes

- Formatted modified markdown files in `mapanytime-api` with Prettier so `npm run format:check` passed with zero warnings.

## QA outcomes

- `mapanytime-api`: `npm run format:check` passed, `npm run lint` passed, `npm run build` passed, `npm run test:unit` passed (107 suites, 1,169 tests). GitHub Actions CI (`Lint, Build & Test`) passed on [PR #187](https://github.com/FORHU/mapanytime-api/pull/187).
- `mapanytime-market-web`: `pnpm lint` passed, `pnpm type-check` passed, `pnpm validate` passed, `pnpm test` passed (38 suites, 369 tests), `pnpm build` passed (48 static/dynamic routes). GitHub Actions CI (`Build and Validate` and `Playwright E2E`) passed on [PR #105](https://github.com/FORHU/mapanytime-market-web/pull/105).

## Known limitations

None.

## Permanent documentation updated

- [`workspace_knowledge/forhu/mapanytime/tasks/rmValdez/open-items.md`](open-items.md)
- [`workspace_knowledge/forhu/mapanytime/README.md`](../../README.md)
