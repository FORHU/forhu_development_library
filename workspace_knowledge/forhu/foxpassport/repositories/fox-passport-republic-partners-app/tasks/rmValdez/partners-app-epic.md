---
title: Partners app (Republic Events) foundation & portal build (partners-app#1)
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Partners app (Republic Events) foundation & portal build (partners-app#1)

## Status and resume point

- **State:** in progress, building paused (owner, 2026-12-10: "we won't start on the partners yet, we need to make a plan"). `#8` is in review in PR #11; the plan is in [deliverables.md, "Plan as of 2026-12-10"](../../../../deliverables/rmValdez/2026-11-27-partners-app-foundation/deliverables.md).
- **Done so far:**
  - Template foundation ([partners-app#7](https://github.com/FORHU/fox-passport-republic-partners-app/pull/7), closes `#2`) and role model docs ([api#534](https://github.com/FORHU/fox-passport-republic-api/pull/534), closes `#533`) merged to `staging` 2026-11-27. See [template-foundation.md](template-foundation.md). (rmValdez, 2026-11-27)
  - Ownership of epic `#1` and remaining issues (`#8`, `#9`, `api#532`, `#3`–`#6`) taken over from `Luwijiiiiiiii` by `rmValdez`. (rmValdez, 2026-12-08)
  - Clone set up on DESKTOP-RSF6OLI (`pnpm install`, `.env.local` copied from `.env.example`: local URLs only, gitignored). Epic `#1`, `#3`–`#6`, `#8`, `#9` and `api#532` assigned to `rmValdez`; `#8` board `In progress` (rmValdez, 2026-12-10).
  - `#8` on `chore/next-16-tailwind-4` from `origin/staging` `dfb01cf` (uncommitted). Baseline on `staging`: validate, lint (0 errors, 2 warnings in `commitlint`/`lint-staged` configs), type-check, test (4 files / 22) and build all passed once `.env.local` existed (without it, the prerender stops on the env check). Changes: Tailwind 4 through `@tailwindcss/upgrade` (config moved into `globals.css` `@theme`, `@layer` classes became `@utility`, v3 border-colour compatibility kept, class renames `outline-hidden`, `shadow-xs`, `rounded-sm`, `bg-linear-to-*`, `bg-(--x)`; `autoprefixer` dropped, `@tailwindcss/postcss`); Next `^16.4.6` (resolves 16.5.1), `eslint-config-next` `16.0.10` as the web app, with the native flat config (`@eslint/eslintrc` removed; FAOS rules kept as they were); Storybook 8 → 9.1 (`@storybook/nextjs` 8 doesn't accept Next 16): essentials/interactions now built in, `addon-docs`, types from `@storybook/nextjs`, `eslint-plugin-storybook`; `src/middleware.ts` → `src/proxy.ts` (`export function proxy`); repo `AGENTS.md` versions updated (rmValdez, 2026-12-10).
  - Kept as it was, follow-up: `dark:` classes follow the OS setting (Tailwind default), while `next-themes` sets a `dark` class; only `StatusPill` uses `dark:`. `bg-opacity-80` on the dashboard nav does nothing, before and after (rmValdez, 2026-12-10).
  - `#8` finished. Storybook 9.1's webpack builder failed on Next 16.5 (`swc.isWasm is not a function`: Next made it a value), so it uses `@storybook/nextjs-vite` (adds `vite` ^7). react-hooks 7 (from `eslint-config-next` 16) rejected `setState` in an effect on the home page; `mounted` now comes from `useSyncExternalStore`. `.gitignore` gets `/storybook-static/` and `/test-results/`. Checks: validate, lint (0 errors, same 2 warnings), type-check, test 22/22, build (`ƒ Proxy (Middleware)` listed), `build-storybook`: all passed. `test:e2e` runs: 5 passed, 3 failed on old template expectations (title "Boilerplate 2026", "Get Started" as a button, a "View Specs" button: none on the home page; not touched here). Commits `524b842`, plus `06f0945`, which untracks the `test-results/` that `524b842` had picked up. [PR #11](https://github.com/FORHU/fox-passport-republic-partners-app/pull/11) to `staging` (`Closes #8`) (rmValdez, 2026-12-10).
- **Next steps:**
  1. `#8`: CI on PR #11 passed (1m9s); the owner reviews and merges; move `#8` to `Dev - Done` once merged. Follow-up issue if wanted: update the 3 stale e2e tests with the home page work.
  2. Owner works through the plan's Phase 0 (purpose, what lives where, roles and flows, ADR, issues) and hosting (#9, "decide later"). Owner-consent and funding-request screens: decided 2026-12-10 to keep them in the web app; they already exist there (Partnerships → Investments to Review, Funding Requests).
  3. Only after that, in the order of epic `#1`: `#9` (staging deploy & `republicevents.com`), `api#532` (trust `republicevents.com`), `#3` (sign-in through server), `#4` (FoxPassport roles), `#5` (applications), `#6` (workspaces).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-partners-app`: `chore/next-16-tailwind-4` (pushed, clean, PR #11).
- **PR mode:** `auto` (visibility: `ready`, from project README)
- **Issues:** `fox-passport-republic-partners-app#1` (https://github.com/FORHU/fox-passport-republic-partners-app/issues/1), `#3`–`#6`, `#8`, `#9`, and `fox-passport-republic-api#532`.
- **Blockers and open questions:** none (the 2026-12-08 GitHub HTTPS error no longer occurs).
- **Last verified:** 2026-12-10

## Objective

Build the Republic Events (`republicevents.com`) partner portal over the single FoxPassport API and Better Auth instance.

## Affected repositories

- `fox-passport-republic-partners-app`: Next.js portal (`#1`, `#3`–`#6`, `#8`, `#9`).
- `fox-passport-republic-api`: trust `republicevents.com` origin (`api#532`).

## Deliverables & Architecture Reference

- **Execution Plan:** [deliverables.md](../../../../deliverables/rmValdez/2026-11-27-partners-app-foundation/deliverables.md)
- **Requirements:** [partners-role-model.md](../../../../requirements/partners-role-model.md)
- **Prior Task Record:** [template-foundation.md](template-foundation.md)

## Requirements

- **In scope:** Issues `#8`, `#9`, `api#532`, `#3`–`#6` per epic `#1`.
- **Out of scope:** Collecting investment money, revenue-share limits, legal agreements.

## Acceptance criteria

All issues in epic `#1` merged to `staging`, verified against the FoxPassport API, and deployed to staging (`republicevents.com`).

## Testing requirements

`pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build` in `fox-passport-republic-partners-app`.
