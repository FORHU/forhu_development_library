---
title: mapanytime-api
status: active
updated: 2026-11-09
created_by: rmValdez
updated_by: []
---

# mapanytime-api

## Role

- **URL:** https://github.com/FORHU/mapanytime-api (also in the project README's Repositories table)
- **Responsibility:** Backend for MapAnytime: HTTP API, Socket.IO gateway, worker (email/analytics consumers, cron jobs), Prisma schema (PostgreSQL), payments (Stripe, Xendit, PayMongo, mock, cash).
- **Depends on:** none of the registered repositories; serves `mapanytime-market-web` and `mapanytime-market-app`.

## Setup and commands

From `package.json` and `CLAUDE.md`:

- **Install:** `npm ci` (CI) / `npm install`
- **Database:** `npm run db:setup` (local only: prisma generate + migrate dev), `npm run db:seed`
- **Run:** `npm run dev` (API, nodemon), `npm run worker` (worker, dev)
- **Validate before PR:** `npm run format:check`, `npm run lint` (0 errors), `npm run build`, `npm test`
- **CI (`ci.yml`, on PRs and pushes to `main`/`staging`):** `npm ci`, `prisma generate`, `prisma migrate deploy`, `format:check`, `lint`, `build`, `npm test -- --passWithNoTests`

## Branch and pull request rules

From `CLAUDE.md`: task branches `<type>/<short-description>` from the latest `staging`; PRs target `staging` (never `main`). `staging` → `main` only when the owner decides to deliver. The repository owner or team lead approves merges.

## Quirks and gotchas

- **Push to `staging` deploys to dev** (`deploy-dev.yml`). Production deploy is manual (`deploy-production.yml`, workflow_dispatch).
- In a container, start the worker with `npm run start:worker`; the image contains only `dist/` (F113).
- `CLAUDE.md` names board #23, which is closed; the project tracks issues on board #32.
- Cite findings by F-id, never by filename (F82).

## Where its own docs live

- Instructions: `CLAUDE.md`
- Specs and findings register: `docs/specs/` (`MASTER_EXECUTION_PLAN.md`, `NEXT-SESSION.md`, `FLAGS.md` F1–F38, `OPEN-FLAGS.md` F39–F114, `STRIPE_PAYMENT_IMPLEMENTATION_PLAN.md`, `ECONOMIC_AND_PAYMENT_SYSTEM_IMPLEMENTATION_SPEC.md`, `MAP_POINTS_FEATURE_SPEC.md`, `HANDOFF-2026-10-16.md`)
- Guides: `docs/guides/`

## Current state

Default and integration branch: `staging` (`44d2e4f`). Open pull requests: none (0). Open issues: #115 (F113 pre-deploy checks), #116 (production deploy), #134 (AWS SNS+SQS event bus), #113 (stale test issue).

## Tasks

- Open tasks in this repository's `tasks/<github-username>/`; tasks spanning several
  repositories are in the project's `tasks/<github-username>/`.
