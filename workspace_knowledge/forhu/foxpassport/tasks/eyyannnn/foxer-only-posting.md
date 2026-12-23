---
title: Only Foxers can post on Republic (api#644)
status: active     # active until State is done, then archived
updated: 2026-12-22
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Only Foxers can post on Republic (api#644)

## Status and resume point

- **State:** in progress: delivered to `staging` (api#647, app#521, mobile#602 merged 2026-12-10), not tried by hand.
- **Done so far:** (eyyannnn, 2026-12-10) API, web and mobile written, tested and pushed. api [#647](https://github.com/FORHU/fox-passport-republic-api/pull/647) (`50245cc`; 4,114 tests, one test file failed outside its tests on a first run and not on the rerun), web [app#521](https://github.com/FORHU/fox-passport-republic-app/pull/521) (`114cb05d`; 1,840 tests, build), mobile [mobile#602](https://github.com/FORHU/fox-passport-republic-mobile/pull/602) (`c9067fd`; analyze clean, 2,326 tests). All linked to the issue; card Dev - Done; CI green on all three. Not tried by hand.
- **Next steps:** try on web and mobile that a citizen sees no way to post and a Foxer does; then mark done.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`, `fox-passport-republic-app` (worktree `fox-passport-republic-app-notif`) and `fox-passport-republic-mobile` (worktree `fox-passport-republic-mobile-notif`): `feat/foxer-only-posting`
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-api#644` (https://github.com/FORHU/fox-passport-republic-api/issues/644), closed, board status `Merged at staging`
- **Decisions (eyyannnn, 2026-12-10):** a Citizen can post nothing; the posting roles include Partner; a new seeder.
- **Changed by api#882 (eyyannnn, 2026-12-22):** the owner opened posting to citizens again, with up to 4 photos or one video in a post; Foxers, Partners and admins keep 10. The API and the phone app follow the new rule ([citizen-posts](citizen-posts.md), api#882, mobile#774). The website still hides posting from citizens as this task left it, until app#626. Trying this task's citizen side by hand no longer applies.
- **Last verified:** 2026-12-10

## Objective

Only Foxers put posts on Republic; everyone else still reads and joins in.

## Affected repositories

- `fox-passport-republic-api`: the rule, tests, seeder.
- `fox-passport-republic-app`: hide compose and Repost.
- `fox-passport-republic-mobile`: hide compose, post a reel and Repost.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-12-10-foxer-only-posting/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-12-10-foxer-only-posting/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-12-10-foxer-only-posting/diagrams.md)
