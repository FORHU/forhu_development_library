---
title: Gate Closes
status: active
updated: 2026-10-29
created_by: rmValdez
updated_by: [rmValdez]
---

# Gate Closes

## Overview

- **Purpose:** Location-aware social communication platform for air travelers at airports.
- **Main features:**
  - Terminal Echoes: location-based text and voice messages, replies, and reactions localized to airport terminals.
  - Parallel Soul: real-time traveler conversation and socket interactions.
  - Airport radar & geo-detection: PostGIS-backed airport boundaries, terminal detection, and localized traveler feeds.
  - Flight tickets & boarding passes (feature currently frozen pending test fixtures).
  - Web landing page and staff administration portal for offers, airports, and user management.
- **Intended users:** Air travelers inside or near airports, and airport staff/administrators.
- **Goals and constraints:**
  - Location-aware privacy and security: strict verification of airport presence.
  - Strict Flutter architectural boundaries: Riverpod state management, functional error handling (`fpdart` `Either`), no API calls inside UI widgets.
  - Centralized authentication via Better Auth across backend, mobile app, and web admin.

## Technology stack

| Layer | Implemented | Planned or evaluated |
|---|---|---|
| Frontend (mobile) | Flutter 3.5+, Dart, Riverpod, go_router, fpdart, Dio, Mapbox Maps | |
| Frontend (web / landing / admin) | Next.js 16 (App Router), React 19, Tailwind CSS 4, shadcn/Base UI, TanStack React Query, Motion | |
| Backend | Node.js 20+, Express 4, TypeScript, Socket.io (with Redis adapter) | |
| Database | PostgreSQL 16 + PostGIS (in `extensions` schema) via Prisma 6 | |
| Cache and storage | Redis, S3 (MinIO locally) | |
| Infrastructure | Docker Compose v2, GitHub Actions CI/CD | Dev EC2 container deployment on `main` push |
| Authentication | Better Auth (API, mobile, web admin) | |
| AI services | None in use | |

## Repositories

| Repository | URL | Responsibility | Depends on |
|---|---|---|---|
| [`gate-closes-app-v2`](repositories/gate-closes-app-v2/README.md) | https://github.com/FORHU/gate-closes-app-v2 | Mobile application (Flutter) for Android and iOS | `gate-closes-api-v2` |
| [`gate-closes-api-v2`](repositories/gate-closes-api-v2/README.md) | https://github.com/FORHU/gate-closes-api-v2 | Backend REST & Socket.io API, PostGIS database schema, auth | |
| [`gate-closes-landing`](repositories/gate-closes-landing/README.md) | https://github.com/FORHU/gate-closes-landing | Marketing landing page and staff admin web application | `gate-closes-api-v2` |

### Retired repositories (v1)

