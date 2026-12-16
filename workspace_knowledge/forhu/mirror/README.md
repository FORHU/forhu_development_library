---
title: Mirror
status: draft
updated: 2026-12-16
created_by: rmValdez   # who created this document
updated_by: [rmValdez]          # everyone who changed it after it was created; add yourself, never remove anyone
---

# Mirror

This README serves as the Layer 2 routing document (target budget: 300–800 tokens).
Keep repository links, issue tracking, and current status concise. Link to dedicated
specifications (e.g. `architecture.md`, `requirements/`) for comprehensive documentation.

## Overview

- **Purpose:** An interactive Mirror display concept, with a Companion phone app in the earlier version. Version 2 implements QR pairing; whether v3 keeps that model is Pending until planning.
- **Main features:** Version 2 has QR-based pairing over Socket.IO, passwordless manual login (email + username), and profile setup. Garment, outfit, and cosmetic data models are in progress in `mirror-api-v2`. Version 3 features are Pending until planning.
- **Intended users:** Pending
- **Goals and constraints:** Pending
- **v3 direction** (developer, 2026-12-16): `mirror-app-v3` is a new Flutter app with a **simple UI** for Android, iOS, and mobile web. Earlier versions (`mirror-app-v2`, `mirror-api-v2`, and v1) are references for ideas; v3 does not inherit their flows. Whether to reuse visual design from an earlier version is decided in v3 planning, before feature work starts. See [Open decisions for v3](#open-decisions-for-v3).

## Technology stack

Use verified information. Mark uncertain items as Pending. Planned items are never described as
existing functionality.

| Layer | Implemented | Planned or evaluated |
|---|---|---|
| Frontend | Next.js 16.2, React 19.2, Tailwind CSS 4, axios, socket.io-client, react-qr-code (`mirror-app-v2`) | Flutter for Android, iOS, and mobile web (`mirror-app-v3`, scaffold delivered; product features Pending) |
| Backend | Node.js, TypeScript, Express 4, Socket.IO 4 (`mirror-api-v2`) | Pending |
| Database | PostgreSQL via Prisma 7 (`@prisma/adapter-pg`), Redis client | Pending |
| Infrastructure | Dockerfile + docker-compose (`mirror-api-v2`); AWS S3 presigned uploads | Pending |
| Authentication | Passwordless manual login + JWT ([ADR 0001](https://github.com/FORHU/mirror-api-v2/blob/main/docs/adr/0001-passwordless-manual-login.md)) | v3 sign-in is Pending |
| AI services | `openai` SDK is a dependency of `mirror-api-v2`; Pending: what it is used for | Pending |

## Repositories

This table is the project's repository registry. One row per repository; register only
verified names and URLs. Clones live in `active_workspace/<repository>/`.

| Repository | URL | Responsibility | Depends on |
|---|---|---|---|
| [`mirror-api-v2`](repositories/mirror-api-v2/README.md) | https://github.com/FORHU/mirror-api-v2 | Backend REST + Socket.IO API, Prisma/PostgreSQL schema, pairing and auth | |
| [`mirror-app-v2`](repositories/mirror-app-v2/README.md) | https://github.com/FORHU/mirror-app-v2 | Next.js 16 Mirror display app (shows the pairing QR code and session state) | API |
| [`mirror-app-v3`](repositories/mirror-app-v3/README.md) | https://github.com/FORHU/mirror-app-v3 | New Flutter app (mobile + mobile web) with a simple UI; product scope and design are set by v3 planning. Older versions provide ideas only. | API |

Not registered (selected out by the developer): `mirror-admin-v2`, `mirror-companion-v2`, and the v1 repositories (`mirror-app`, `mirror-api`, `mirror-admin`, `ai-smart-mirror`).

## Issue tracking

- **Board:** `FORHU` project `43` ("mirror-app-v3"), https://github.com/orgs/FORHU/projects/43. Mirror-only (developer, 2026-12-16). Linked repository: `mirror-app-v3`. The 42 FoxPassport issues it was created with were removed from this board, and `fox-passport-republic-api` was unlinked on 2026-12-16; the issues themselves were not changed.
- **Planned:** v3 planning will decide whether a new Mirror API repository is needed and what it exposes. Register and link it to board 43 after that decision. Pending: repository name and URL.
- **Status mapping** (the board's own option names): planned → `Backlog`; in progress → `In progress`; done → `Done`. `Ready` and `In review` are set by people, not agents.
- **Default repository for new issues:** the repository the work belongs to (`mirror-app-v3` for the Flutter app)

## Architecture summary

Version 2 (`mirror-app-v2`) asks `mirror-api-v2` to create a short-lived Pairing Session and shows it as a QR code. The Companion phone app scans the code and logs in. The API then authorizes the session (`CREATED -> SCANNED -> AUTHORIZED`), and the Mirror receives each state change over Socket.IO. This documents v2 only; v3 does not inherit this flow by default. The domain language is in [`mirror-api-v2/CONTEXT.md`](https://github.com/FORHU/mirror-api-v2/blob/main/CONTEXT.md) and the decisions are in its `docs/adr/`.

## Constraints and conventions

- **PR mode:** `auto` (visibility: `ready`). When a task is verified `done`, `/checkpoint` opens its code PR automatically. Can be overridden per repository or per feature/issue task via `/configure-pr`.
- **Branches:** `mirror-app-v3` uses `staging` (task PRs) and `main` (delivery). `mirror-api-v2` and `mirror-app-v2` have only `main`; past PRs merged straight into it.
- **CI:** `mirror-app-v3` runs Flutter CI (format, analyze, isolation check, tests, web build; Flutter pinned to 3.44.2). `mirror-api-v2` and `mirror-app-v2` have no `.github/workflows/`, so their CI gate is `N/A (no CI)`.

## Open decisions for v3

To settle in v3 planning, before feature tasks start. Earlier analyses of v1/v2 are input, not requirements.

- **Design:** v3 will have a simple UI. Decide whether to reuse any visual elements from the older Mirror design or create a fresh look. Older screens and flows are not requirements. Pending.
- **Scope:** which features v3 has, and in what order. Older versions are sources of ideas only; no feature, including cosmetics, is committed. Pending.
- **Backend:** the v3 backend approach, whether a new Mirror API repository is needed, and what it exposes. Until then, `env/dev.example.json` points at `mirror-api-v2`. Pending.
- **Sign-in:** how users sign in to v3. The v2 QR pairing flow (`mirror-api-v2` ADR 0002) is a reference only; v3 may use a different flow. The template's email/password screens are placeholders. Pending.
- **Cosmetics specifics** (if it's in scope): who picks the products (rules, AI, or both), the skin-analysis service, sample/mock results, and how long face photos are kept. Pending.

## Team

| GitHub login | Name | Role | Since |
|---|---|---|---|
| rmValdez | Reign Mark Valdez | Full-stack developer | 2026-12-16 |

## Related references

- Decisions: `mirror-api-v2/docs/adr/` (in the code repository)

## Current status

- **Status:** active
- **Blockers:** None known
- **Current priorities:** 1) finish the Chrome mobile viewport check for the `mirror-app-v3` scaffold ([task](repositories/mirror-app-v3/tasks/rmValdez/scaffold-from-template.md)); 2) plan v3 using the [open decisions](#open-decisions-for-v3) before starting product features. The scaffold is already on `staging` and `main`.
