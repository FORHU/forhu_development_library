---
title: Mirror
status: draft
updated: 2026-12-16
created_by: rmValdez   # who created this document
updated_by: []                  # everyone who changed it after it was created; add yourself, never remove anyone
---

# Mirror

This README serves as the Layer 2 routing document (target budget: 300–800 tokens).
Keep repository links, issue tracking, and current status concise. Link to dedicated
specifications (e.g. `architecture.md`, `requirements/`) for comprehensive documentation.

## Overview

- **Purpose:** A Mirror display application that a user stands in front of. The user pairs it with their phone (the Companion) by scanning a QR code and logs in. Pending: the full product scope beyond login and pairing.
- **Main features:** QR-based pairing between the Mirror and the Companion, kept in sync in real time over Socket.IO; passwordless manual login (email + username); profile setup. Garment, outfit, and cosmetic data models are in progress (see `mirror-api-v2` branches). Pending: the rest.
- **Intended users:** Pending
- **Goals and constraints:** Pending

## Technology stack

Use verified information. Mark uncertain items as Pending. Planned items are never described as
existing functionality.

| Layer | Implemented | Planned or evaluated |
|---|---|---|
| Frontend | Next.js 16.2, React 19.2, Tailwind CSS 4, axios, socket.io-client, react-qr-code (`mirror-app-v2`) | Flutter for Android, iOS, and mobile web (`mirror-app-v3`, not scaffolded yet) |
| Backend | Node.js, TypeScript, Express 4, Socket.IO 4 (`mirror-api-v2`) | Pending |
| Database | PostgreSQL via Prisma 7 (`@prisma/adapter-pg`), Redis client | Pending |
| Infrastructure | Dockerfile + docker-compose (`mirror-api-v2`); AWS S3 presigned uploads | Pending |
| Authentication | Passwordless manual login + JWT ([ADR 0001](https://github.com/FORHU/mirror-api-v2/blob/main/docs/adr/0001-passwordless-manual-login.md)) | OAuth providers on `User_Auth` |
| AI services | `openai` SDK is a dependency of `mirror-api-v2`; Pending: what it is used for | Pending |

## Repositories

This table is the project's repository registry. One row per repository; register only
verified names and URLs. Clones live in `active_workspace/<repository>/`.

| Repository | URL | Responsibility | Depends on |
|---|---|---|---|
| [`mirror-api-v2`](repositories/mirror-api-v2/README.md) | https://github.com/FORHU/mirror-api-v2 | Backend REST + Socket.IO API, Prisma/PostgreSQL schema, pairing and auth | |
| [`mirror-app-v2`](repositories/mirror-app-v2/README.md) | https://github.com/FORHU/mirror-app-v2 | Next.js 16 Mirror display app (shows the pairing QR code and session state) | API |
| [`mirror-app-v3`](repositories/mirror-app-v3/README.md) | https://github.com/FORHU/mirror-app-v3 | Flutter app (mobile + mobile web), new; scope starts with the cosmetics feature (plan in progress) | API |

Not registered (selected out by the developer): `mirror-admin-v2`, `mirror-companion-v2`, and the v1 repositories (`mirror-app`, `mirror-api`, `mirror-admin`, `ai-smart-mirror`).

## Issue tracking

- **Board:** `FORHU` project `43` ("mirror-app-v3"), https://github.com/orgs/FORHU/projects/43. Mirror-only (developer, 2026-12-16). Linked repository: `mirror-app-v3`. The 42 FoxPassport issues it was created with were removed from this board, and `fox-passport-republic-api` was unlinked on 2026-12-16; the issues themselves were not changed.
- **Planned:** a new Mirror v3 backend API repository, created soon, joins this board. Register it with `/add-project` (Repositories table) and link it to board 43 once it exists. Pending: the repository name and URL.
- **Status mapping** (the board's own option names): planned → `Backlog`; in progress → `In progress`; done → `Done`. `Ready` and `In review` are set by people, not agents.
- **Default repository for new issues:** the repository the work belongs to (`mirror-app-v3` for the Flutter app)

## Architecture summary

The Mirror (`mirror-app-v2`) asks `mirror-api-v2` to create a short-lived Pairing Session and shows it as a QR code. The Companion phone app scans the code and logs in. The API then authorizes the session (`CREATED -> SCANNED -> AUTHORIZED`), and the Mirror receives each state change over Socket.IO. The domain language is in [`mirror-api-v2/CONTEXT.md`](https://github.com/FORHU/mirror-api-v2/blob/main/CONTEXT.md) and the decisions are in its `docs/adr/`.

## Constraints and conventions

- **PR mode:** `auto` (visibility: `ready`). When a task is verified `done`, `/checkpoint` opens its code PR automatically. Can be overridden per repository or per feature/issue task via `/configure-pr`.
- **Branches:** Both repositories have only `main`, and there is no `staging` branch yet. Past PRs merged straight into `main`. Pending: whether to create `staging` (the library's staging-first rule) or to target `main`. Confirm before the first PR.
- **CI:** No `.github/workflows/` in either repository, so the CI gate is `N/A (no CI)`.

## Team

| GitHub login | Name | Role | Since |
|---|---|---|---|
| rmValdez | Reign Mark Valdez | Full-stack developer | 2026-12-16 |

## Related references

- Decisions: `mirror-api-v2/docs/adr/` (in the code repository)

## Current status

- **Status:** active
- **Blockers:** None known
- **Current priorities:** finish the `mirror-app-v3` Flutter scaffold ([task](repositories/mirror-app-v3/tasks/rmValdez/scaffold-from-template.md)); plan the cosmetics feature for v3
