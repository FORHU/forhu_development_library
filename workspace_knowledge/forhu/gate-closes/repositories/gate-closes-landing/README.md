---
title: gate-closes-landing
status: active
updated: 2026-10-29
created_by: rmValdez
updated_by: []
---

# gate-closes-landing

Saved as `workspace_knowledge/forhu/gate-closes/repositories/gate-closes-landing/README.md`.

## Role

- **URL:** https://github.com/FORHU/gate-closes-landing
- **Responsibility:** Public marketing landing page and staff administration portal.
- **Depends on:** [`gate-closes-api-v2`](../gate-closes-api-v2/README.md) for staff admin authentication, data endpoints, and permissions.

## Setup and commands

- **Install dependencies:** `pnpm install`
- **Run dev server:** `pnpm dev` (http://localhost:3000)
- **Typecheck:** `pnpm type-check`
- **Lint:** `pnpm lint`
- **Validate architecture boundaries:** `pnpm validate` (runs `node tools/validate-architecture.mjs`)
- **Build production app:** `pnpm build`
- **Start production server:** `pnpm start`

## Branch and pull request rules

- **Starting branch:** All task branches start from the latest `staging`.
- **Target branch:** Pull requests target `staging`.
- **Delivery to `main`:** On-demand delivery via pull request from `staging` to `main`, authorized by the repository owner.
- **Deployments:** `deploy-dev.yml` deploys the application on every push to `main`. Merging `staging` into `main` is a deployment.
- **CI:** `ci.yml` runs on pushes and PRs to `main` and `staging`.

## Quirks and gotchas

- **Next.js 16 App Router conventions:** Follow Next.js 16 patterns and APIs; see `node_modules/next/dist/docs/`.
- **Theme restrictions:** The marketing landing page is strictly dark theme (`.dark` wrapper in `app/page.tsx`); admin and 404 pages retain the root theme. Do not modify color palettes or page styling without explicit request.
- **Admin architecture enforcement:** Admin pages under `app/(admin)/admin/` compose features and do not contain raw React Query calls; architectural rules are enforced by `pnpm validate`.
- **API proxying:** The admin communicates with `gate-closes-api-v2` through the `/backend/*` rewrite proxy governed by `API_URL`.
- **Legacy skills present:** Repository contains `.claude/skills/feature-branching/SKILL.md` locally.

## Where its own docs live

- `AGENTS.md`: Agent guidelines, Next.js notices, verification checklist.
- `README.md`: Environment setup, layout organization, admin structure.
- `CONTEXT.md`: Landing page canonical vocabulary and section structure.
- `docs/adr/`: Architecture decision records.
- `lib/site.ts`: Site-wide metadata, links, and contact information.

## Current state

- **Default branch:** `main`
- **Integration branch:** `staging`
- **Status:** Active development.

## Tasks

- Open tasks live in this repository's `tasks/`; multi-repository tasks live in the project's `tasks/`.

