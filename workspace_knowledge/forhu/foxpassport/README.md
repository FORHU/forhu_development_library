---
title: FoxPassport
status: draft
updated: 2026-10-28
---

# FoxPassport

## Overview

- **Purpose:** An event-booking marketplace (Fox Passport Republic). Citizens book Events,
  and the Assets and Services attached to them, which EventFoxers assemble from inventory
  supplied by VenueFoxers, GearFoxers, ServiceFoxers, and PerformerFoxers.
- **Main features:** Pending.
- **Intended users:** Citizens and the Foxer roles above. The canonical role vocabulary is
  the API's `CONTEXT.md`, which mirrors the `RoleType` / `SystemRole` enums in
  `prisma/schema.prisma`; the schema wins when they disagree.
- **Goals and constraints:** Pending.

## Technology stack

Implemented technologies are taken from each repository's dependencies.

| Layer | Implemented | Planned or evaluated |
|---|---|---|
| Frontend (web) | Next.js 16, React 19, Tailwind CSS 4, TypeScript | |
| Frontend (mobile) | Flutter, Riverpod, go_router, fpdart, Dio | |
| Backend | Node.js, Express 4, TypeScript | |
| Database | PostgreSQL via Prisma 7 | |
| Infrastructure | Docker (API and web); otherwise Pending | |
| Authentication | Better Auth (API, web, mobile) | |
| Payments | Stripe (API, web; `flutter_stripe` on mobile) | |
| AI services | Pending | |

## Repositories

| Repository | URL | Responsibility | Depends on |
|---|---|---|---|
| `fox-passport-republic-api` | https://github.com/FORHU/fox-passport-republic-api | Backend API and database schema | |
| `fox-passport-republic-app` | https://github.com/FORHU/fox-passport-republic-app | Web application | API |
| `fox-passport-republic-mobile` | https://github.com/FORHU/fox-passport-republic-mobile | Mobile application (Flutter) | API |

## Architecture summary

Pending. The web and mobile apps call the API; each repository documents its own
architecture (for example the mobile repository's `SYSTEM_ARCHITECTURE.md` and
`docs/BACKEND_INTEGRATION.md`).

## Constraints and conventions

- **Branching (all three repositories):** `main` is production and `staging` is the
  integration branch. Task branches start from the latest `staging`, and pull requests
  target `staging`. `staging` is merged into `main` only when the team decides to deliver.
  The repository owner or team lead approves completed tasks. Details are in each
  repository's `AGENTS.md`.
- **Deployments:** some repositories deploy on pushes to `staging` (see each repository's
  `.github/workflows/`), so merging into `staging` is a deployment decision.
- **Domain language:** the API's `CONTEXT.md` is the source of truth; the web app keeps a
  copy.
- **Cross-repository work:** a feature or fix spanning several repositories uses the same
  branch name in each one.
- **Commit messages:** conventional commits, such as `feat(...)`, `fix(...)`, `perf(...)`.
- **Authentication and caching:** Better Auth is the only authentication system; no custom
  JWT logic. Public catalog data may be cached, while authenticated flows (profiles,
  bookings, payments, checkout) stay dynamic. Details are in each repository's `AGENTS.md`.

## Related references

- Tasks: [open items](tasks/open-items.md)
- Open work list: the app repository's `docs/NEXT.md`

## Current status

- **Status:** active. Live on dev; the foxpassport.com launch is still open.
- **Blockers:** product decisions in the app's `docs/NEXT.md` §3.
- **Current priorities:** developer verification (§2), the §3 decisions, and infrastructure
  needing access. See [open items](tasks/open-items.md).
