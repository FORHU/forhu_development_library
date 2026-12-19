---
title: WUIX-02 clarify Packages vs Foxers on /packages
status: active     # active until State is done, then archived
created_by: rmValdez
owner: rmValdez
updated_by: []
created: 2026-12-19
issue: https://github.com/FORHU/fox-passport-republic-app/issues/590
---

# WUIX-02: Packages vs Foxers discovery

Agent: Claude (Web UI/UX, VS Code). Owner chose "Review #838, then WUIX-02" (2026-12-19) while Codex is out of credits.

## Objective
On `/packages`: state what a package is and point to Foxers for a single Provider; never present the browse date as a filter or availability promise (the API doesn't filter by date); empty results widen the search while keeping the date; errors can be retried. No route, API or booking change. Source: UX roadmap WUIX-02.

## Status and resume point

- **State:** in review (PR open, not merged)
- **Done so far:** issue [app#590](https://github.com/FORHU/fox-passport-republic-app/issues/590) (board `In progress`); PR [app#591](https://github.com/FORHU/fox-passport-republic-app/pull/591) (commit `60c0949d`), only `PackageResults.tsx` plus a new test. `/search` left untouched because #587 is open there. Checks: validate, type-check, lint (0 errors), test 2,047/2,047, build (rmValdez, 2026-12-19).
- **Next steps:** 1) owner review of app#591; 2) then WUIX-04 (Scanner).
- **Working branches:** `fox-passport-republic-app`: `feat/wuix-02-packages-vs-foxers` in `active_workspace/_wt-cl-wuix02-packages` (PR [#591](https://github.com/FORHU/fox-passport-republic-app/pull/591))
- **PR mode:** `auto` (visibility: `ready`). Owner: open PRs, never merge.
