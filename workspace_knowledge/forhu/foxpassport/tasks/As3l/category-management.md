---
title: Category creation and editing for administrators (BUG-19)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Category creation and editing for administrators (BUG-19)

## Status and resume point

- **State:** done (merged into `staging`: `api#236` (2026-11-05), `app#218` (2026-11-05); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Analysed both repos. The root cause is in the API: there is no `Category` Prisma model, so the existing guarded `POST /categories/create` and `PUT /categories/:id` always throw (500). The app's Admin → Categories table is a read-only summary keyed by enum name. (As3l, 2026-11-05)
  - Agreed scope and hierarchy with the developer. Plan approved. (As3l, 2026-11-05)
  - Linked the issues, moved both to `In progress`, and created the branches from `origin/staging`. (As3l, 2026-11-05)
  - API work:
    - Added the `Category` model and the seeding migration `20261105120000_add_category_table`.
    - Implemented the repository, service and controller.
    - Added service, repository and HTTP specs.
    - Applied the migration to the local DB and checked it against the real DB and Redis.
    
    (As3l, 2026-11-05)
  - App work:
    - Added `getAdminCategories` (uncached).
    - Added the API client, the `useSaveCategory` hook, the `revalidateCategories` server action, `CategoryModal`, and permission-gated table controls.
    - Added `adminCategories.test.tsx`.
    
    (As3l, 2026-11-05)
  - Ran `/code-reviewer`. It found one blocker, now fixed: the slug and id lookups had changed `name` to the display label, which would have broken the public category page. (As3l, 2026-11-05)
  - Added an approval safeguard, requested by the developer.
    - A valid create or edit opens `CategoryApprovalNotice`, a formal notice that the category must already have been discussed, studied and approved. It also summarizes the change.
    - The save only runs once the admin types `CREATE`, or `UPDATE` for an edit: exact and case-sensitive.
    - Cancel returns to the form without sending anything.
    - This is a UI-only control; the API is unchanged.
    
    (As3l, 2026-11-05)
  - The developer considered category delete and declined it. It stays out of scope. (As3l, 2026-11-05)
  - Committed, pushed and opened PRs to `staging`, not merged: API https://github.com/FORHU/fox-passport-republic-api/pull/236 and app https://github.com/FORHU/fox-passport-republic-app/pull/218. (As3l, 2026-11-05)
- **Next steps:**
  1. CI passed on both PRs on 2026-11-05.
     - API #236: Lint, Build & Test passed (it applies the migrations to Postgres 16 and runs the full suite), and the Vercel preview passed.
     - App #218: Lint, Build & Test passed.
     - This confirms the local API lint and test failures were environmental.
  2. Do a manual browser walkthrough with admin and admin_secretary accounts. It has not been done yet.
  3. Reviewers merge the API PR #236 first, then the app PR #218.
  4. api#163 is assigned to `eyyannnn`: confirm the hand-over with them.
  5. When verified, mark the task done and run `/checkpoint` for the library integration.
- **Working branches:**
  - library: `docs/foxpassport-workspace` (pull request: none)
  - `fox-passport-republic-api`: `fix/category-management` at `6ee4fc2`, pushed, PR #236 open (awaiting review)
  - `fox-passport-republic-app`: `fix/category-management` at `3eb4ef03`, pushed, PR #218 open (awaiting review)
- **Issues:**
  - `fox-passport-republic-api#163` (https://github.com/FORHU/fox-passport-republic-api/issues/163), board status `In progress`
  - `fox-passport-republic-app#135` (https://github.com/FORHU/fox-passport-republic-app/issues/135), board status `In progress`
  - Both have the parent BUG-19.
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

The Admin → Categories page is read-only, even though administrators hold `categories:manage`. This task lets authorized administrators create and edit categories, persists the changes, shows them in the list, and has the API reject unauthorized writes.

## Affected repositories

- `fox-passport-republic-api`: `Category` table and seed migration; working create and update endpoints with validation, cache invalidation and an audit entry.
- `fox-passport-republic-app`: create and edit modal, permission-gated controls on the Admin Categories table, and cache refresh after writes.

## Requirements

- **In scope:**
  - Categories form two levels.
    - Roots: `Event` and `Listing`.
    - Subcategories under Event: birthday, corporate, social, wedding and other.
    - Subcategories under Listing: the asset, venue and service values, such as beach resort, catering and decorations.
  - Create a subcategory with a parent (required), name, slug, description and icon.
  - Edit a category's name, description, icon and parent.
  - The slug can't be changed, because it links to the category values already stored on listings.
  - The API guards every write with `requirePermission("categories:manage")`, which only the `admin` role holds.
  - The app shows the controls only when the user has `hasPermission(user, "categories:manage")`.
- **Out of scope (follow-ups):**
  - Deleting categories.
  - Letting listings use newly created categories. Asset and Venue validation still checks the enums, and Service and EventTemplate are still enums.
  - An active/inactive toggle.

## Acceptance criteria

- An admin can create a subcategory under Event or Listing. It appears in the list with a count of 0.
- An admin can edit name, description, icon and parent. The change shows after saving and survives a reload.
- Invalid input gets field-level errors. A duplicate slug returns 409, and the app shows a toast.
- `admin_secretary` and `user` get 403 on writes, and an anonymous request gets 401. The controls are hidden without the permission.
- `GET /categories` keeps its existing fields and adds `id`, `slug`, `label`, `description`, `icon`, `parentCategoryId` and `group`.

## Testing requirements

- API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`. Add a new service spec and an HTTP spec.
- App: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`. Add a new `adminCategories` test.

## Dependencies and open questions

- The API changes must ship before the app changes can work end to end.

## Implementation notes

- Approved plan: `C:\Users\Admin\.claude\plans\anayze-the-issue-properly-fluttering-trinket.md` (local).
- Slugs are globally unique. `other` exists in every enum, but it's seeded once, under Event, which matches how it's grouped today.
- On writes, the API clears `categories:all` in Redis. The app invalidates the react-query keys `["admin-data","categories"]` and `["categories"]`, and calls `revalidateTag("categories", "max")`.
- `GET /categories` keeps its old public shape by default: every event category, and a listing category only once something uses it. `?includeEmpty=true` returns the whole catalog, for the admin. Roots are never rows. `GET /categories/top-level` returns the roots.
- `name` stays the stored slug in every read. The display name is `label`. The web category page, mobile and the sitemap all key on `name`.
- Slugs use the pattern `^[a-z0-9]+(?:[_-][a-z0-9]+)*$`, up to 60 characters. The form generates them with underscores.

## QA outcomes

Results from 2026-11-05.

**API:**

| Check | Result |
|---|---|
| `pnpm validate` | Passed |
| `pnpm validate:rbac` | Passed |
| `pnpm build` | Passed |
| `pnpm lint` | Pre-existing failure (see below). The changed files lint clean. |
| `pnpm test` | 1428 passed, 9 failed (see below). All new category specs pass (26 tests). |

- **Lint failure:** 2,733 `prettier/prettier` "Delete ␍" errors. They come from the Windows checkout (`core.autocrlf=true`) and also occur without this change.
- **Test failures:** 23 files and 9 tests fail on this branch. The same 23 files and 9 tests fail on a clean `origin/staging` worktree against the same local DB, so they're pre-existing (local DB drift, `ColumnNotFound`).

**App:**

| Check | Result |
|---|---|
| `pnpm validate` | Passed |
| `pnpm lint` | Passed |
| `pnpm type-check` | Passed |
| `pnpm test` | Passed (86 files, 619 tests, including 9 category tests) |
| `pnpm build` | Passed |

All five app checks were re-run after the approval notice was added, and all passed.

**Real DB and Redis check:**
- The seed created 2 roots, 5 event subcategories and 19 listing subcategories.
- A created category showed straight away, so the cache is being dropped.
- An edit persisted.
- The refusals returned the expected statuses: duplicate slug 409, subcategory as parent 400, slug change 400, moving a root 400.
- Slug lookups returned `name` as the slug, and `event` returned 404.
- The probe rows were cleaned up.

**Browser walkthrough:** not done yet.

## Known limitations

- Public pages still display a formatted slug. They don't show the admin-edited label or icon yet.
- There's no delete.
- New categories can't be put on listings yet. Asset and Venue validation still checks the enums, and Service and EventTemplate are still enums.

## Permanent documentation updated

None yet.