- `gate-closes-api` (https://github.com/FORHU/gate-closes-api): v1 API (MongoDB). Retired: changes only on request; new API changes need not stay backwards-compatible.
- `gate-closes-app` (https://github.com/FORHU/gate-closes-app): v1 mobile client (Expo/React Native). Retired: changes only on request.

Each repository's folder holds its setup, commands, branch rules, quirks, and its own tasks;
work spanning several repositories stays in this folder's `tasks/`.

## Issue tracking

The GitHub Project board where this project's issues are tracked, used by `/create-issue`,
`/start-task`, and checkpoints.

- **Board:** `FORHU` project `30` ("Gate Closes"), https://github.com/orgs/FORHU/projects/30. Linked to all three repositories.
- **Status mapping** (the board's own option names): planned → `To-Do`; in progress → `In progress`; done → `Dev - Done`. Other options: `Backlog`, `To QA`, `Rejected`, `QA Verified`.
- **Default repository for new issues:** `gate-closes-app-v2`, or the repository the work belongs to.

## Architecture summary

- **Mobile Client (`gate-closes-app-v2`):** Flutter application built on Riverpod for state management, fpdart for typed functional errors, and Dio for HTTP communication. Subscribes to Socket.io for realtime echoes.
- **Backend API (`gate-closes-api-v2`):** Layered Express architecture (`routes` → `controllers` → `services` → `repositories`). Prisma handles relational queries; raw SQL queries handle PostGIS geography functions (`ST_DWithin`, `ST_AsGeoJSON`). Socket.io with Redis adapter distributes live echoes and notifications. Better Auth manages sessions and authentication tokens.
- **Landing & Admin (`gate-closes-landing`):** Next.js 16 App Router application. The public marketing site is served at `/` (dark theme). The staff admin area is served under `/admin`, proxying API calls to `gate-closes-api-v2` through `/backend/*`.

## Constraints and conventions

- **Prohibited terminology:** Never use the word "Chumme" in branch names or commit messages.
- **Branching (all active repositories):** `main` is production and `staging` is the continuous integration branch. All task branches start from the latest `staging`, and pull requests target `staging`. Synchronizing `staging` into `main` is an on-demand delivery decision approved by the team lead/repo owner.
- **Cross-repository work:** Tasks spanning multiple repositories must use the identical task branch name across all affected repositories.
- **Design ownership:** Do not modify landing or admin themes, colors, or layout unless asked; design is owned by Jahzel.
- **Physical device testing:** Testing on an Android phone over USB requires `adb reverse tcp:3006 tcp:3006` (API) and `adb reverse tcp:9200 tcp:9200` (MinIO, without which voice notes fail to play). Reconnects wipe reverse rules; verify with `adb reverse --list`.
- **Location testing:** Posting echoes and replies requires being inside an airport perimeter. Away from an airport, log in as `developer@example.com` and enable Settings → Developer → Simulated airport (e.g. MNL). Disable simulation prior to logging out.
- **Database rules:** PostGIS functions reside in the `extensions` schema with search path `public, extensions`. Never add `?schema=public` to `DATABASE_URL`.
- **Authentication:** Better Auth is the sole authentication system across the API, mobile app, and web admin.
- **Commit messages:** Conventional commits (`feat: ...`, `fix: ...`, `chore: ...`). No AI attribution.

## Team

| GitHub login | Name | Role | Since |
|---|---|---|---|
| rmValdez | Reign Mark Valdez | Developer | 2026-10-28 |

## Where the docs live

The team's documentation stays in the code repositories, where every developer maintains it;
this library links to it and never copies it. Paths are relative to each repository's root
in `active_workspace/`. Each repository's `AGENTS.md` (and `CLAUDE.md`) holds its coding,
testing, and branch rules.

| Topic | Mobile (`gate-closes-app-v2`) | API (`gate-closes-api-v2`) | Web (`gate-closes-landing`) |
|---|---|---|---|
| Open work | `docs/NEXT_SESSION.md` | `docs/TRACKER.md` | |
| System architecture | `SYSTEM_ARCHITECTURE.md`, `docs/GATE_CLOSES_SYSTEM_DOCUMENTATION.md` | `README.md` | `docs/adr/` |
| Engineering standards | `docs/Framework-Guide/engineering-handbook.md` | `AGENTS.md` | `AGENTS.md` |
| Design & Theming | `DESIGN_SYSTEM_AND_INTEGRATION.md`, `THEMING.md` | | `CONTEXT.md` |
| API integration & schema | `docs/BACKEND_INTEGRATION.md` | `docs/SCHEMA.md`, `docs/AUTH.md` | `lib/site.ts` |
| Decisions (ADRs) | | `docs/DECISIONS.md` | `docs/adr/` |

## Related references

- Daily reports: [2026-10-29](report_summary/2026-10-29-rmValdez.md)
- Tasks: [Open items and operational readiness](tasks/open-items.md)
- Shared knowledge: None yet.

## Current status

- **Status:** active
- **Blockers:** GCP access for Android OAuth package name configuration (`com.reeethepuffer.gateclosesapp`).
- **Current priorities:** Admin Terminal / On-map browser verification, cold-start render guard verification (GC-64), and step 5 API echoes. See [open items](tasks/open-items.md).
