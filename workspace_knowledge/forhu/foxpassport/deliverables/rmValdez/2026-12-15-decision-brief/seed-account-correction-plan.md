---
title: Seed account correction plan (partner@ and coordinator@), for owner approval
status: proposed
updated: 2026-12-15
created_by: rmValdez
updated_by: []
owner: rmValdez
agent: Claude Code
---

# Seed account correction plan

**A plan only.** Nothing has been built or run. The causes come from the read-only dev check on 2026-12-15 (see `audits/system-audit-2026-12-12/dev-verification-2026-12-15.md`). The code was read on API `staging` `02aa6305`.

## Are both accounts still needed?

| Account | What it is | Still needed? |
|---|---|---|
| `partner@example.com` | Multi-role Foxer with `venueFoxer`, `eventFoxer` and `providerFoxer`. All three are current values of `RoleType` (`prisma/schema/common.prisma`). It is the author of the seeded feed and reels (`feed.seeder.ts`, `reels.seeder.ts`) and owns the partner venues and assets. | **Yes.** "Partner" is only its name. It has nothing to do with the paused Partners application, and no obsolete role would be restored. |
| `coordinator@example.com` | The approved Event Coordinator from api#608: a `providerFoxer` with an approved Provider application, a background clearance file and the `event_coordinators` specialty (`coordinator.seeder.ts`). | **Yes.** It is the only seeded account that tests the Event Coordinator gate (`isEventCoordinator`). |

## Causes

- **partner@:** `partner.seeder.ts` writes a password onto the `users` row, but it never creates the Better Auth `credential` account, and it never sets `isEmailVerified`. Better Auth reads only the `accounts` row and requires a verified email. `user.seeder.ts` does both for every other seed user.
- **coordinator@:** it was added to the seed on 2026-12-04 (#608). The dev database was seeded before that.

## Proposed correction (two parts)

### 1. Fix the seeder (API code, one small PR to `staging`)

`partner.seeder.ts`:
- sets `isEmailVerified: true` on create;
- upserts the `credential` account the same way `user.seeder.ts` does.

This affects only new local seeds; the seed already refuses shared databases (`prisma/seed.ts`).

### 2. One-off targeted script for dev (only if you authorize running it)

A new script, `prisma/seeder/fix-seed-logins.ts`, modelled on `mark-seed-users.ts`, which runs in two modes:

- **Dry run by default:** it does the work in a transaction, rolls it back, and prints what it would change.
- **Write mode:** it writes only with `SEED_FIX_APPLY=<database name>`, and the name must match the connected database.

**What it does in write mode:**

| Account | Action | Expected database effect |
|---|---|---|
| partner@ | If the user exists and has **no** `credential` account: create one. If its email isn't verified: set `isEmailVerified = true`. | 1 insert into `accounts`, 1 update to `users` (one column). **Roles, name, venues, assets and posts are not touched.** If a credential already exists, nothing changes; existing passwords are never overwritten. |
| coordinator@ | If no user has this email: create the user (`roleType [providerFoxer]`, `isSeed = true`, email verified), its `credential` account, then call `makeApprovedCoordinator` (already idempotent). | Inserts 1 `users`, 1 `accounts`, 1 `files` (the clearance record), 1 approved `role_requests` reviewed by `admin@example.com`, and 1 specialty row. If the user already exists, nothing is created. |

**Guarantees:**
- It touches no other account or record.
- It doesn't re-run the full seed.
- It never resets an existing credential or changes an existing role.
- Each step checks before it writes, so running it twice changes nothing.

## Decisions for the owner

1. **Password.** The seed password (`Password123!`) is committed in the repository, and dev is reachable from the internet. The script should read the password from an environment variable at run time, so nothing is committed. Approve that, or say the public seed password is acceptable on dev.
2. **Clearance file.** The coordinator's clearance is a database record pointing to `seed/coordinator-background-clearance.pdf`. That object doesn't exist in the dev bucket, so opening the document in admin views on dev will fail. Acceptable for a test account? (Proposed: yes.)
3. **Go-ahead:**
   - to open the seeder fix and script PR (needs an issue);
   - separately, to run the script on dev: a dry run first, with its output shared before anything is written.
