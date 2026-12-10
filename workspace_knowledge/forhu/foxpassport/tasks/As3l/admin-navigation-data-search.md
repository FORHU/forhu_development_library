---
title: BUG-26 — Admin navigation, data consistency, and citizen search
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# BUG-26 — Admin navigation, data consistency, and citizen search

## Status and resume point

- **State:** done (merged into `staging`: `app#224` (2026-11-05), `api#244` (2026-11-05); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Root causes found and plan agreed (As3l, 2026-11-05)
  - Task branches created from `origin/staging`; #140 and #171 moved to `In progress` (As3l, 2026-11-05)
  - App work done (As3l, 2026-11-05):
    - Section URLs `/admin/[section]` via a `(console)` route group
    - All-venues seed for the Venues tab
    - Citizens total seeded from pagination
    - Venue table reads `mayor`
    - Citizen search UX
    - Settings "Not yet available" state
    - Dead header search removed
  - API work done (As3l, 2026-11-05):
    - Citizen search matches roles (`roleTypesMatching`)
    - `?roleType=` validated, returning 400
    - Stats count definitions documented
  - Checks and review run, see QA outcomes (As3l, 2026-11-05)
  - Fixed the admin "Failed to load role applications" error (As3l, 2026-11-05):
    - `/role-requests/list` was returning 500 (P2021) because the `provider_foxer_applications` table didn't exist.
    - Added migration `20261105130000_add_provider_foxer_role`, plus test `tests/migrations.schema-coverage.spec.ts`.
    - Fast-forwarded the API branch to `origin/staging`, with no commit.
    - Ran `prisma migrate deploy` on the local dev database.
  - Fixed the dashboard overview collapsing to a narrow column below 1024px (As3l, 2026-11-05):
    - `AdminBody` overview wrapper is now `flex-1 min-w-0`.
    - `MobileAdminView` content is capped at 720px and centered.
    - KPI cards grow with `flex: 1 0 130px`.
    - App lint, type-check, admin tests and build pass. Not yet checked in a browser.
  - Committed, merged `origin/staging` into the app branch, pushed, and opened PRs to `staging` (As3l, 2026-11-05)
- **Next steps:**
  1. Click through in a browser as admin and as admin_secretary: section URLs with refresh and back/forward, and the dashboard at 375, 768, 1006 and 1280px.
  2. Review. The PRs are merged manually, never by an agent.
  3. Tell rmValdez that #230 shipped without a migration. `main` and every shared database need `prisma migrate deploy`.
  4. Tell eyyannnn that #171 is covered by API PR #244.
- **Working branches:**
  - library: `docs/foxpassport-workspace` (PR: none)
  - `fox-passport-republic-app`: `fix/admin-navigation-data-search`, pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/224, Open (Awaiting review). CI "Lint, Build & Test" passed
  - `fox-passport-republic-api`: `fix/admin-navigation-data-search`, pushed; PR https://github.com/FORHU/fox-passport-republic-api/pull/244, Open (Awaiting review). CI "Lint, Build & Test" passed; Vercel preview passed.
- **Issues:**
  - `fox-passport-republic-app#140` (https://github.com/FORHU/fox-passport-republic-app/issues/140), `In progress`
  - `fox-passport-republic-api#171` (https://github.com/FORHU/fox-passport-republic-api/issues/171), `In progress`, assigned to eyyannnn
- **Blockers and open questions:** The API DB tests are blocked: there is no `.env.test.local`, and the fallback `foxpassportrepublic_test` schema is out of date.
- **Last verified:** 2026-12-10

## Objective

Fix the BUG-26 admin panel issues:
- Every admin section shares one URL.
- Dashboard and section totals conflict.
- Some venues show "Unknown Owner".
- Citizen search for "investor" does not filter.
- Settings is a placeholder.

## Affected repositories

- `fox-passport-republic-app`: section routing, seed data, venue normalization, search UX, Settings state (#140, plus the frontend causes of #171)
- `fox-passport-republic-api`: role-aware search, `roleType` validation, stats cache invalidation (#171)

## Requirements

- **In scope:**
  - Each section has its own URL at `/admin/<section>`; the dashboard is at `/admin`.
  - Totals agree from the first render.
  - Every venue row shows the Mayor.
  - Search matches name, email, username, and role.
  - Settings shows a clear "not yet available" state.
- **Out of scope:**
  - Real settings functionality
  - Paginating the admin venues API

## Acceptance criteria

- Section URLs survive refresh and back/forward.
- Unknown sections return 404.
- A section the user lacks permission for redirects to `/admin`.
- Dashboard "Total Citizens" equals the Citizens header total.
- The Venues tab count is all venues, not just pending ones.
- No "Unknown Owner" after a refetch.
- Searching "investor" returns investors.
- The empty state shows the query and a Clear button.

## Testing requirements

- App: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`
- API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`

## Dependencies and open questions

- #171 is assigned to eyyannnn.

## Implementation notes

Root causes:
- **Section state:** held only in Zustand `activeAdminTab`.
- **Venues tab seed:** seeded from `getAdminPendingVenues()`, so it starts with pending venues only.
- **Citizens seed:** has no pagination, so the header shows 20.
- **"Unknown Owner":** client refetches skip `normalizeVenue`, so rows keep `mayor` and lack the `host` the table reads.
- **Search:** the API never matches `roleType`.

## QA outcomes

2026-11-05, before merging #218 from staging.

**App:** all five checks passed.

| Check | Result |
|---|---|
| `pnpm validate` | Passed |
| `pnpm lint` | Passed |
| `pnpm type-check` | Passed |
| `pnpm test` | Passed (626/626) |
| `pnpm build` | Passed (`/admin`, `/admin/[section]`, `/admin/refunds` dynamic) |

**API:**

| Check | Result |
|---|---|
| `pnpm validate` | Passed |
| `pnpm validate:rbac` | Passed |
| `pnpm build` | Passed |
| `pnpm lint` | Pre-existing failure. Only in seven untouched controllers that are CRLF in this local checkout; the changed files lint clean. |
| `pnpm test` | Blocked. 23 database integration files fail against an outdated fallback test database (`ColumnNotFound`). The new `tests/users.directory-search.spec.ts` and `tests/search-where.spec.ts` pass (16/16). |

**Not done yet:** manual browser verification.

### Role applications 500 (found during BUG-26)

- PR #230 (rmValdez, commit `ef2ca8f`) added the `ProviderFoxerApplication` model and the `providerFoxer` value in `RoleType` and `UserPath`, but shipped no migration. It is on both `staging` and `main`.
- Any database built from migrations therefore lacked the table, so these failed:
  - the admin list
  - "my applications"
  - review
  - any write of `providerFoxer`
- **Fix:** migration `20261105130000_add_provider_foxer_role`. It is idempotent (`IF NOT EXISTS`) for databases that were patched by `db push`.
- **Verified on the local dev database:**
  - `prisma migrate diff --from-config-datasource --to-schema prisma/schema` reports an empty diff.
  - `RoleRequestRepo.getAllRequests()` succeeds.
- **Guard:** `tests/migrations.schema-coverage.spec.ts` fails when a schema table or enum value has no migration. Without the new migration, it flags exactly `provider_foxer_applications`.
- **Follow-ups:**
  - Tell rmValdez.
  - `main` also needs this migration.
  - Any shared database must have `prisma migrate deploy` run on it.

## Known limitations

- The `admin:stats` cache (60s TTL) is still not invalidated on user or venue writes. `admin.service.ts` documents this as deliberate, so the dashboard can lag the lists by up to a minute.
- Admin venue lists stay in the API's raw shape (`mayor`) rather than the normalized `host`. This keeps the server seed and client refetch identical, and leaves the Map's no-fallback pin images unchanged.

## Permanent documentation updated
