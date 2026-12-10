---
title: Republic XP and level violet
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Republic XP and level violet

## Status and resume point

- **State:** done (merged into `staging`: `library#87` (2026-11-03), `app#211` (2026-11-03); archived by rmValdez, 2026-12-10)
- **Done so far:** issue #210 created and set to In progress; `--xp` / `--xp-tint` tokens added; composer "+15 XP" tile, ComposePostBox XP hint, avatar ring and L1 chip switched to violet; type-check, lint and the full test suite pass (As3l, 2026-11-03); a flat gold rating star was tried and reverted on request (As3l, 2026-11-03); then, on request, every bronze *mark* (rating stars, partner status, earned badges and stamps) moved to a metallic gold foil: `--gold-*` tokens, the `gold-foil`, `gold-foil-svg`, `gold-foil-fill` and `gold-foil-pill` utilities, and `GoldFoilDefs` in the root layout, applied across 20 components; #210 retitled to cover both; type-check, lint, validate and tests pass (As3l, 2026-11-03); on request, the avatar ring and L1 chip in `AuthorPassportPopover` were reverted to their `staging` styling (amber or lime ring, lime L1) and dropped from #210 (As3l, 2026-11-03); code review passed with no blockers; committed in two commits (`622755c3` badge colours, `0701b8f5` `ResourceCard.tsx` gated-venue opacity, included at the developer's request); PR #211 opened to `staging` and CI "Lint, Build & Test" passed (As3l, 2026-11-03)
- **Next steps:** team lead reviews and merges PR #211; a full manual light and dark browser pass is still to do
- **Working branches:** library: `docs/foxpassport-workspace` (pull request https://github.com/FORHU/forhu_development_library/pull/87, merged into `staging`); `fox-passport-republic-app`: `feat/republic-xp-violet` (pushed, PR https://github.com/FORHU/fox-passport-republic-app/pull/211), working tree clean
- **Issues:** `fox-passport-republic-app#210` (https://github.com/FORHU/fox-passport-republic-app/issues/210), board status `Dev - Done`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

In light mode `globals.css` maps amber/yellow/orange 300–500 to one bronze (`#8A5A00`), so XP, levels, partner status, ratings and stamps all look alike in the Republic feed. Give XP and levels their own violet, matching the developer's reference images (bolt and text `#6B3FD1`, neutral tile behind the bolt, L1 chip `#F1ECFD`). Colour proposal: https://claude.ai/artifact/QcUBqJzqELL1uATQfdMesw

## Affected repositories

- `fox-passport-republic-app`: tokens and the Republic components

## Requirements

- **In scope:** `--xp` / `--xp-tint` tokens (dark `#B9A3FF` / `rgb(185 163 255 / 0.14)`, light `#6B3FD1` / `#F1ECFD`) exposed as `text-xp`, `bg-xp-tint`, `ring-xp`, `border-xp/30`; `ComposePostTrigger` "+15 XP" (filled bolt in a `bg-white/10` tile); `ComposePostBox` "+15 XP for posting"; `AuthorPassportPopover` avatar ring/initial and L1 chip.
- **Also in scope (added 2026-11-03):** metallic gold for every bronze mark. Light-mode tokens: shadow `#6F4A0E`, deep `#9A6E1C`, base `#B8892E`, highlight `#E8CC7E`, text `#8A6416` (5.36:1 on white). The pill is a fixed metal bar with ink `#3A2706` (3.76:1 or better at the edges, 7.5:1 or better in the centre).
- **Out of scope:** warning and status amber (pending, approvals, Report menu items, admin, booking, toaster), reaction colours, Republic tab counters, depot-map shortcuts, and stars that aren't bronze today (lime, white, black, pink). The post-header badge icons are `text-green-400`, the developer's own edit.

## Acceptance criteria

- XP and level marks render violet in both themes; partner gold, star and Photo action unchanged.
- Text contrast ≥ 4.5:1 (`#6B3FD1` 6.45:1 on white, `#B9A3FF` 8.40:1 on `#14161B`).

## Testing requirements

Localized styling change: `pnpm type-check`, `pnpm lint` (changed files), `pnpm test`, and a visual check. `pnpm build` and `pnpm validate` skipped: no routing, caching or architecture impact.

## Implementation notes

- Stock `violet-*` classes can't be used: the `.light` block remaps `violet-300/400` to periwinkle `#3F45B0`.
- The avatar ring is violet for every author now (it shows level); partner status stays on the gold `Partner Foxer` pill.

## QA outcomes

- `pnpm type-check`: passed (2026-11-03)
- `pnpm exec eslint` on the three changed components: passed (2026-11-03)
- `pnpm test`: passed, 83 files / 592 tests (2026-11-03, re-run after the gold work)
- `pnpm validate`: passed (2026-11-03)
- The dev server (port 6001) CSS includes the `gold-foil*`, `text-gold`, `bg-gold-tint` and `border-gold-edge` utilities and both `--gold-text` values, and the page includes `#gold-foil` (2026-11-03)
- CI on PR #211 (`Lint, Build & Test`, which includes `next build`): passed (2026-11-03)
- Visual check: partial (developer screenshots); full light and dark pass pending

## Known limitations

None yet.

## Permanent documentation updated

None.
