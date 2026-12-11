---
title: fox-passport-republic-partners-app
status: active     # active | archived
updated: 2026-12-11
created_by: rmValdez
updated_by: [Luwijiiiiiiii, rmValdez]
---

# fox-passport-republic-partners-app

The planned workspace where Investors (Partner Foxers) and Providers apply and manage their
work, on its own domain. Work spanning this app and the API, web app or mobile app is
documented at the [project level](../../README.md).

## Role

- **URL:** https://github.com/FORHU/fox-passport-republic-partners-app (renamed from `fox-passport-republic-invest-app` by rmValdez, 2026-11-27)
- **Responsibility:** a monolith (its own pages and server) for the Investor and Provider
  workspace: applying, then managing listings, package applications, proposals and
  investments (decided by rmValdez, 2026-11-27: full workspace, tracked in this project).
- **Depends on:** `fox-passport-republic-api` for every shared record (accounts through Better
  Auth, roles, listings, bookings, investments, payouts); the app owns only its own content
  (option A, confirmed 2026-11-27). Role model: [partners-role-model.md](../../requirements/partners-role-model.md).

## Setup and commands

Set up from the `next-betterAuth-template-v1` template (PR #7, issue #2, merged to `staging`
2026-11-27); the second half of its `README.md` is still the template's guide. Before the
template, the repository had only README, LICENSE and a Node-style `.gitignore`. Stack: the
template's (Next.js 15, Tailwind 3); upgrade to Next 16 and Tailwind 4 Pending (#8).

From `package.json` (pnpm 9). Copy `.env.example` to `.env.local` before `pnpm dev`; `build`
needs `NEXT_PUBLIC_API_URL`. Other local ports: web app 6001, API 6002, Storybook 6006.

| Command | Does |
|---|---|
| `pnpm dev` | Dev server on port 6003 |
| `pnpm validate` | Architecture layer scan (`tools/validate-architecture.mjs`) |
| `pnpm lint`, `pnpm type-check` | ESLint, `tsc --noEmit` |
| `pnpm test` | Vitest |
| `pnpm test:e2e` | Playwright |
| `pnpm build` | `next build` |

## CI

`.github/workflows/ci.yml` runs on pushes and pull requests to `main` and `staging`:
install (frozen lockfile), `type-check`, `lint`, `validate`, `test`, `build`. The repo also
has `deploy-ecr.yml` and `preview.yml`. Test counts and deploy targets: `Pending`.

## Branch and pull request rules

- The repository's `AGENTS.md` (added with the template, PR #7) governs code and tests and
  names the API as the authority for sign-in and roles; it has no `CLAUDE.md`. Task branches
  start from `staging`, pull requests target `staging`, `main` is updated only when the team
  delivers.
- `staging` created from `main` (`de3a793`) by rmValdez, 2026-11-27.
- **PR mode:** `auto` (visibility: `ready`; inherits from the project README)

## Quirks and gotchas

- Sign-in across domains (2026-11-27): the API's Better Auth trusts only `CORS_ORIGINS`, so
  the new domain must be added there; Google and Facebook need its redirect URLs. A
  subdomain of `foxpassport.com` can share the login cookie; a separate domain needs the
  app's server to hold the session as a bearer token, as the web app's proxy does.

## Where its own docs live

Pending (only `README.md` so far).

## Current state

- Default branch `main`; integration branch `staging`. Private. Linked to board `FORHU`
  project 29 (2026-11-27). [PR #7](https://github.com/FORHU/fox-passport-republic-partners-app/pull/7) (template set-up, #2) merged to `staging`.
- **On a new machine:** copy the git-ignored `.env.local` (from `.env.example`) before `pnpm dev`; never commit it.
- **11 Dec 2026:** [PR #11](https://github.com/FORHU/fox-passport-republic-partners-app/pull/11) (Next 16, Tailwind 4, Storybook 9; issue #8) open into `staging`, waiting for review; the local clone is on its branch `chore/next-16-tailwind-4`, pushed, clean.
- Domain `republicevents.com` (separate from `foxpassport.com`, so sign-in goes through the app's server). Open: hosting and staging address (#9); Next 16 upgrade (#8).

## Tasks

- Open tasks in this repository's `tasks/<github-username>/`; tasks spanning several
  repositories are in the project's `tasks/<github-username>/`.
