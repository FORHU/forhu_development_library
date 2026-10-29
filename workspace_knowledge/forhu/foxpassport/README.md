---
title: FoxPassport
status: active
updated: 2026-10-29
---

# FoxPassport

## Overview

Event-booking marketplace (Fox Passport Republic). Citizens book Events, Assets, and Services assembled into packages by EventFoxers from inventory supplied by Venue, Gear, Service, and Performer Foxers. Canonical domain vocabulary: API `CONTEXT.md`. Detailed product features and principles: web app `PRODUCT.md`.

## Repositories

| Repository | URL | Responsibility | Depends on |
|---|---|---|---|
| [`fox-passport-republic-api`](repositories/fox-passport-republic-api/README.md) | https://github.com/FORHU/fox-passport-republic-api | Backend API and Prisma database schema | |
| [`fox-passport-republic-app`](repositories/fox-passport-republic-app/README.md) | https://github.com/FORHU/fox-passport-republic-app | Next.js 16 web application | API |
| [`fox-passport-republic-mobile`](repositories/fox-passport-republic-mobile/README.md) | https://github.com/FORHU/fox-passport-republic-mobile | Flutter mobile application | API |

Single-repository guides, test commands, and quirks live in each repository's `README.md` above.

## Issue tracking

- **Board:** `FORHU` project `29` ("FoxPassport"), https://github.com/orgs/FORHU/projects/29. Linked to all three repositories.
- **Status mapping:** planned → `To-Do`; in progress → `In progress`; done → `Dev - Done`. Other statuses managed manually.
- **Default repository:** repository where code changes belong.

## Architecture & stack summary

- **Authority:** API owns data, Better Auth sessions, permissions, Stripe Connect payouts, SQS queues, and uploads.
- **Web:** Server components call API directly; browser calls `/api/proxy/*` to forward Better Auth cookies.
- **Mobile:** Flutter calls API directly with Better Auth bearer token.
- **Full details:** See [architecture.md](architecture.md), [technology stack](architecture.md#technology-stack), and the [documentation matrix](architecture.md#where-the-docs-live).

## Constraints and conventions

- **Branching:** `main` is production; `staging` is integration. Task branches branch from and PR into `staging`.
- **Deployments:** Dev environment deploys automatically on pushes to `main` (`deploy-dev.yml`). Merging to `main` is a release decision.
- **Authentication:** Better Auth across stack; no custom JWT logic.
- **Cross-repository:** Coordinated features use identical branch names across repositories.

## Current status and references

- **Status:** active (live on dev environment).
- **Current priorities:** Developer verification (§2 in web `docs/NEXT.md`), product decisions, test migrations.
- **Active tasks:** [open items](tasks/open-items.md).
- **Recent reports:** [2026-10-28 summary](report_summary/2026-10-28.md).
