---
title: FoxPassport
status: draft
updated: 2026-10-29
---

# FoxPassport

## Overview

- **Purpose:** An event-booking marketplace (Fox Passport Republic). Citizens book Events,
  and the Assets and Services attached to them, which EventFoxers assemble from inventory
  supplied by VenueFoxers, GearFoxers, ServiceFoxers, and PerformerFoxers.
- **Main features** (from the app's `PRODUCT.md` and the API's modules):
  - Public browsing without an account: packages, events, venues on a map, Foxer search,
    and role pages (`/earn/<role>`). An account is asked for only at booking.
  - Booking an assembled package (an Event Template: venue, gear, crew) and paying with
    Stripe.
  - QR check-in at the door; each attended event adds a stamp to the Citizen's digital
    FoxPassport (stamps, badges, levels).
  - Supply side: Foxers apply (ID-checked and reviewed by the team), list venues, gear,
    talent, or performances once, and Event Foxers assemble them into packages. Providers
    are paid out through Stripe Connect.
  - Reviews, favorites and wishlists, messages, and realtime notifications.
  - Admin review, including the **Needs review** tab for events nobody checked in to.
  - A community layer ("Foxer Republic", beta) for signed-in users.
- **Intended users:** Citizens and the Foxer roles above. The canonical role vocabulary is
  the API's `CONTEXT.md`, which mirrors the `RoleType` / `SystemRole` enums in
  `prisma/schema/`; the schema wins when they disagree.
