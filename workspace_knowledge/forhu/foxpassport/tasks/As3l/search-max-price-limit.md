---
title: Search Max Price limit (app#286)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Search Max Price limit (app#286)

## Status and resume point

- **State:** done (merged into `staging`: `app#329` (2026-11-17), `api#377` (2026-11-17), `library#163` (2026-11-17); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Investigated the issue and planned the fix. The cap is `PRICE_MAX` (9,999,999.99), and the scope is Max Price only, with no Min Price filter (user decisions). (As3l, 2026-11-17)
  - Created the branches and moved #286 to In progress. (As3l, 2026-11-17)
  - API: `maxPriceFilter()` in `src/utils/price-filter.ts`, used by the four controllers, with `tests/price-filter.spec.ts`. (As3l, 2026-11-17)
  - App:
    - `maxPriceError()` and `maxPriceParam()` in `src/shared/lib/limits.ts`.
    - `SearchFilters.tsx`: `PRICE_MAX` cap, a live message, blocked keys and helper text.
    - `SearchClient.tsx`: the URL param is sanitized.
    - New test, `src/__tests__/search/maxPriceLimit.test.tsx`.
    (As3l, 2026-11-17)
  - Checks run, browser-verified at 1440 and 320 px, and `/code-reviewer` passed. (As3l, 2026-11-17)
  - Committed and pushed, and opened PRs to `staging`: app [#329](https://github.com/FORHU/fox-passport-republic-app/pull/329) (`b4611501`, Closes #286) and API [#377](https://github.com/FORHU/fox-passport-republic-api/pull/377) (`2b3128b`). Both are Open, not merged. (As3l, 2026-11-17)
- **Next steps:**
  1. CI passed on both PRs (app #329: Lint, Build & Test; API #377: Lint, Build & Test, which includes the full `pnpm test`, plus the Vercel preview).
  2. The owner or team lead reviews and merges.
  3. Library docs integrated (PR #163 merged).
  4. Move #286 to `Dev - Done` after the merge.
- **Working branches:**
  - Library: `docs/As3l-foxpassport-workspace`, PR [#163](https://github.com/FORHU/forhu_development_library/pull/163), merged into `staging` on 2026-11-17 (CI passed).
  - `fox-passport-republic-app`: `fix/search-max-price-limit`, created from `origin/staging` `8ec2fbc3`.
  - `fox-passport-republic-api`: `fix/search-max-price-limit`, created from `origin/staging` `d4dbd16`.
- **PR mode:** `auto` (visibility: `ready`; project README).
- **Issues:** `fox-passport-republic-app#286` (https://github.com/FORHU/fox-passport-republic-app/issues/286), board status `Dev - Done` (moved 2026-11-17; close after the merge to `staging`).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

## Objective

Give the `/search` Max Price filter a real upper limit (`PRICE_MAX`), with validation feedback, and reject negative and invalid values in the UI, the URL and the API.

## Affected repositories

- `fox-passport-republic-app`: Max Price field validation and the URL param.
- `fox-passport-republic-api`: `maxPrice` parsing on `/users/foxers`, `/asset/browse`, `/service/browse` and `/event-templates/browse`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-17-search-max-price-limit/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-17-search-max-price-limit/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-17-search-max-price-limit/diagrams.md)

## Requirements

- **In scope:** #286's criteria for Max Price.
- **Out of scope:**
  - A Min Price filter (so the "Min ≤ Max" criterion is N/A).
  - The unused `useSearch.ts` hook.

## Acceptance criteria

See [deliverables.md §3](../../deliverables/As3l/2026-11-17-search-max-price-limit/deliverables.md#3-acceptance-criteria-from-286).

## Testing requirements

- API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
- App: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build` (the change touches `shared/lib`).

## Dependencies and open questions

None. App #320 and API #374 (in review) touch nearby files. The edits are kept apart to avoid conflicts.

## QA outcomes

Run on 2026-11-17.

- **API**
  - Passed: `pnpm validate`, `pnpm validate:rbac` (0 banned guards), `pnpm build`, `eslint` on the touched files, `tests/price-filter.spec.ts` (4/4), and the related search and limit specs (59/59).
  - `pnpm test`: 1,943 passed, 2 failed, with 38 DB-backed files failing. Blocked (environment): the local test DB is behind the migrations (`referrals` table and `users.referralCode` column missing). None of those files cover the changed endpoints. CI runs the full suite.
- **App**
  - Passed: `pnpm validate`, `pnpm lint` (0 errors), `pnpm type-check`, `pnpm test` (891/891), and `pnpm build`. The first `build` run exited 1 on Next's security-advisory upgrade reminder; the re-run passed, and the suggested `next upgrade` was not run.
  - Browser check (Playwright with Edge, against the dev server on 6001) at 1440 and 320 px:
    - An over-cap value shows "Max price can be up to 9,999,999.99." and isn't applied.
    - `aria-invalid` is set.
    - `-5e3` types as `53`.
    - `250000` is applied.
    - The page doesn't scroll sideways.
    - `?maxPrice=abc` shows no chip, and `?maxPrice=2500` shows the chip.

## Known limitations

- The app ignores an over-cap `maxPrice` in the URL, while the API caps it. Both are safe, and the app never sends one.
- The slider covers 0–500,000. A larger typed value pins it at the end.
- Next.js 16.4.2 reports a security advisory at build time. That's out of scope here and is worth a separate task.
