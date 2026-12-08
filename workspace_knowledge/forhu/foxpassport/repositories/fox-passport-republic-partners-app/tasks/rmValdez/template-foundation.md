---
title: Set up the partners app from the Better Auth template
status: archived     # active until State is done, then archived
updated: 2026-12-08
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez     # taken back from Luwijiiiiiiii, 2026-12-08
---

# Set up the partners app from the Better Auth template

## Status and resume point

- **State:** done (2026-11-27): template set-up merged to `staging` (partners-app#7, #2 closed) and role model docs merged (api#534, #533 closed), both merged by rmValdez; library handover merged (library#184). Ownership of epic #1 returned to `rmValdez` on 2026-12-08; active work continues in [partners-app-epic.md](partners-app-epic.md).
- **Handover:** the Partners app is Luwijiiiiiiii's from 2026-11-27 (rmValdez's decision); epic #1, #3–#6, #8, #9 and api#532 are assigned to them. Read first: epic #1's "How to continue" table, [requirements/partners-role-model.md](../../../../requirements/partners-role-model.md), the [plan](../../../../deliverables/rmValdez/2026-11-27-partners-app-foundation/deliverables.md), the repo's `AGENTS.md`. Announcement: [library update](../../../../../../../library_updates/2026-11-27-partners-app-handed-to-luwijiiiiiiii.md). To keep records in your own folder, create yours in `tasks/Luwijiiiiiiii/` and mark this one `deprecated`.
- **Done so far:**
  - Repository created as `fox-passport-republic-invest-app`, renamed `fox-passport-republic-partners-app`; `staging` created from `main` `de3a793`; linked to board 29; epic partners-app#1 and #2–#6, api#532 created (rmValdez, 2026-11-27).
  - Template `next-betterAuth-template-v1` (`6e02185`, tracked files only) copied on `feat/template-foundation`; FORHU `LICENSE` kept; package renamed; `.env.example` points at the FoxPassport API (`localhost:6002`, staging `dev.foxpassport.com`); `AGENTS.md` retitled, auth authority set to the FoxPassport API, staging-first branching added, template roles marked for #4 (rmValdez, 2026-11-27).
  - Checks: `pnpm validate` pass; `lint` 0 errors (2 template warnings in `lint-staged.config.mjs`); `type-check` pass; `test` 4 files / 22 tests pass; `build` pass with `NEXT_PUBLIC_API_URL` set (rmValdez, 2026-11-27).
  - Dev and start port moved from the template's 4010 to 6003, next to the web app (6001) and API (6002); `next.config.ts`, Playwright and `.env.example` follow. Five checks pass again after reinstalling `node_modules` (the folder rename broke pnpm's links) (rmValdez, 2026-11-27).
  - Role model Option B approved: Investor shown under Provider, stays its own role. Recorded in [requirements/partners-role-model.md](../../../../requirements/partners-role-model.md), API `CONTEXT.md` and ADR 0012 on `docs/partners-role-model` (api#533); partners-app #4 and #5 scoped to it (rmValdez, 2026-11-27).
  - Before committing: CI moved from `main`/`develop` to `main`/`staging` (otherwise no checks on PRs to `staging`); the repo's cache ignores restored; README opens with a Republic Events intro. Five checks pass on the committed tree. Committed `569f1be`, [PR #7](https://github.com/FORHU/fox-passport-republic-partners-app/pull/7) to `staging` (Closes #2) (rmValdez, 2026-11-27).
  - API docs committed `b33e8c9` on `docs/partners-role-model`, [PR api#534](https://github.com/FORHU/fox-passport-republic-api/pull/534) to `staging` (Closes #533); docs only, no local checks run (rmValdez, 2026-11-27).
  - Upgrade split out of #2 into #8; staging deploy and domain in #9; epic #1 carries a "How to continue" table (order and dependencies) so another developer can pick up any issue (rmValdez, 2026-11-27).
- **Next steps:**
  1. Luwijiiiiiiii: `/resume`, read the handover above, clone `fox-passport-republic-partners-app` (URL in the project README), `pnpm install`, copy `.env.example` to `.env.local`.
  2. Done: PR #7 and api#534 merged to `staging` 2026-11-27 (rmValdez); #2 and api#533 closed, board `Merged at staging`.
  3. Next issues, in order: #8 (Next 16 + Tailwind 4) and #9 (staging deploy, `republicevents.com`), then api#532, #3, #4, #5, #6 (table in epic #1).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace` (`f081cb4`, synced into `staging` by the library's `sync-workspace-knowledge` workflow as `a708315`; no library PR needed); `fox-passport-republic-partners-app`: `feat/template-foundation` (`569f1be`, PR #7 merged to `staging`); `fox-passport-republic-api`: `docs/partners-role-model` (`b33e8c9`, PR #534 merged to `staging`).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-partners-app#2` (https://github.com/FORHU/fox-passport-republic-partners-app/issues/2) and `fox-passport-republic-api#533` closed (merged to staging), board `Merged at staging`; epic #1 `In progress`; #3–#6, #8, #9, api#532 `To-Do`, assigned to Luwijiiiiiiii.
- **Blockers and open questions:** none. One API, one database, one Better Auth confirmed (2026-11-27).
- **Last verified:** 2026-11-27

## Objective

Get the Republic Events partners app (`republicevents.com`) running from the team's Better
Auth template, pointed at the FoxPassport API, ready for sign-in, roles and applications.

## Affected repositories

- `fox-passport-republic-partners-app`: receives the template.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-11-27-partners-app-foundation/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-11-27-partners-app-foundation/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-11-27-partners-app-foundation/diagrams.md)

## Requirements

- **In scope:** template files, names, environment example, `AGENTS.md`, passing checks.
- **Out of scope:** session proxy (#3), FoxPassport roles (#4), applications (#5), workspaces (#6), API configuration (api#532).
