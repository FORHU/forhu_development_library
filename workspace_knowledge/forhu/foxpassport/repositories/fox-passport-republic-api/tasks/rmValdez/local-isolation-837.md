---
status: active
updated: 2026-12-19
created_by: rmValdez
owner: rmValdez
updated_by: [rmValdez]
---

# Guard local API execution (#837)

## Status and resume point

- **State:** in progress ? implementation verified; owner review and live setup check pending
- **Done so far:** Owner approved prerequisite exception; board committed; worktree and guards implemented (rmValdez, 2026-12-19).
- **Next steps:** Owner review of [API PR #838](https://github.com/FORHU/fox-passport-republic-api/pull/838), then coordinated live dual-API setup verification. All PR checks passed. Do not merge without owner approval.
- **Working branches:** library `docs/rmValdez-foxpassport-workspace`; API `fix/cdx-837-local-isolation`, worktree `active_workspace/_wt-cdx-837-local-isolation`; commit `69f6f926`, pushed, clean; [PR #838](https://github.com/FORHU/fox-passport-republic-api/pull/838) targets staging and remains open/unmerged.
- **PR mode:** auto, ready; owner explicitly requested a PR on 2026-12-19 and prohibited merging. No merge, deploy or issue closure.
- **Issues:** [API #837](https://github.com/FORHU/fox-passport-republic-api/issues/837), agent:codex; FoxPassport project 29: In progress.
- **Last verified:** 2026-12-19

## Objective

Prevent local commands from reaching shared Dev accidentally, isolate test database and Redis cleanup, and respect PORT without killing another API.

## Deliverables & Architecture Reference

[Architecture](../../deliverables/rmValdez/2026-12-19-local-isolation-837/architecture.md), [execution plan](../../deliverables/rmValdez/2026-12-19-local-isolation-837/deliverables.md), [diagrams](../../deliverables/rmValdez/2026-12-19-local-isolation-837/diagrams.md).

## Acceptance and verification

See issue #837. Required: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`. Test env belongs only to this worktree; no main env copied. No schema changes. Claude database and Redis `/1` are never used.

## Review and verification

- Architecture validation: passed (422 source files).
- RBAC validation: passed; no banned guards. Existing unguarded-route warnings remain.
- Lint: passed, six existing `venue.controller.ts` warnings.
- Build: passed after final source changes.
- Focused safety regressions: 33/33 passed.
- Focused supplier-withdrawal + safety rerun: 50/50 passed.
- First full run was interrupted after final tests were added during execution. It included an intermittent supplier-withdrawal race failure and a stale-transform failure; this run is not claimed as a pass.
- Final full run: passed, 4708 passed and 24 existing FFmpeg-dependent skips across 375 spec files (373 passed, 2 skipped), zero failures. FFmpeg is absent locally. Log `api-837-full-final.log` in the worktree (ignored).
- Code-reviewer inspection: no new blockers found; no domain or schema changes, no credentials staged, and all ten pattern cleanup sites use the selected-index check.
- Live dual-API verification on 6002/6012 remains a coordinated environment-activation step. PORT=6012 configuration and absence of automatic port-killing are covered without using Claude's environment.
- Only the allocated local test database was migrated to existing staging migrations. No remote data or Claude database/Redis data was accessed.

- Actual Prisma migration CLI smoke check: passed; invalid remote host refused before connecting.
- CI: passed on [run 50428304833](https://github.com/FORHU/fox-passport-republic-api/actions/runs/50428304833) (Lint, Build & Test); Vercel preview and preview-comment checks also passed. PR remains OPEN, base staging, mergeable CLEAN, mergedAt null; issue #837 remains OPEN. No manual release or merge was performed.
- Deployment compatibility: existing `.github/workflows/deploy-dev.yml` sets `NODE_ENV=production`, preserving deployed remote database access.
