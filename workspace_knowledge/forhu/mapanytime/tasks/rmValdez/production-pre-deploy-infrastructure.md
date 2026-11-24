---
title: Production Pre-Deploy & Cloud Infrastructure Readiness (MA-12–MA-15)
status: active
updated: 2026-11-13
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Production Pre-Deploy & Cloud Infrastructure Readiness (MA-12–MA-15)

Saved in `workspace_knowledge/forhu/mapanytime/tasks/rmValdez/production-pre-deploy-infrastructure.md`.

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Evaluated current repository configurations across `mapanytime-api` infra and GitHub environment settings (`dev` vs `production`) (rmValdez, 2026-11-13).
  - Scaffolded feature deliverables package under `deliverables/rmValdez/2026-11-13-production-pre-deploy-and-infrastructure/` containing `architecture.md`, `deliverables.md`, and `diagrams.md` (rmValdez, 2026-11-13).
  - Created task branch `chore/production-pre-deploy-readiness` in `active_workspace/mapanytime-api` from `origin/staging` (rmValdez, 2026-11-13).
  - Transitioned milestone items `MA-12`, `MA-13`, `MA-14`, and `MA-15` to `In progress` on FORHU Project Board #32 (rmValdez, 2026-11-13).
  - Created environment-specific IAM runtime policies `infra/ec2-app-runtime-policy-staging.json` and `infra/ec2-app-runtime-policy-production.json` isolating S3 buckets (`forhu-marketplace-dev` vs `forhu-marketplace-prod`) and event bus namespaces (`staging-mapanytime-*` vs `production-mapanytime-*`) (`MA-12`, `MA-13`, `MA-14`) (rmValdez, 2026-11-13).
  - Authored canonical production launch runbook and executive sign-off protocol `docs/specs/PRODUCTION_LAUNCH_CHECKLIST.md` covering pre-deploy checks, deploy sequence, smoke tests, and rollback procedures (`MA-15`) (rmValdez, 2026-11-13).
  - Updated `infra/README.md` to reference the dedicated runtime policies and canonical launch checklist (rmValdez, 2026-11-13).
  - Verified 100% clean validation pipeline in `mapanytime-api`: Prettier format, ESLint (0 warnings/errors), TypeScript `tsc` build, and full unit test suite (108/108 suites passed, 1,183/1,183 tests green) (rmValdez, 2026-11-13).
- **Next steps:**
  1. Review task branch diff with `/code-reviewer`.
  2. Commit and open PR for `mapanytime-api` targeting `staging` via `/commit-pr-workspace`.
  3. Execute library integration via `/commit-merge-library` / `/checkpoint`.
  4. Present completed production readiness artifacts and executive sign-off runbook to the team lead.
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace` (clean)
  - `mapanytime-api`: `chore/production-pre-deploy-readiness` (PR [#198](https://github.com/FORHU/mapanytime-api/pull/198) open to `staging`, CI passed)
- **PR mode:** `auto` (targets `staging`)
- **Issues:**
  - `FORHU/mapanytime-api#115` ([Issue #115](https://github.com/FORHU/mapanytime-api/issues/115), `In progress` on Board #32)
  - `FORHU/mapanytime-api#116` ([Issue #116](https://github.com/FORHU/mapanytime-api/issues/116), `In progress` on Board #32)
  - `FORHU/mapanytime-api#134` ([Issue #134](https://github.com/FORHU/mapanytime-api/issues/134), `In progress` on Board #32)
  - `FORHU/mapanytime-api#135` ([Issue #135](https://github.com/FORHU/mapanytime-api/issues/135), `In progress` on Board #32)
  - Board Milestones: `MA-12` (`PVTI_lADODjZ5uc4Bn9jkzhHZRbQ`), `MA-13` (`PVTI_lADODjZ5uc4Bn9jkzhHZRjE`), `MA-14` (`PVTI_lADODjZ5uc4Bn9jkzhHZRoQ`), `MA-15` (`PVTI_lADODjZ5uc4Bn9jkzhHZRt8`)
- **Blockers and open questions:**
  - None for code and checklist readiness. Ready for review and merge to `staging`.
- **Last verified:** 2026-11-13

---

## Objective

Deliver complete production infrastructure readiness, cloud storage isolation, event bus configuration, background worker recovery validation, and executive launch checklists for the MapAnytime platform release.

---

## Affected repositories

- `mapanytime-api`: Infrastructure policies, event bus scripts, environment parameters, deployment workflows, and canonical launch checklist.
- `mapanytime_library`: Feature architecture, execution plan, diagrams, and progress reporting.

---

## Deliverables & Architecture Reference

Every task generates a dedicated feature deliverable package via `/deliverables` (`deliverables/<developer>/YYYY-MM-DD-<name>/`):

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-11-13-production-pre-deploy-and-infrastructure/architecture.md)
- **Deliverables & Tasks:** [`deliverables.md`](../../deliverables/rmValdez/2026-11-13-production-pre-deploy-and-infrastructure/deliverables.md)
- **Visual Diagrams:** [`diagrams.md`](../../deliverables/rmValdez/2026-11-13-production-pre-deploy-and-infrastructure/diagrams.md)
