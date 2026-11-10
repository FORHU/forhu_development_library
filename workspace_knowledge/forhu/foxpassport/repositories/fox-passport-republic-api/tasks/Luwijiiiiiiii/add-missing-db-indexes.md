---
title: Add missing database indexes (messages, group participants, notifications)
status: done
updated: 2026-11-10
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Add missing database indexes (messages, group participants, notifications)

## Status and resume point

- **State:** done
- **Done so far:**
  - Performance audit (read-only) found hot tables queried by unindexed columns; Tier 1 picked for this task (Luwijiiiiiiii, 2026-11-10)
  - Issue created and put on board #29; branch created from `origin/staging` at `5a93126` (Luwijiiiiiiii, 2026-11-10)
  - Added the 7 `@@index` lines (`messaging.prisma`, `platform.prisma`); migration `20261110033207_add_messaging_and_notification_indexes` generated offline with `prisma migrate diff` (old vs new schema) and reviewed: 7 `CREATE INDEX`, nothing else; client regenerated; checks run (see QA outcomes) (Luwijiiiiiiii, 2026-11-10)
  - `/code-reviewer`: pass, no blockers; committed `cbb670b`, pushed, opened PR #294 to `staging` (`Closes #284`) with rollout note and rollback SQL (Luwijiiiiiiii, 2026-11-10)
  - PR #294 CI passed; merged into `staging` by rmValdez at 2026-11-10T04:37Z with plain `CREATE INDEX`; issue #284 closed, board `Dev - Done` (Luwijiiiiiiii, 2026-11-10)
- **Next steps:**
  1. Optional follow-up: `EXPLAIN ANALYZE` before/after for the chat-open, inbox and unread-count queries on a database with the migration (not run before merge; see Known limitations).
  2. Tier 2 indexes (Venue, File, Event, Booking) as a separate task if wanted.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (PR https://github.com/FORHU/forhu_development_library/pull/128, merged to `staging`); `fox-passport-republic-api`: `perf/add-missing-db-indexes` (PR https://github.com/FORHU/fox-passport-republic-api/pull/294, merged to `staging`), working tree clean
- **Issues:** `fox-passport-republic-api#284` (https://github.com/FORHU/fox-passport-republic-api/issues/284), board status `Dev - Done`, closed (merged to staging)
- **Blockers and open questions:** none. API #238 (rmValdez) also adds Prisma migrations; it now merges after this one and should check migration order.
- **Last verified:** 2026-11-10

## Objective

Chat and notifications slow down as data grows: `messages` and `notifications` have no index besides their primary key, and `conversation_participants` can't be searched by `userId`. Every chat open, inbox load (re-run for every member on every new message) and unread count reads the whole table, O(N). Indexes make these O(log N + k).

## Affected repositories

- `fox-passport-republic-api`: Prisma schema and one migration. No query or API changes.

## Requirements

- **In scope:**
  - `Message`: `@@index([conversationId, createdAt(sort: Desc)])`, `@@index([senderId])`, `@@index([replyToId])`, `@@index([sharedPostId])`
  - `ConversationParticipant`: `@@index([userId])`
  - `Notification`: `@@index([userId, createdAt(sort: Desc)])`, `@@index([userId, isRead])`
- **Out of scope:** Venue, File, Event, Booking and other indexes (Tier 2 follow-up); inbox pagination; web app socket cache updates; feed "Top" mode redesign; any query or response change. `ConversationSettings` and `ConversationRead` need no index: their queries start from `conversationId`, which their primary key covers.

## Acceptance criteria

See the issue checklist (#284): indexes added, migration SQL reviewed (indexes only), `EXPLAIN ANALYZE` shows `Index Scan` instead of `Seq Scan` for the three queries, rollout note for populated databases, five checks pass.

## Testing requirements

API `AGENTS.md` section 9: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`, each reported as passed, failed, pre-existing failure or blocked.

## Dependencies and open questions

- Table sizes on dev/staging (see blockers).
- Migration ordering with API #238.

## Implementation notes

- Queries served: `ConversationRepository.findMessages`, `findForUser` (last message, unread `_count`, group `participants.some`), `searchMessages`; `NotificationRepository.findByUserId`, `countUnread`.
- `CREATE INDEX CONCURRENTLY` cannot run inside a transaction block: one index per migration file if used.

## QA outcomes

2026-11-10, on `perf/add-missing-db-indexes`:
- `prisma validate`: passed. `prisma migrate diff`: only the 7 `CREATE INDEX`.
- `pnpm validate`: passed (280 files).
- `pnpm validate:rbac`: passed (0 banned guards; the 178 "unguarded" lines are the existing audit baseline, exit 0).
- `pnpm lint`: passed.
- `pnpm test`: blocked. 1682 passed, 216 skipped, 9 failed tests in 31 files; the failures are the database-backed specs, which can't reach a test database (no `.env.test.local`, so the suite points at a `<dev db>_test` that doesn't exist, per `tests/env.setup.ts`). Not caused by this change, which adds no code.
- `pnpm build`: passed.
- `EXPLAIN ANALYZE`: not run yet (needs a database with the migration applied).

2026-11-10, PR #294 CI (run 42753889478): `Lint, Build & Test` passed in 3m13s. `prisma migrate deploy` applied `20261110033207_add_messaging_and_notification_indexes` cleanly; all 146 test files passed. Vercel preview passed.

## Known limitations

- `EXPLAIN ANALYZE` was not run before merge, so the query-plan acceptance criterion is unverified; CI confirmed the migration applies cleanly and all tests pass.
- Indexes were created with plain `CREATE INDEX` (locks writes on each table while it builds); the reviewer merged it as is.

## Permanent documentation updated

None yet.
