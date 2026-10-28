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

## Where the docs live

The team's documentation stays in the code repositories, where every developer maintains it;
this library links to it and never copies it. Paths are relative to each repository's root
in `active_workspace/`. Each repository's `AGENTS.md` (and `CLAUDE.md`) holds its coding,
testing, and branch rules.

| Topic | API (`fox-passport-republic-api`) | Web (`fox-passport-republic-app`) | Mobile (`fox-passport-republic-mobile`) |
|---|---|---|---|
| Open work | `docs/NEXT.md` | `docs/NEXT.md` (the main list: §2 verification, §3 decisions) | |
| Domain language | `CONTEXT.md` (source of truth) | `CONTEXT.md` (copy) | |
| Architecture | `docs/adr/0003`–`0004` (schema and source tree by domain) | `docs/ARCHITECTURE.md`, `docs/app-architecture.md` | `SYSTEM_ARCHITECTURE.md` |
| Decisions (ADRs) | `docs/adr/` (0001–0006; two files are numbered 0003) | `docs/adr/0001-dynamic-events-architecture.md` | |
| Roles and permissions | ADR 0005 (organizer role) | `docs/RBAC.md`, `docs/RBAC-PLAN.md`, `docs/ROLE_FLOWS.md`, `docs/roles-and-spaces.md` | |
| Auth | `docs/BETTER-AUTH-CONSOLIDATION.md`, `docs/IDENTITY-MODULAR-REFACTOR-PLAN.md` | `docs/AUTH_HARDENING.md` | |
| Payments and pricing | `docs/PAYMENTS.md`, `docs/PRICING-ADMINISTRATION-PRODUCT.md`, ADR 0002 (Stripe Connect) | | |
| Dynamic Events | ADR 0001 (markup and event total) | `docs/DYNAMIC-EVENTS-PLAN.md`, `-PRODUCT-MASTER.md`, `-PROJECT-MASTER.md` | |
| Product and strategy | | `PRODUCT.md`, `docs/findings/` (business strategy, feature audit, UX reviews) | `docs/findings/` (some of the same files) |
| Design and UX | | `DESIGN.md`, `docs/responsive-plan.md`, `docs/SPATIAL-PLAN.md` | `docs/mobile-design.md`, `THEMING.md`, `DESIGN_SYSTEM_AND_INTEGRATION.md`, `docs/mockups/` |
| Integration with the API | | `docs/api-audit.md` | `docs/BACKEND_INTEGRATION.md`, `docs/CITIZEN_CORE_PORT_PLAN.md` |
| Setup and verification | `README.md`, `DOCKER_SETUP.md`, `docs/GOTCHAS.md`, `docs/REDIS-PLAN.md` | `README.md`, `docs/VERIFY.md` (browser runbook) | `README.md`, `docs/Framework-Guide/` |

## Current status

- **Status:** active. Live on dev; the foxpassport.com launch is still open.
- **Blockers:** product decisions in the app's `docs/NEXT.md` §3.
- **Current priorities:** developer verification (§2), the §3 decisions, and infrastructure
  needing access. See [open items](tasks/open-items.md).
