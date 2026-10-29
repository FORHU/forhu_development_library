---
title: gate-closes-api-v2
status: active
updated: 2026-10-29
created_by: rmValdez
updated_by: []
---

# gate-closes-api-v2

Saved as `workspace_knowledge/forhu/gate-closes/repositories/gate-closes-api-v2/README.md`.

## Role

- **URL:** https://github.com/FORHU/gate-closes-api-v2
- **Responsibility:** Backend REST and Socket.io API, PostgreSQL + PostGIS database, Better Auth sessions, Redis pub/sub adapter, and S3 object storage.
- **Depends on:** Standalone backend; provides services to [`gate-closes-app-v2`](../gate-closes-app-v2/README.md) and [`gate-closes-landing`](../gate-closes-landing/README.md).

## Setup and commands

- **Install dependencies:** `pnpm install`
- **Spin up local infrastructure:** `pnpm infra:up` (starts PostgreSQL, Redis, MinIO; runs bucket setup)
- **Shut down local infrastructure:** `pnpm infra:down`
- **Apply migrations:** `pnpm db:deploy`
- **Generate Prisma client:** `pnpm db:generate`
- **Check schema differences:** `pnpm db:check`
- **Seed baseline data (safe, creates/updates):** `pnpm seed:base`
- **Seed full demo data (destructive, wipes data):** `SEED_CONFIRM_DB=gate_closes pnpm seed`
- **Run dev server:** `pnpm dev` (http://localhost:3006)
- **Check health / readiness:** `curl localhost:3006/health` and `curl localhost:3006/readiness`
- **Typecheck:** `pnpm typecheck`
- **Lint:** `pnpm lint`
- **Format check:** `pnpm format:check`
- **Unit tests:** `pnpm test`
- **Integration tests:** `pnpm test:integration`
- **Build:** `pnpm build`

## Branch and pull request rules

- **Starting branch:** All task branches start from the latest `staging`.
- **Target branch:** Pull requests target `staging`.
- **Delivery to `main`:** On-demand delivery via pull request from `staging` to `main`, authorized by the repository owner.
- **Deployments:** `deploy.yml` deploys the `gatecloses-api` container to the dev host on every push to `main`. Merging `staging` into `main` is a deployment.
- **CI:** `ci.yml` runs on pushes and PRs to both `main` and `staging`.

## Quirks and gotchas

- **PostGIS schema configuration:** PostGIS resides in the `extensions` schema with search path `public, extensions`. Never add `?schema=public` to `DATABASE_URL` as it hides PostGIS.
- **Spatial queries in Prisma:** Geographic coordinates use `Unsupported("geography(...)")`. Query them using raw SQL patterns (`ST_DWithin`, `ST_AsGeoJSON`, `<->`) as documented in `docs/SCHEMA.md`.
- **Redis dependency for seeding:** Seeding scripts require a running Redis instance; if Redis is unreachable, the script hangs rather than throwing an immediate error.
- **Layering discipline:** Database queries are isolated in `repositories/*.repository.ts`. Routes and controllers do not import Prisma directly.
- **Legacy skills present:** Repository contains `.claude/skills/feature-branching/SKILL.md` locally.

## Where its own docs live

- `AGENTS.md`: Branching rules, verification checklist, database modification safety.
- `README.md`: Environment setup, seed commands, local services.
- `docs/DECISIONS.md`: Settled architectural decisions.
- `docs/SCHEMA.md`: Data model and PostGIS query patterns.
- `docs/AUTH.md`: Better Auth integration and configuration.
- `docs/TRACKER.md`: Step milestones and issue tracker (GC-##).

## Current state

- **Default branch:** `main`
- **Integration branch:** `staging`
- **Status:** Step 5 (terminal echoes) in progress.

## Tasks

- Open tasks live in this repository's `tasks/`; multi-repository tasks live in the project's `tasks/`.

