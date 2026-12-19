---
title: WUIX-01 consistent current-page and landmark semantics across Web nav shells
status: done
created_by: rmValdez
owner: rmValdez
updated_by: [rmValdez]
created: 2026-12-19
issue: https://github.com/FORHU/fox-passport-republic-app/issues/588
---

# WUIX-01: Web nav shell consistency

Agent: Claude (Web UI/UX, VS Code). Owner said "continue with WUIX-01" (2026-12-19), after confirming WUIX-07 labels.

## Objective
Make the Web nav shells (LandingHeader + MobileBottomNav, creator DashboardHeader + CreatorNavMoreSheet, landing menu sheet, `/scanner`) consistent for assistive tech: named nav landmarks, `aria-current="page"` on the active link, segment-safe nested-route matching. No route, link-set, role-gate or visual change. Source: `ui-ux-research/05-evaluation-and-implementation/implementation-roadmap.md` (WUIX-01).

## Status and resume point

- **State:** done (PR #589 merged into `staging` with owner approval, 2026-12-19; `staging` CI passed on `f98bb0ba`)
- **Done so far:** issue [app#588](https://github.com/FORHU/fox-passport-republic-app/issues/588) (board `In progress`); worktree from `staging` `324b602d`; PR [app#589](https://github.com/FORHU/fox-passport-republic-app/pull/589) (commit `a7d1ba18`). Scanner audited: auth-guard layout only, no nav, so no change (layout is WUIX-04). Checks: validate, type-check, lint (0 errors), test 2,046/2,046 (`API_REPO_DIR` on staging API), build (`NEXT_PUBLIC_API_URL=http://localhost:6012`) (rmValdez, 2026-12-19).
- **Next steps:** none for this task; delivery to `main` is the owner's decision.
- **Last verified:** 2026-12-19
- **Issues:** `fox-passport-republic-app#588` (https://github.com/FORHU/fox-passport-republic-app/issues/588), closed (merged to staging), board `Dev - Done`
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `feat/wuix-01-shell-menu-consistency` in `active_workspace/_wt-cl-wuix01-shell-menu` (PR [#589](https://github.com/FORHU/fox-passport-republic-app/pull/589))
- **PR mode:** `auto` (visibility: `ready`). Owner: open PRs, never merge.

## Notes
- Small, attribute-level change, so no separate deliverables package; the issue and PR body hold the design and acceptance criteria.
