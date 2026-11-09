---
title: mapanytime-market-web
status: active
updated: 2026-11-09
created_by: rmValdez
updated_by: []
---

# mapanytime-market-web

## Role

- **URL:** https://github.com/FORHU/mapanytime-market-web (also in the project README's Repositories table)
- **Responsibility:** Next.js 15 web portal for sellers, admins, and agents; the only admin frontend.
- **Depends on:** `mapanytime-api` (`NEXT_PUBLIC_API_URL`, default `http://localhost:4002`).

## Setup and commands

From `package.json` and `.github/workflows/ci.yml` (CI uses pnpm):

- **Install:** `pnpm install --frozen-lockfile`
- **Run:** `pnpm dev` (port 4000)
- **Validate before PR (CI order):** `pnpm lint`, `pnpm type-check`, `pnpm validate` (architecture check), `pnpm test` (Vitest), `pnpm build`
- **E2E:** `pnpm test:e2e` (Playwright, `e2e.yml`)

## Branch and pull request rules

From `CLAUDE.md`: task branches `<type>/<short-description>` from the latest `staging`; PRs target `staging` (never `main`). `staging` → `main` only when the owner decides to deliver. The repository owner or team lead approves merges.

## Quirks and gotchas

- **Push to `main` deploys to production** (`deploy-production.yml`). Dev deploy is manual (`deploy-dev.yml`, workflow_dispatch, default ref `staging`).
- Both `package-lock.json` and `pnpm-lock.yaml` exist; CI uses pnpm.
- `NEXT_PUBLIC_API_URL` is inlined at build time and must be passed as a Docker build arg.
- `README.md` is the original template's README, not project-specific.
- `CLAUDE.md` names board #25, which is closed; the project tracks issues on board #32.

## Where its own docs live

- Instructions: `CLAUDE.md`
- Deployment: `docs/DEPLOYMENT.md`
- Architecture and guides: `docs/Framework-Structure/`

## Current state

Default and integration branch: `staging` (`93d02e9`). Open pull requests: none (0). Open issues: none (0). Pricing engine admin screens ported from retired `mapanytime-market-admin` in PR #99.

## Tasks

- Open tasks in this repository's `tasks/<github-username>/`; tasks spanning several
  repositories are in the project's `tasks/<github-username>/`.
