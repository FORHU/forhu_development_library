---
title: mirror-app-v2
status: active     # active | archived
updated: 2026-12-16
created_by: rmValdez   # who created this document
updated_by: []                  # everyone who changed it after it was created; add yourself, never remove anyone
---

# mirror-app-v2

## Role

- **URL:** https://github.com/FORHU/mirror-app-v2 (also in the project README's Repositories table)
- **Responsibility:** The Mirror display app (Next.js 16, App Router). It requests a Pairing Session, shows it as a QR code, and shows the session state (waiting to scan, waiting to log in, authenticated) as it arrives over Socket.IO.
- **Depends on:** `mirror-api-v2`, through `NEXT_PUBLIC_API_URL` (REST) and `NEXT_PUBLIC_SOCKET_URL` (Socket.IO).

## Setup and commands

From `package.json` (package manager: npm, `package-lock.json`):

- Install: `npm install`
- Dev server: `npm run dev` (http://localhost:3000)
- Build: `npm run build`; start: `npm start`
- Lint: `npm run lint` (ESLint 9, `eslint-config-next`)
- Test: none defined
- Environment: `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_SOCKET_URL`. Pending: whether a `.env.example` exists.

## Branch and pull request rules

`AGENTS.md` (which `CLAUDE.md` imports) contains only the Next.js agent rule, and no branch rules.

- **Base branch:** `main` (branches: `main`, `feat/architecture-and-ui-ux`). There is no `staging`. Pending: the decision on staging-first (see the project README).
- **PR mode:** `auto` (visibility: `ready`; inherits from project README unless overridden via `/configure-pr`)
- **CI:** none (`N/A (no CI)`)

## Quirks and gotchas

- `AGENTS.md`: "This is NOT the Next.js you know". Next.js 16 has breaking changes, so read the relevant guide in `node_modules/next/dist/docs/` before writing code, and heed deprecation notices.
- `README.md` is the default create-next-app boilerplate.

## Where its own docs live

- Instructions: `AGENTS.md`
- Folders: `app/`, `components/`, `hooks/`, `lib/`, `services/`, `constants/`, `types/`
- Architecture/decisions: none in the repository. The domain language is in `mirror-api-v2/CONTEXT.md`.

## Current state

- Default branch `main`. As of 2026-12-16 the latest merge is PR #1 (`feat/architecture-and-ui-ux`, glass UI), and there are no open PRs.

## Tasks

- Open tasks in this repository's `tasks/<github-username>/`; tasks spanning several
  repositories are in the project's `tasks/<github-username>/`.
