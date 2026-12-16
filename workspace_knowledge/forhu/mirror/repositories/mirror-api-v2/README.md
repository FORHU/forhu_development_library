---
title: mirror-api-v2
status: active     # active | archived
updated: 2026-12-16
created_by: rmValdez   # who created this document
updated_by: []                  # everyone who changed it after it was created; add yourself, never remove anyone
---

# mirror-api-v2

## Role

- **URL:** https://github.com/FORHU/mirror-api-v2 (also in the project README's Repositories table)
- **Responsibility:** Backend REST API (Express) and Socket.IO events for the Mirror: passwordless manual login, QR Pairing Sessions, profile setup, the Prisma/PostgreSQL schema and seeding, and S3 presigned uploads.
- **Depends on:** None of the registered repositories. `mirror-app-v2` and the Companion call it.

## Setup and commands

From `package.json` (package manager: Yarn, `yarn.lock`):

- Install: `yarn install`
- Dev server: `yarn dev` (nodemon + ts-node on `src/server.ts`)
- Build: `yarn build` (`tsc`); start: `yarn start` (`node ./dist/src/server.js`)
- Test: `yarn test` (Mocha + Chai + Supertest, `test/**/*.spec.ts`)
- Pairing socket smoke test: `yarn test:socket`
- Lint: `yarn lint` (runs ESLint with `--fix`, so it modifies files)
- Prisma: config in `prisma.config.ts`, schema in `prisma/schema.prisma`, seed in `prisma/seed.ts`. Pending: the exact migrate/seed commands.
- Docker: `Dockerfile`, `docker-compose.yml`

## Branch and pull request rules

The repository has no `AGENTS.md`, `CLAUDE.md`, or `.github/`, so it defines no rules of its own.

- **Base branch:** only `main` exists (no `staging`). Feature branches (`feat/...`, `refactor/...`) were merged into `main` by PR. Pending: the decision on staging-first (see the project README).
- **PR mode:** `auto` (visibility: `ready`; inherits from project README unless overridden via `/configure-pr`)
- **CI:** none (`N/A (no CI)`)

## Quirks and gotchas

- `README.md` is an outdated template ("Restful API Template": MongoDB, express-session, Jest). The real stack is PostgreSQL via Prisma 7 and Mocha. Trust `package.json`, `CONTEXT.md`, and `docs/adr/` over the README.
- `package.json` `name` is still `template-api-node`.
- The `test` script uses POSIX `NODE_ENV=development ...`, which fails in Windows cmd/PowerShell. Run it from Git Bash.
- The Prisma model `Device_Login_Session` is the domain's **Pairing Session**. It is not tied to a device identity, and a rename is planned (see `CONTEXT.md`).

## Where its own docs live

- Domain language: `CONTEXT.md`
- Decisions: `docs/adr/` (0001 passwordless manual login, 0002 pairing session transport, 0003 passthrough file storage, 0004 scalar fitting slot, 0005 presigned upload over backend proxy)
- `README.md`: outdated (see Quirks)

## Current state

- Default branch `main`. As of 2026-12-16 the latest merge is PR #10 (`refactor/database/schema`), and there are no open PRs.
- Feature branches on origin: `feat/aberie`, `feat/add-gender`, `feat/garment/*`, `feat/schema/*`, `feat/user/paring`, and others.

## Tasks

- Open tasks in this repository's `tasks/<github-username>/`; tasks spanning several
  repositories are in the project's `tasks/<github-username>/`.
