---
title: fox-passport-republic-app
status: active
updated: 2026-12-11
---

# fox-passport-republic-app

The FoxPassport web app. Work spanning the web app and the API or mobile app is documented
at the [project level](../../README.md); this page holds only what is specific to the web app.

## Role

- **URL:** https://github.com/FORHU/fox-passport-republic-app
- **Responsibility:** the website (Next.js 16 App Router, React 19), port 6001. Rendering
  and the `/api/proxy/*` route that forwards the Better Auth session cookie to the API; it
  owns no data or permissions of its own.
- **Depends on:** `fox-passport-republic-api`.

## Setup and commands

From `package.json` and the repository's `AGENTS.md` (pnpm). Its `AGENTS.md` sets how many
checks a change needs: routing, caching, auth, or shared-library changes run all five.

| Command | Does |
|---|---|
| `pnpm dev` | Dev server on port 6001 |
| `pnpm validate` | Architecture layer scan (`tools/validate-architecture.mjs`) |
| `pnpm lint`, `pnpm type-check` | ESLint, `tsc --noEmit` |
| `pnpm test` | Vitest (71 files, 475 tests on 28 Oct 2026) |
| `pnpm build` | `next build --webpack` |

## Branch and pull request rules

From its `AGENTS.md`: task branches from the latest `staging`, pull requests into `staging`,
and the team lead approves. `staging` goes into `main` only when the team decides to
deliver, and a push to `main` deploys dev (`.github/workflows/deploy-dev.yml`). Items move
through the product's GitHub Project board.

## Quirks and gotchas

- **`next dev` rewrites `AGENTS.md`.** It re-adds its "This is NOT the Next.js you know"
  block; removing it from a diff only re-creates the change, so commit it with the work.
- **Branch upstream.** A branch made with `git switch -c <name> origin/staging` tracks
  `origin/staging`, so a bare `git push` would target `staging`. Run
  `git branch --unset-upstream` and push with `git push -u origin <name>`.
- **Caching rules** (from `AGENTS.md`): public catalog data may be cached with tags
  (`revalidate` 60 or 300 s); booking, checkout, payments, profile, notifications, and
  dashboards stay dynamic.
- **Supabase** client helpers exist (`src/shared/lib/supabase.ts`, `server/supabase.ts`) but
  are dead code: a 26 Aug commit, "chore: remove dead Supabase integration", removes them,
  and it is on the branch below, not on `staging`.
- **Unmerged responsive work:** `chore/responsive-phase-0` (7 commits from 26 Aug: navbar
  dead zone at 640–767 px, touch-reachable hover controls, pointer-type guards, `/host/stripe-*`
  redirect shims, dead Supabase removal, Phase 0 notes) existed only in a local clone and was
  pushed to GitHub as a backup on 28 Oct 2026. It is 2 months behind `staging`; whether to
  rebuild it as a pull request is the team's call.

## Where its own docs live

See the project README's [Where the docs live](../../README.md#where-the-docs-live) table.
The team's main open-work list is `docs/NEXT.md` (§2 verification, §3 decisions). Outdated:
the auth section of `docs/ARCHITECTURE.md` (describes the `fox_token` cookies removed
21 Oct 2026).

## On a new machine

- **Env file is git-ignored:** copy `.env` (from `.env.example`; `NEXT_PUBLIC_API_URL`,
  `NEXT_PUBLIC_MAPBOX_TOKEN` and the rest) into the clone and into every new worktree, or
  `pnpm build` fails. Never commit it.
- **Run Vitest from an uppercase `C:\` path** (Windows): from `c:\...` React loads twice
  ("Invalid hook call") and component tests fail.
- **Permissions test reads the API:** `src/__tests__/data/permissions.test.ts` compares with
  `../fox-passport-republic-api/src/types/permissions.ts`. If that clone isn't on current
  `staging`, set `API_REPO_DIR` to a folder holding the API's `staging` copy.
- **CI runs only on pull requests into `main` or `staging`** (`ci.yml`): a PR stacked on a
  feature branch gets no checks until it targets `staging`. Merge the base first, then open
  the stacked PR against `staging`; a PR merged into a feature branch never reaches `staging`.
- `middlewareSecrets.test.ts` ("no source file anywhere reads it") can time out under the full
  suite (5 s limit); it passes alone.
- Dev site: `deploy-dev.yml` builds from `main` (or `workflow_dispatch`) with secrets from
  the GitHub `dev` environment, including `NEXT_PUBLIC_MAPBOX_TOKEN`.

## Current state

- **11 Dec 2026:** `staging` at `78de136a`, 35 commits ahead of `main` (`main` has 15 of its
  own: release merges). Merged today: package builder contents (#540), booking dates (#542),
  admin review fields (#543). Release PR app#535 (`staging` to `main`) is open and also
  carries 7 commits by Ian (eyyannnn): confirm with him before merging.
- **Local clone:** on `fix/clear-location-filter` (old, merged, clean). New work uses
  worktrees `active_workspace/_wt-*` from `origin/staging`.

## Tasks

- None of its own yet. The app fix and cross-repository work are in
  [open items](../../tasks/open-items.md).
- Daily reports: in the project's [report_summary/](../../report_summary/rmValdez/2026-10-28.md) (reports are kept at the project level).
