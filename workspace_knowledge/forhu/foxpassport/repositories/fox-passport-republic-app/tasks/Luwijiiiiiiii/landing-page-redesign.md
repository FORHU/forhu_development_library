---
title: Landing page redesign (global)
status: done
updated: 2026-12-04
created_by: Luwijiiiiiiii
updated_by: [Luwijiiiiiiii]
owner: Luwijiiiiiiii
---

# Landing page redesign (global)

## Status and resume point

- **State:** done (PR app#461 merged into `staging` by the owner, 2026-12-04 03:46 UTC). Hidden blocks (D4) stay hidden until the team supplies the facts.
- **Done so far:** plan written from the mockup canvas (claude.ai artifact `Uai8uQgUttfas1bonGhW6K`) and decisions taken: keep the app's theme, fonts and colours; keep the current hero unchanged; For businesses at `/earn`; no waitlist; unconfirmed facts hidden; proceed without a ticket (Luwijiiiiiiii, 2026-12-03). Implemented on `feat/landing-redesign`: proof strip, kinds of event with from-prices, live cities, three steps, comparison, trust, business teaser, FAQ, new closing card, `/earn` page, header/footer links, sitemap, global footer copy, DESIGN.md; tests added and updated (Luwijiiiiiiii, 2026-12-03). Final local checks 2026-12-03 (after /how-it-works): lint pass (0 errors, no warnings in touched files), validate pass, type-check pass, build pass, tests 1477/1478 pass (same unrelated `permissions.test.ts`); CI on app#461: Lint, Build & Test pass. Earlier local checks 2026-12-03: lint pass (0 errors; no warnings in touched files), validate pass, type-check pass, build pass, tests 1472/1473 pass; the 1 failure is `permissions.test.ts` comparing against the local API clone on `feat/527` (skipped in CI, where the API is absent), unrelated. `/code-reviewer`: pass, no blockers (Luwijiiiiiiii, 2026-12-03).
- **Next steps:** 1. When the team supplies the D4 facts, show the hidden blocks in a new branch (new task). 2. If QA files an issue for this work, handle it on a new branch.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` ([library PR #191](https://github.com/FORHU/forhu_development_library/pull/191) to `staging`, left for the owner); `fox-passport-republic-app`: `feat/landing-redesign` (commit `24ba99b7`, from `origin/staging` `a49f90ce`; staging since moved to `40f09cb7` with no overlapping files), PR [app#461](https://github.com/FORHU/fox-passport-republic-app/pull/461)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** none. QA creates issues; add `Closes #<n>` to the PR if one is created.
- **Blockers and open questions:** facts for hidden blocks (deliverables.md D4): booker payment methods, guarantee name and terms, cancellation default, support channels and hours, commission, review time, payout timing.
- **Last verified:** 2026-12-04 (app#461 MERGED into `staging`)

## Objective

Rebuild the public landing around a first-time booker's questions, following the mockup's structure, and add a For businesses page. FoxPassport launches globally, so none of the mockup's Philippine content (pesos, GCash/Maya, PH cities, PH-only documents) ships.

## Affected repositories

- `fox-passport-republic-app`: landing page sections, `/earn` and `/how-it-works` pages, header, footer, sitemap, DESIGN.md.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-12-03-landing-page-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-12-03-landing-page-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-12-03-landing-page-redesign/diagrams.md)

## Requirements

- **In scope:** home sections and order; `/earn`; `/how-it-works` (user's request, 2026-12-03); header ("Find events", "How it works", "For businesses", "Help"); footer and role-docs links to `/earn`; shared footer copy made global; sitemap.
- **Out of scope:** the hero (kept as is by decision); waitlist; "Real nights" reviews; blocks needing unconfirmed facts.
- **Extra scope for QA:** the shared `LandingFooter` (used on `/earn/<role>`) no longer says "in the Philippines"; the "← All roles" link on role pages now opens `/earn`; the floor plan's anchor is `#zones` (`#how-it-works` is now the three steps); event sheets are all the same size (no lead sheet) and their place cell shows the city only, with the full place on hover (user's request, 2026-12-03); the floor plan now sits inside How it works under the sub-head "What's in every package" (its own "Everything on the plan is bookable" heading and the General notes are gone, the drafting grid shows only inside the plan's walls; user chose option A, 2026-12-03); "See all events" is drawn as the next (sixth) event's sheet with a darkened photo, a "N more" count and a lime "See all" bar, falling back to the lime card with five or fewer events or examples; every sheet's price and Book bar line up along a row when names wrap, and a one-line name is centred in its row (user's requests, 2026-12-03); How it works is now its own page, `/how-it-works` (six detailed steps, the floor plan moved there from home, who does what, how prices work, a booking FAQ), the header tab and a new footer link open it, the home page keeps three short steps with a link, and the page repeats the booking page's payment wording (held until arrival is confirmed on event day; user chose to include it, 2026-12-03).

## Acceptance criteria

See [deliverables.md section 3](../../deliverables/Luwijiiiiiiii/2026-12-03-landing-page-redesign/deliverables.md#3-acceptance-criteria).

## Testing requirements

Mirror `ci.yml`: `pnpm lint`, `pnpm validate`, `pnpm build`, `pnpm test --run` (uppercase `C:` path). New tests in `src/__tests__/landing/homeSections.test.tsx`.

## Dependencies and open questions

Currency for prices follows `<Money>` (viewer's chosen currency); the booking payment-total currency is still Pending in eyyannnn's task.
