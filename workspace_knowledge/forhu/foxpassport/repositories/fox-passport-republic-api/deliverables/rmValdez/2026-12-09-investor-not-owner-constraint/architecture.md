---
title: Investor can't be a Venue or Event Foxer, in the database (api#628) — architecture
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: []
---

# Investor not owner constraint — architecture

## Context

ADR 0013 (api#537 phase 2) has two partner role rules. Rule 1 (an Investor is a Provider Foxer) has been a database CHECK since `20261201110000_investor_is_provider`. Rule 2 (an Investor can't also be a Venue Foxer or Event Foxer) stayed in code only, because accounts that already held both would have been blocked from every update.

Audit on 2026-12-09 (local read-write, dev read-only): 3 Investors in each database; the only mixed accounts were the seed accounts `admin@example.com` and `partner@example.com`.

## Design

- **Seeders:** `admin@example.com` and `partner@example.com` no longer get `investor`. `investor@example.com` (`investor`, `providerFoxer`) stays the Investor test account.
- **Migration `20261209120000_investor_not_owner`:** removes `investor` from any account that also holds `venueFoxer` or `eventFoxer` (they keep their owner roles), then adds `CHECK users_investor_not_owner`.
- **Code:** `role-assignment.service.ts` drops the "already mixed" exemption; the code check still runs first so admins get a clear message and an audit row instead of a database error. `partner-role-rules.ts` and ADR 0013 describe the new state.

## Collision analysis

- Prisma doesn't model CHECK constraints; `migrate diff` stays empty.
- No other seeder or integration test creates a mixed account.
- Deploy: dev gets the migration with the next release from `staging` to `main`; the dev seed accounts are settled by the migration itself.
