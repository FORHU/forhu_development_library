---
title: Seed account correction plan (partner@ and coordinator@), for owner approval
status: built, awaiting review and run approval
updated: 2026-12-15
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
agent: Claude Code
---

# Seed account correction plan

## Status (2026-12-15, after the owner approved building it)

- **Built:** [api#793](https://github.com/FORHU/fox-passport-republic-api/pull/793) (closes [api#792](https://github.com/FORHU/fox-passport-republic-api/issues/792)), branch `fix/seed-account-logins`, worktree `_wt-api-seedfix`. **Not merged and not run.**
- **Owner rules, as built:**
  - the password is read at run time (`SEED_FIX_PASSWORD`) and never committed;
  - the run is targeted and idempotent;
  - the dry run is read-only;
  - it runs only against a local database or `foxpassport_dev`;
  - existing passwords and roles are never overwritten;
  - no full re-seed;
  - the clearance is synthetic, and the actual clearance rule (`isEventCoordinator`) still applies.
- **Changed from the plan:** the seeded clearance moves from `seed/...` to `users/<id>/private/seed-background-clearance.pdf`. Since the storage change (#777), private documents share the media bucket, and the bucket policy protects only `users/*/private/*`. A `seed/` key would have been outside that protection.
- **Tests:** 6 integration tests passed, plus type-check, validate and lint (0 errors). **CI passed** on `60a9fb31`, including the full suite.
- **Dry run on dev (2026-12-15)**, read-only on two levels: a `READ ONLY` transaction, and the connection forced to `default_transaction_read_only`. **Nothing was written.**

  | Account | Would write |
  |---|---|
  | partner@ | `accounts`: 1 insert (credential login); `users`: 1 update (`isEmailVerified = true`). Roles and data untouched. |
  | coordinator@ (missing) | `users` 1, `accounts` 1, `files` 1 (private, synthetic), `role_requests` 1 (approved, reviewed by admin@example.com), `provider_foxer_applications` 1, `foxer_specializations` 1. With `SEED_FIX_UPLOAD_CLEARANCE=1`, also a one-page synthetic PDF at `users/<new id>/private/seed-background-clearance.pdf`. |

- **To run it (needs owner approval):**
  1. Merge api#793.
  2. Then: `SEED_FIX_APPLY=foxpassport_dev SEED_FIX_PASSWORD=<from a password manager> SEED_FIX_UPLOAD_CLEARANCE=1 pnpm seed:fix-logins`, with dev's `DATABASE_URL` and storage settings.

## Credential exposure finding (2026-12-15) — owner action

**Keep this out of GitHub issues and PRs: both code repositories are public. It's recorded here because this library is private.**

- **What is exposed:**
  - The seed password is committed in 11 seeders of the **public** API repository (`prisma/seeder/*.ts`). Git history keeps it even if the code changes.
  - Dev (`dev.foxpassport.com`) is reachable from the internet.
- **Read-only dev check (counts only; no hashes read, no sign-in attempted):**
  - 153 accounts with seed email domains; 152 have a password login and 149 can sign in;
  - among them, **1 `admin` and 1 `admin_secretary`**.
  - Whether they still use the committed password isn't verified: that needs a hash comparison or a sign-in attempt, neither authorized. Treat it as likely.
- **Risk:** anyone who reads the repository can probably sign in to dev as an admin. The waitlist, D3 and D6 admin views and any test documents are reachable that way. No production site exists, and no real identity documents are accepted while api#737 is open.
- **Recommended rotation plan (nothing done without authorization):**
  1. **Now:** in an authorized session, give the two admin seed accounts random passwords, kept in a password manager, or remove their password login.
  2. **Then:** give every seed account on dev a random password, or remove its login, with a targeted script on the same pattern as api#793 (dry run, allow-list, no other change). Testers get the logins they need from the password manager.
  3. **Code:** make the seeders read the seed password from an environment variable, with no committed default. That's a small follow-up PR.
  4. **Don't rewrite Git history** (owner); the old password stays exposed and must never be reused.
  5. **Optional read-only check:** recent sessions of the two admin seed accounts (count and source addresses), to see whether anyone else signed in.

**Remediation progress (2026-12-15, evening):** see the [task record](../../../tasks/rmValdez/seed-credential-remediation.md). Done on dev: `secretary@` password login removed. Blocked: `admin@` rotation (needs a password from the owner). Bulk plan dry-run only (16 rotated, 135 logins removed). Plan files in [seed-credential-remediation/](seed-credential-remediation/).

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

1. **Password.** The seed password (the committed seed password (redacted)) is committed in the repository, and dev is reachable from the internet. The script should read the password from an environment variable at run time, so nothing is committed. Approve that, or say the public seed password is acceptable on dev.
2. **Clearance file.** The coordinator's clearance is a database record pointing to `seed/coordinator-background-clearance.pdf`. That object doesn't exist in the dev bucket, so opening the document in admin views on dev will fail. Acceptable for a test account? (Proposed: yes.)
3. **Go-ahead:**
   - to open the seeder fix and script PR (needs an issue);
   - separately, to run the script on dev: a dry run first, with its output shared before anything is written.
