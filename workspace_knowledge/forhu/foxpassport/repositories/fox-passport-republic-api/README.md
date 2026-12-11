---
title: fox-passport-republic-api
status: active
updated: 2026-12-11
updated_by: [As3l, rmValdez]
---

# fox-passport-republic-api

The FoxPassport backend. Work spanning the API and the web or mobile app is documented at
the [project level](../../README.md); this page holds only what is specific to the API.

## Role

- **URL:** https://github.com/FORHU/fox-passport-republic-api
- **Responsibility:** the only authority in the system: data (PostgreSQL via Prisma),
  Better Auth sessions, permissions, money (Stripe and Connect payouts), mail, uploads,
  realtime (Socket.io), scheduled jobs, and the SQS queue. Everything under `/api/v1`, port
  6002.
- **Depends on:** nothing in this project; the web and mobile apps depend on it.

## Setup and commands

From `package.json` and the repository's `AGENTS.md` (pnpm):

| Command | Does |
|---|---|
| `pnpm install` then `pnpm db:setup` | Install, `prisma generate`, `prisma migrate dev` |
| `pnpm dev` | Frees port 6002, then watch-runs the server |
| `pnpm validate` / `pnpm validate:rbac` | Architecture layer scan / RBAC guard scan |
| `pnpm lint`, `pnpm test`, `pnpm build` | ESLint, Vitest, `prisma generate` + `tsc` |

`DOCKER_SETUP.md` brings up Postgres, Redis, and the API together.

## Branch and pull request rules

From its `AGENTS.md`: task branches from the latest `staging`, pull requests into `staging`,
and the team lead approves. `staging` goes into `main` only when the team decides to
deliver, and a push to `main` deploys dev (`.github/workflows/deploy-dev.yml`). CI runs on
`main`, `staging`, and a few personal branches.

## Quirks and gotchas

- **Tests use a database.** Before the full suite, apply new migrations to the local test
  database `foxpassportrepublic_test` (`tests/setup.ts` explains why). The command is in
  [open items](../../tasks/open-items.md), next step 1. The repository's `README.md` still
  says tests need no database, which is outdated.
- **Migrations fail quietly.** Read `docs/GOTCHAS.md` before touching migrations, the
  schema, or moving files: Prisma can generate a migration that drops tables, and
  `migrate dev` can reset the database.
- **Two ADRs are numbered 0003** in `docs/adr/` (`booking-edit-requests` and
  `schema-split-by-domain`).
- **OpenAI** is configured (`src/config/openai.config.ts`) but nothing calls it as of
  28 Oct 2026.

## Where its own docs live

See the project README's [Where the docs live](../../README.md#where-the-docs-live) table.
Outdated: `README.md`'s Auth model and its `ACCESS_TOKEN_SECRET` / `REFRESH_TOKEN_SECRET`
config (JWT removed 21 Oct 2026); current: `docs/BETTER-AUTH-CONSOLIDATION.md`. Open work
list: `docs/NEXT.md`.

## On a new machine

- **Env files are git-ignored**; copy them from the other machine or the team, never commit
  them: `.env` (local URLs and keys), `.env.test.local` (from `.env.test.example`), and
  `.env.docker` for Docker.
- **Test database:** the suite uses `foxpassportrepublic_test` on the local Postgres
  (`localhost:5433` here). Without `.env.test.local` it points at the remote database and
  refuses to seed. Run `pnpm prisma migrate deploy` against it after pulling new migrations.
- **Run Vitest from an uppercase `C:\` path** (Windows): from `c:\...` the mocks silently
  don't apply and tests fail for no reason.

## Current state

- **11 Dec 2026:** `staging` at `83f861f`, 12 commits ahead of `main` (`main` has 23 of its
  own: release merges). Priority booking window (api#675, PR api#690) merged. Release
  PR api#678 (`staging` to `main`, 10 Dec) merged; nothing newer is released. Audit items waiting on decisions: api#679, api#680, api#684.
- **Local clone:** on `fix/draft-no-price` (old, merged, clean). Use a worktree from
  `origin/staging` for new work.

## Requirements

- [What is missing in the API](requirements/api-missing-features.md) (draft, 11 Nov 2026):
  upload, feed, privacy and moderation gaps, ranked by risk.

## Tasks

- None of its own yet. Cross-repository work: [open items](../../tasks/open-items.md).
