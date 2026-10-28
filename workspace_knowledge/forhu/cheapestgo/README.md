---
title: CheapestGo
status: draft
updated: 2026-10-28
---

# CheapestGo

## Overview

- **Purpose:** Travel booking platform (hotels + flights) with AI personalization.
- **Main features:** Pending.
- **Intended users:** Pending.
- **Goals and constraints:** V2 app (`cheapestgo-app-v2`) is being brought to functional
  parity with a prior V1 frontend (`cheapest-go-app`, not registered in this project — not
  in use) through a "Feature Port," while keeping its own independent design. `cheapestgo-api-v2`
  owns all V2 domain logic; `cheapestgo-app-v2` holds none.

## Technology stack

Use verified information. Mark uncertain items as Pending. Planned items are never described as
existing functionality.

| Layer | Implemented | Planned or evaluated |
|---|---|---|
| Frontend | Next.js 15, React 18, Tailwind, next-intl (web); TypeScript/Node toolchain (mobile, framework not yet confirmed) | |
| Backend | Express + TypeScript (`cheapestgo-api-v2`) | |
| Database | PostgreSQL via Prisma | |
| Infrastructure | Docker; EC2 (per `cheapestgo-api-v2` CONTEXT.md) | |
| Authentication | Pending | |
| AI services | AI personalization mentioned in repo descriptions | Pending detail |

## Repositories

This table is the project's repository registry. One row per repository; register only
verified names and URLs. Clones live in `active_workspace/<repository>/`.

| Repository | URL | Responsibility | Depends on |
|---|---|---|---|
| cheapestgo-api-v2 | https://github.com/FORHU/cheapestgo-api-v2.git | API — Express/TypeScript/Prisma backend owning all V2 domain logic (auth, bookings, flights, hotels) | PostgreSQL |
| cheapestgo-app-v2 | https://github.com/FORHU/cheapestgo-app-v2.git | Web — Next.js 15 frontend, feature-based structure, owns its own design | cheapestgo-api-v2 |
| cheapest-go-mobile | https://github.com/FORHU/cheapest-go-mobile.git | Mobile — TypeScript/Node toolchain; no application code yet, only CI/CD scaffolding | cheapestgo-api-v2 (assumed, unverified) |

All three repositories branch feature work from `staging` (confirmed via each repo's CI
workflow, which gates every push and pull request toward `staging`) and merge to `main`.
None has an `AGENTS.md` or `CLAUDE.md`.

## Architecture summary

Pending detailed write-up. `cheapestgo-api-v2` follows a layered contract
(`Route → Controller → Service → Repository → Provider Client`), currently honoured for
auth, bookings, flights, and hotels, with acknowledged layer debt elsewhere (see that
repo's own `CONTEXT.md` for specifics — not duplicated here).

## Constraints and conventions

- Feature branches: `feat/*`, opened from `staging`, PR target `staging`.
- `cheapestgo-api-v2` CI mirrors a prior V1 repo's CI (type check, test, lint, build; plus
  a Prisma step).
- `cheapestgo-app-v2` CI mirrors the same pattern using pnpm instead of npm.
- `cheapest-go-mobile` CI uses npm, TypeScript, lint, and test.

## Related references

- Shared knowledge:
- Related projects:
- Requirements:
- Decisions:
- Tasks:

## Current status

- **Status:** active
- **Blockers:** None known.
- **Current priorities:** Pending.
