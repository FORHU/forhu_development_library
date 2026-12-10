---
title: Creator dashboard KPI card icons look disabled (app#301)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Creator dashboard KPI card icons look disabled (app#301)

## Status and resume point

- **State:** done (merged into `staging`: `app#331` (2026-11-17), `app#330` (2026-11-17); archived by rmValdez, 2026-12-10)
- **Done so far:** KPI icons changed from a 20%-opacity watermark to a full-colour icon in a tinted badge, and the Total Earnings icon changed to `payments`. Type-check, ESLint on the changed files, and `pnpm validate` pass. (As3l, 2026-11-17)
- **Done so far (cont.):** `/code-reviewer` passed. Committed `582d2662`, pushed, and opened stacked PR app#331 (https://github.com/FORHU/fox-passport-republic-app/pull/331) with base `fix/tin-country-format`. (As3l, 2026-11-17)
- **Next steps:** 1. Check visually in the browser as a host (light and dark themes, phone and desktop widths). 2. Merge #330, then confirm #331's base is `staging` and run `gh pr checks 331`. CI only runs on PRs into `main`/`staging`, so there are no checks until then. 3. Mark done.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/kpi-card-icons`, **stacked on `fix/tin-country-format`** (app#330, user's choice, to avoid a merge conflict). The working tree is clean.
- **PR mode:** `auto` (visibility: `ready`, from the project README). The PR to `staging` will also show the tin-country-format commits until that PR merges. Merge it first, or target the #301 PR at `fix/tin-country-format` in the meantime.
- **Issues:** `fox-passport-republic-app#301` (https://github.com/FORHU/fox-passport-republic-app/issues/301), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

The four KPI cards on `/creator-dashboard` draw their icons at 20% opacity, so on the light theme they look like disabled controls. Make the icons read as decoration in both themes, keep them secondary to the label and value, and give Total Earnings an icon that means money.

## Affected repositories

- `fox-passport-republic-app`: `KPICards` component and `KPI_DATA`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-17-kpi-card-icons/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-17-kpi-card-icons/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-17-kpi-card-icons/diagrams.md)

## Requirements

- **In scope:** icon treatment on the KPI cards; the Total Earnings icon.
- **Out of scope:** KPI values and trend data, other dashboard cards, the global light-theme colour overrides.

## Acceptance criteria

- The KPI icons read as decoration, not disabled controls: full colour in a tinted badge, legible in light and dark themes.
- The icon stays visually secondary to the label and value.
- Total Earnings uses a money/earnings icon.

## Testing requirements

`pnpm type-check`, `pnpm lint`, `pnpm validate`, and a visual check in the browser. `pnpm test`/`pnpm build` are skipped because this is a styling change to one component and no tests cover it.

## Implementation notes

- `src/features/dashboard/components/KPICards.tsx`: removed `opacity-20 group-hover:opacity-30` and the 3xl–5xl watermark. The icon now sits in a `h-9 w-9 sm:h-10 sm:w-10 rounded-xl` badge using `kpi.iconBg`, at 20–22px, with `aria-hidden`. Added `pr-12` to the label so it never runs under the badge.
- `src/features/dashboard/data/dashboardData.ts`: `earnings.icon` changed to `payments`. Added `iconBg` to each entry (accent/purple/pink at 10%, yellow at 15%). The rating icon colour changed from `text-yellow-400` to `text-yellow-500` so it reads on the light theme.
- Follows the existing badge pattern in `FoxerEarningsClient.tsx` (`bg-accent/10` + `text-accent`). `.light .text-accent` already darkens to `#4A6B10`.

## QA outcomes

- `pnpm type-check`: passed (2026-11-17)
- `eslint` on the two changed files: passed (2026-11-17)
- `pnpm validate`: passed (2026-11-17)
- `pnpm test`, `pnpm build`: skipped (styling change to one component, no tests cover it)
- Visual check in the browser: pending

## Known limitations

None known.

## Permanent documentation updated

None needed.