- **Goals and constraints** (from the app's `PRODUCT.md`):
  - Success: a Citizen goes from "I'm planning something" to a booked package without
    stitching suppliers together, and a Foxer gets booked without selling.
  - Principles: show the assembled night, not a catalogue of parts; booking and
    supplying get equal weight; browse first, account later; honest by default.
  - Never fabricate testimonials, customer names, press, partner logos, or booking and
    revenue numbers. A placeholder is allowed only when visibly labelled as an example
    and not bookable.
  - Light and dark themes; respect `prefers-reduced-motion`.

## Technology stack

Implemented technologies are taken from each repository's dependencies.

| Layer | Implemented | Planned or evaluated |
|---|---|---|
| Frontend (web) | Next.js 16, React 19, Tailwind CSS 4, TypeScript; TanStack Query, Zustand; Mapbox and Cesium maps | |
| Frontend (mobile) | Flutter, Riverpod, go_router, fpdart, Dio | |
| Backend | Node.js, Express 4, TypeScript; Socket.io (realtime) | |
| Database | PostgreSQL via Prisma 7 (schema split by domain in `prisma/schema/`) | |
| Cache and queues | Redis; AWS SQS (`src/infrastructure/queue/`) | |
| Storage and mail | AWS S3 presigned uploads, optionally behind CloudFront; Resend and Nodemailer | Static images to S3/CloudFront (open item) |
| Infrastructure | Docker images in Amazon ECR, deployed through AWS SSM to one shared dev EC2 instance (ap-southeast-1), on pushes to `main` (API and web `deploy-dev.yml`). CI on every repository; an API health-check workflow | Production deployment: Pending |
| Authentication | Better Auth (API, web, mobile); the custom JWT system was removed on 21 Oct 2026 | Native Google/Facebook sign-in on a device |
| Payments | Stripe, with Stripe Connect payouts (API, web; `flutter_stripe` on mobile) | |
| AI services | None in use. The API configures the OpenAI SDK (`src/config/openai.config.ts`), but nothing calls it as of 28 Oct 2026 | |

The web app still contains Supabase client helpers (`src/shared/lib/supabase.ts` and
`server/supabase.ts`), but they are dead code (see the
[web app's notes](repositories/fox-passport-republic-app/README.md#quirks-and-gotchas)).

## Repositories

| Repository | URL | Responsibility | Depends on |
|---|---|---|---|
| [`fox-passport-republic-api`](repositories/fox-passport-republic-api/README.md) | https://github.com/FORHU/fox-passport-republic-api | Backend API and database schema | |
| [`fox-passport-republic-app`](repositories/fox-passport-republic-app/README.md) | https://github.com/FORHU/fox-passport-republic-app | Web application | API |
| [`fox-passport-republic-mobile`](repositories/fox-passport-republic-mobile/README.md) | https://github.com/FORHU/fox-passport-republic-mobile | Mobile application (Flutter) | API |

Each repository's folder holds its setup, commands, branch rules, quirks, and its own tasks;
work spanning several repositories stays in this folder's `tasks/`.

## Issue tracking

The GitHub Project board where this project's issues are tracked, used by `/create-issue`,
`/start-task`, and checkpoints.

- **Board:** `FORHU` project `29` ("FoxPassport"), https://github.com/orgs/FORHU/projects/29. Linked to all three repositories.
- **Status mapping** (the board's own option names): planned → `To-Do`; in progress → `In progress`; done → `Dev - Done`. `Backlog`, `To QA`, `Rejected`, and `QA Verified` are set by people, not agents.
- **Default repository for new issues:** the repository the work belongs to (`fox-passport-republic-api`, `-app`, or `-mobile`)
- **Per-repository boards:** none open. Each repository also has an older per-repository board (`Foxpassport-api` #19, `Foxpassport-app` #18, `Foxpassport-Mobile` #28), all closed and not used.

## Architecture summary

- **The API is the only authority.** It owns the data, sign-in sessions, permissions,
  money (Stripe and Connect payouts), mail, and file uploads, all under `/api/v1` (port
  6002). Inside it, requests go routes → controller → service → repository → Prisma,
  with one folder per domain in `src/modules/` (ADR 0004).
- **Web** (port 6001): server components call the API directly; the browser calls the
  web app's own `/api/proxy/*` route, which forwards the Better Auth session cookie to
  the API, so the browser never talks to the API for authenticated work.
- **Mobile:** calls the API directly (`BASE_URL`, `/api/v1`) with the Better Auth
  session token as a bearer token; it doesn't use the web proxy.
- **Realtime:** Socket.io pushes events (one private room per user); clients refetch
  through their normal API path, so the socket carries no data of its own. Without
  Redis no socket ticket can be issued and the web app falls back to polling.
- **Background work:** scheduled jobs (for example the daily 01:00 unattended-event
  check, ADR 0006) and an SQS queue.

**Outdated sources:** the web app's `docs/ARCHITECTURE.md` (auth section) and the API's
`README.md` (Auth model, `ACCESS_TOKEN_SECRET` / `REFRESH_TOKEN_SECRET`) still describe the
JWT cookies (`fox_token`) removed on 21 Oct 2026. The API's
`docs/BETTER-AUTH-CONSOLIDATION.md` is current: phases 1, 2, and 4 are done; still open
are the sign-in pass on dev with real Google and Facebook accounts (Facebook failed live
on 20 Oct), native social sign-in on a device (the mobile app ID is still
`com.example.flutter_template`), and the mobile release.

## Constraints and conventions

- **Branching (all three repositories):** `main` is production and `staging` is the
  integration branch. Task branches start from the latest `staging`, and pull requests
  target `staging`. `staging` is merged into `main` only when the team decides to deliver.
  The repository owner or team lead approves completed tasks. Details are in each
  repository's `AGENTS.md`.
- **Deployments:** the API and web `deploy-dev.yml` workflows deploy the dev environment
  on pushes to `main` (checked 28 Oct 2026), so delivering `staging` into `main` is a
  deployment decision. Each repository's `AGENTS.md` also warns that merges can deploy;
  check `.github/workflows/` before merging.
- **Domain language:** the API's `CONTEXT.md` is the source of truth; the web app keeps a
  copy.
- **Cross-repository work:** a feature or fix spanning several repositories uses the same
  branch name in each one.
- **Commit messages:** conventional commits, such as `feat(...)`, `fix(...)`, `perf(...)`.
- **Authentication and caching:** Better Auth is the only authentication system; no custom
  JWT logic. Public catalog data may be cached, while authenticated flows (profiles,
  bookings, payments, checkout) stay dynamic. Details are in each repository's `AGENTS.md`.

## Team

Everyone who works on this project, added by their agent the first time they start a session
here. The GitHub login is what `created_by`, `updated_by`, and `owner` use.

| GitHub login | Name | Role | Since |
|---|---|---|---|
| eyyannnn | Ian Julius Visperas | Developer | 2026-10-29 |

## Related references

- Tasks: [open items](tasks/open-items.md)
- Daily reports: [2026-10-28](report_summary/2026-10-28.md)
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
