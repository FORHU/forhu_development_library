---
title: cheapest-go-app
status: active
updated: 2026-10-29
created_by: rmValdez
updated_by: []
---

# cheapest-go-app

Saved as `workspace_knowledge/forhu/cheapestgo/repositories/cheapest-go-app/README.md`.

> [!WARNING]
> **LIVE / PRODUCTION REFERENCE REPOSITORY**
> This repository is cloned in `active_workspace/cheapest-go-app` strictly as a live reference for V1 architecture, UI components, schemas, and workflows. Never push directly, never delete branches, and do not introduce unverified modifications to this clone.

## Role

- **URL:** https://github.com/FORHU/cheapest-go-app.git
- **Responsibility:** Live V1 Next.js 15 web application for CheapestGo (hotel searches, TravelgateX integration, bookings, Stripe checkout, admin panel, and maps).
- **Depends on:** PostgreSQL (Prisma), Stripe, TravelgateX, Mapbox

## Setup and commands

Commands defined in `package.json` (`pnpm@10.32.1`):
- **Install:** `pnpm install`
- **Dev:** `pnpm dev` (`next dev -p 3000`)
- **Build:** `pnpm build` (`next build`)
- **Test:** `pnpm test` (`vitest`)
- **Lint:** `pnpm lint` (`eslint src --ext .ts,.tsx`)

## Branch and pull request rules

- Default branch: `main`
- Integration branch: `staging`
- **Rule for this workspace:** Read-only reference. Work should not be performed directly here unless explicitly tasked by the developer.

## Quirks and gotchas

- It is a Next.js 15 + React 19 web application.
- Uses `@tanstack/react-query`, `lucia` v3 session authentication, `mapbox-gl` with `react-map-gl`, and Tailwind CSS.
- Served on port 3000 during local development (`http://localhost:3000`).

## Where its own docs live

- Instructions and setup: `README.md`
- Database schema: `prisma/schema.prisma`

## Current state

- **Checked-out branch:** `main` (clean clone from `origin/main`)
- **Role in workspace:** Reference for V1 UI patterns and migration parity into `cheapestgo-app-v2` and `cheapest-go-mobile`.

## Tasks

None (reference repository).

