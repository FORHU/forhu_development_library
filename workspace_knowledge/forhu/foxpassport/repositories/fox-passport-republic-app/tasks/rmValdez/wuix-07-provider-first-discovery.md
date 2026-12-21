---
title: WUIX-07 Provider-first discovery and complete offering visibility
status: done
updated: 2026-12-19
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# WUIX-07 Provider-first discovery and complete offering visibility

Agent: Claude (Web UI/UX, VS Code). Owner-approved start ahead of parallel activation (2026-12-19).

## Status and resume point

- **State:** done (PR #587 merged into `staging` with owner approval, 2026-12-19; `staging` CI passed on `f98bb0ba`)
- **Done so far:** issue [app#586](https://github.com/FORHU/fox-passport-republic-app/issues/586) created, board `In progress`; worktree and branch from `staging` `324b602d`; deliverables package and plan written (rmValdez, 2026-12-19). Owner asked for a PR without merging while away; proceeding with recommended decisions D1-A, D2, D3, flagged in the PR (rmValdez, 2026-12-19). Implemented and opened [app#587](https://github.com/FORHU/fox-passport-republic-app/pull/587) to `staging` (commit `8a6040c0`): Provider-first tabs with an offering switch, legacy `?type=gear|service` kept; FoxerProfile and Provider card show services and gear together; Talent renamed Services & Talent. D2 dropped: rows keep opening the Provider profile, so `search.ts` (Codex path) is untouched. Checks: validate, type-check, lint (0 errors), test 2,047/2,047 (with `API_REPO_DIR` on a staging API), build (with `NEXT_PUBLIC_API_URL=http://localhost:6012`). Local Vitest note: run from `C:\` (uppercase); a lowercase `c:\` cwd loads React twice and breaks jsdom tests (rmValdez, 2026-12-19).
- **Next steps:** none for this task; delivery to `main` is the owner's decision. Before/after evidence at 390/1440 px recorded on the issue.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `feat/wuix-07-provider-first-discovery` (PR [#587](https://github.com/FORHU/fox-passport-republic-app/pull/587)) in `active_workspace/_wt-cl-wuix07-provider-discovery`
- **PR mode:** `auto` (visibility: `ready`). Owner, 2026-12-19: open the PR, never merge.
- **Issues:** `fox-passport-republic-app#586` (https://github.com/FORHU/fox-passport-republic-app/issues/586), closed (merged to staging), board `Dev - Done`
- **Blockers and open questions:** D1 (tab structure), D2 (two-field mapping in `src/features/search/api/search.ts`, a Codex path) and D3 (names) need owner confirmation in review. Screenshots need the Claude API on 6012 started directly, since `pnpm dev` kills port 6002 until api#837.
- **Last verified:** 2026-12-19

## Objective

Make Provider the primary discovery category on the Web and show every offering (Services/Talent
and Gear) a Provider has, bookable directly, within the existing `/search` and `/foxer/[id]` routes.

## Affected repositories

- `fox-passport-republic-app` (Web only). No API or Mobile change.

## Deliverables & Architecture Reference

- [architecture.md](../../deliverables/rmValdez/2026-12-19-wuix-07-provider-first-discovery/architecture.md)
- [deliverables.md](../../deliverables/rmValdez/2026-12-19-wuix-07-provider-first-discovery/deliverables.md) (plan and decisions D1–D3)
- [diagrams.md](../../deliverables/rmValdez/2026-12-19-wuix-07-provider-first-discovery/diagrams.md)

## Requirements

WUIX-07 in the UX [implementation roadmap](../../../../ui-ux-research/05-evaluation-and-implementation/implementation-roadmap.md);
owner direction 2026-12-18 (Providers primary; Services/Talent and Gear are Provider offerings).

## Acceptance criteria

See app#586.

## Testing requirements

Component tests for the three Provider inventory combinations and direct offering links; search
view mapping; `pnpm validate`, `lint`, `type-check`, `test`, `build`; before/after screenshots.

## Dependencies and open questions

api#837 (Codex) for running the API with `pnpm dev` on 6012; D1–D3 owner confirmation.

## Implementation notes

## QA outcomes

## Known limitations

## Permanent documentation updated
