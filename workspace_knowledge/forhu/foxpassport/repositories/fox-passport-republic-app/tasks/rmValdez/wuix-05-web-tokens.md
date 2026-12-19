---
title: WUIX-05 Web visual tokens, 12px text floor and focus ring
status: done
created_by: rmValdez
owner: rmValdez
updated_by: [rmValdez]
created: 2026-12-19
issue: https://github.com/FORHU/fox-passport-republic-app/issues/596
---

# WUIX-05: Web visual tokens

Agent: Claude (Web UI/UX, VS Code). Owner: "continue with WUIX-05", then "follow the light theme, 12px minimum everywhere" (2026-12-19).

## Objective
One set of visual tokens across the Web shell and screens, in dark and light mode: theme tokens instead of hard-coded colours, text at 12 px or more, muted text at 60% or more, one keyboard focus ring. No redesign: routes, navigation, structure and layout stay. Proposal and decisions: `ui-ux-research/05-evaluation-and-implementation/wuix-05-web-token-proposal.md`.

## Status and resume point

- **State:** done (PR #597, #598, #599 and #600 merged into `staging` with owner approval, 2026-12-19; `staging` CI passed on `f98bb0ba`)
- **Done so far:** issue [app#596](https://github.com/FORHU/fox-passport-republic-app/issues/596) (board `In progress`). PR 1 shell: [app#597](https://github.com/FORHU/fox-passport-republic-app/pull/597), commits `6bd5237b`, `eaa18e9a`, stacked on app#589. It covers nav tokens (`--nav-glass`, `--nav-shadow`, `--nav-ink-muted`), the `focus-ring` utility, 12 px labels and a named creator phone bar. Checks: validate, type-check, lint (0 errors), test 2,064/2,064, build (rmValdez, 2026-12-19). Before/after screenshots (390/1440, both themes) are in the local scratchpad only.
- **PR 2 discovery:** [app#598](https://github.com/FORHU/fox-passport-republic-app/pull/598), commit `24b0eca4`, stacked on app#587. It moves 10/11 px to 12 px (profile, packages, shared Badge), raises muted copy and placeholders to 60%, and uses the `error` token for the max-price error and destructive Badge. Existing status tokens (`success`, `warning`, `error`) are reused, with no new ones. Checks: all five passed, 2,065/2,065.
- **PR 3 Venue Map:** [app#599](https://github.com/FORHU/fox-passport-republic-app/pull/599), commit `0830257d`, stacked on app#595. It covers the 12 px and 60% floors on the map page, markers and popups, and warning/success tokens. It also fixes the building popup's white text on Mapbox's white card. Checks: all five passed, 2,047/2,047. There is no local Mapbox token, so popups need a look on Dev.
- **PR 4 scanner:** [app#600](https://github.com/FORHU/fox-passport-republic-app/pull/600), commit `8c0281e6`, stacked on app#593. Scan results moved to the success/warning/error tokens, with the 12 px and 60% floors. Checks: all five passed, 2,070/2,070.
- **Next steps:** none for this task; delivery to `main` is the owner's decision. Before/after evidence at 390/1440 px in both themes recorded on the issue; map pop-ups still to be looked at on Dev.
- **Last verified:** 2026-12-19
- **Issues:** `fox-passport-republic-app#596` (https://github.com/FORHU/fox-passport-republic-app/issues/596), closed (merged to staging), board `Dev - Done`
- **Working branches:** `fox-passport-republic-app`: `feat/wuix-05-shell-tokens` in `active_workspace/_wt-cl-wuix05-shell`
- **PR mode:** `auto` (visibility: `ready`). Owner: open PRs, never merge.
