---
title: Foxer search query limit (app#300)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Foxer search query limit (app#300)

## Status and resume point

- **State:** done (merged into `staging`: `app#320` (2026-11-17), `api#374` (2026-11-17), `library#162` (2026-11-16); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Investigated the issue, planned the fix, and set the limit to 200 characters (user decision). (As3l, 2026-11-16)
  - Created the branches and moved the issue to In progress. (As3l, 2026-11-16)
  - API: `SEARCH_QUERY_MAX` (200), the `searchQuery()` helper, the three controllers, and `tests/search-query-limit.spec.ts`. (As3l, 2026-11-16)
  - App: `SEARCH_QUERY_MAX`, the `SearchClient.tsx` cap and chip truncation, and `src/__tests__/search/searchQueryLimit.test.tsx`. (As3l, 2026-11-16)
  - Checks run, browser-verified at 320, 768 and 1440 px, and `/code-reviewer` passed. (As3l, 2026-11-16)
  - Committed and pushed, and opened PRs to `staging`: app [#320](https://github.com/FORHU/fox-passport-republic-app/pull/320) (`d10bda8e`, Closes #300) and API [#374](https://github.com/FORHU/fox-passport-republic-api/pull/374) (`6e10320`). Both are Open (awaiting review), not merged. (As3l, 2026-11-16)
  - CI passed on both PRs. App #320: Lint, Build & Test. API #374: Lint, Build & Test, which includes the full `pnpm test` on a migrated DB, plus the Vercel preview. (As3l, 2026-11-16)
- **Next steps:** (1) The owner or team lead reviews and merges app #320 and API #374. (2) Run `/checkpoint` to integrate the library docs. (3) Move #300 to `Dev - Done` after the merge.
- **Working branches:**
  - Library: `docs/As3l-foxpassport-workspace`, PR [#162](https://github.com/FORHU/forhu_development_library/pull/162), merged into `staging` on 2026-11-16 (CI passed).
  - `fox-passport-republic-app`: `fix/search-query-max-length`, created from `origin/staging` `8ec2fbc3`.
  - `fox-passport-republic-api`: `fix/search-query-max-length`, created from `origin/staging` `3d6270c`. The unrelated seeder work (`republic-media.seeder.ts` and its `package.json` script) was removed at the user's request on 2026-11-16, so the working tree holds only #300 changes.
- **PR mode:** `auto` (visibility: `ready`; project README).
- **Issues:** `fox-passport-republic-app#300` (https://github.com/FORHU/fox-passport-republic-app/issues/300), board status `In progress`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

## Objective

Cap the Foxer search query at 200 characters in the app and the API, and stop the query chip from making `/search` scroll sideways.

## Affected repositories

- `fox-passport-republic-app`: search box cap, URL `q` cut, chip truncation.
- `fox-passport-republic-api`: `q` trimmed to 200 characters on `/users/foxers`, `/asset/browse` and `/service/browse`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-16-search-query-limit/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-16-search-query-limit/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-16-search-query-limit/diagrams.md)

## Requirements

- **In scope:** the four acceptance criteria of #300, with the limit at 200 characters.
- **Out of scope:**
  - The other `q` endpoints (feed, conversations, locations, appointments).
  - The unused `useSearch.ts` hook.

## Acceptance criteria

See [deliverables.md §3](../../deliverables/As3l/2026-11-16-search-query-limit/deliverables.md#3-acceptance-criteria-from-300).

## Testing requirements

- API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
- App: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`. `pnpm build` may be skipped because the change is localized to one component; record the reason if it is skipped.

## Dependencies and open questions

None.

## Implementation notes

The API trims rather than rejects, matching the UI, so old long links keep working.

## QA outcomes

Run on 2026-11-16.

- **API**
  - Passed: `pnpm validate`, `pnpm validate:rbac` (0 banned guards), `pnpm build`, and the new spec (7/7).
  - `pnpm lint`: pre-existing failure only. All 1,170 errors are `Delete ␍`, caused by `core.autocrlf=true` in the local checkout. The touched files have no other problems.
  - `pnpm test`: 1,938 passed, 17 failed in 37 DB-backed integration/HTTP files, all with Prisma `ColumnNotFound` because the local test database is behind the migrations. Blocked (environment). None of the failing files cover the changed endpoints. The full suite **passed in CI** on API #374.
  - Local quirk: vitest started from a lowercase `c:\` path doesn't apply `vi.mock` (the existing `users.directory-search.spec.ts` fails the same way). Run tests from `C:\`.
- **App**
  - Passed: `pnpm validate`, `pnpm lint` (0 errors; no warnings in touched files), `pnpm type-check`, and `pnpm test` (881/881).
  - Skipped: `pnpm build`, since the change is localized to one client component.
  - Browser check (Playwright with Edge, against the dev server): at 320, 768 and 1440 px, the box holds 200 characters, a 1,000-character paste keeps 200, the chip shows an ellipsis with the full text in `title`, and the page scroll width equals the viewport.

## Known limitations

- `.slice` counts UTF-16 units, as `maxLength` does, so an emoji right at the 200th position can be split.
- The other `q` endpoints (feed, conversations, locations, appointments) are not capped.

## Permanent documentation updated

- Project `architecture.md` deliverables index.
