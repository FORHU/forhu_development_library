---
title: MapAnytime Weekly Tasks Planning — 2026-W46
status: active
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# MapAnytime Weekly Tasks Planning — 2026-W46

Saved in `workspace_knowledge/forhu/mapanytime/tasks/rmValdez/2026-w46-weekly-tasks.md`.  
Dedicated weekly engineering task planning and execution tracking for the Project Manager for ISO Week **2026-W46** (Monday, November 9, 2026 – Sunday, November 15, 2026).

---

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Formalized onboarding of MapAnytime into FORHU Development Library with repository guides and task registers (rmValdez, 2026-11-09).
  - Aligned FORHU Project Board #32 ("MapAnytime"), updated `CLAUDE.md` across all three repositories, and synced requirement statuses in `MASTER_EXECUTION_PLAN.md` and `REQUIREMENTS.md` via [api PR #187](https://github.com/FORHU/mapanytime-api/pull/187) and [web PR #105](https://github.com/FORHU/mapanytime-market-web/pull/105) (rmValdez, 2026-11-09).
  - Completed customer product and store reviews (`CAT-6`, `STO-6`) in the mobile buyer app with unit tests via [app PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85) (rmValdez, 2026-11-09).
  - Established independent `Project Management/` and `Product Management/` documentation structures with ISO week deliverable reporting (rmValdez, 2026-11-10).
- **Next steps:**
  1. Complete physical device verification on Android (`RMX3231`) for runtime hardening and Map Pin → Storefront flow ([app #71](https://github.com/FORHU/mapanytime-market-app/issues/71)).
  2. Merge the three CI-passing `staging` pull requests ([api PR #187](https://github.com/FORHU/mapanytime-api/pull/187), [web PR #105](https://github.com/FORHU/mapanytime-market-web/pull/105), [app PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85)) upon owner review.
  3. Implement Web Admin Invitations UI (`ID-5`) in `mapanytime-market-web` connecting to `/v1/admin/invites`.
  4. Build and wire admin financial settlement and payout dashboards (`FIN-1`–`FIN-3`) in `mapanytime-market-web`.
  5. Coordinate transactional email provider selection ([api #135](https://github.com/FORHU/mapanytime-api/issues/135)) and production AWS pre-deploy verification ([api #115](https://github.com/FORHU/mapanytime-api/issues/115), [#134](https://github.com/FORHU/mapanytime-api/issues/134)).
- **Working branches:**
  - Library: `docs/mapanytime-project-and-product-management` (targets `staging`)
  - `mapanytime-api`: `docs/board-32-and-spec-alignment` (PR [#187](https://github.com/FORHU/mapanytime-api/pull/187), CI passed)
  - `mapanytime-market-web`: `docs/board-32-and-spec-alignment` (PR [#105](https://github.com/FORHU/mapanytime-market-web/pull/105), CI passed)
  - `mapanytime-market-app`: `feat/product-and-store-reviews` (PR [#85](https://github.com/FORHU/mapanytime-market-app/pull/85), CI passed)
- **Issues:**
  - Tracked on [FORHU Project Board #32](https://github.com/orgs/FORHU/projects/32): `#71`, `#84`, `#104`, `#115`, `#116`, `#134`, `#135`, `#186`
- **Blockers and open questions:**
  - Email provider selection (`FORHU/mapanytime-api#135`) requires management decision.
  - Production S3 bucket separation and AWS IAM/SSM confirmation required before production rollout.
- **Last verified:** 2026-11-10

---

## Objective

Provide the Project Manager with an actionable, day-by-day weekly task roadmap and delivery tracker for ISO Week **2026-W46**, linking active developer tasks to GitHub issues, pull requests, automated test outcomes, and management decisions.

---

## Affected repositories

- `mapanytime-api`: Backend API, worker, Prisma migrations, and canonical specifications.
- `mapanytime-market-web`: Next.js web portal for merchants, agents, and administrators.
- `mapanytime-market-app`: Flutter buyer mobile application.

---

## Weekly Task Breakdown & Schedule (2026-W46)

```mermaid
flowchart LR
  Mon["Mon (Nov 9)<br/>Library Onboarding<br/>Board #32 Sync<br/>Mobile Reviews PR #85"] --> Tue["Tue (Nov 10)<br/>PM/Product Docs<br/>Weekly Planning<br/>Device Check #71"]
  Tue --> Wed["Wed (Nov 11)<br/>Merge Staging PRs<br/>Admin Invites UI<br/>(ID-5 Web)"]
  Wed --> Thu["Thu (Nov 12)<br/>Financial & Payout<br/>Dashboards<br/>(FIN-1-3 Web)"]
  Thu --> Fri["Fri (Nov 13)<br/>Audit Log UI<br/>AWS Event-Bus &<br/>Pre-Deploy Checks"]
  Fri --> Weekend["Sat-Sun (Nov 14-15)<br/>Weekly Summary<br/>PM Review Sign-off"]
```

### Day 1: Monday, Nov 9, 2026 — Foundational Sync & Mobile Reviews (Completed)
- [x] **Task 1.1:** Audit legacy workspace files and onboard MapAnytime into `FORHU/forhu_development_library` (`workspace_knowledge/forhu/mapanytime/README.md`).
- [x] **Task 1.2:** Reconcile FORHU Project Board #32: move 14 already-merged issues to `Done` and update `CLAUDE.md` in all 3 repos ([api PR #187](https://github.com/FORHU/mapanytime-api/pull/187), [web PR #105](https://github.com/FORHU/mapanytime-market-web/pull/105)).
- [x] **Task 1.3:** Build product and store reviews in mobile app ([app #84](https://github.com/FORHU/mapanytime-market-app/issues/84), [app PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85)), passing `dart format`, `flutter analyze` (0 issues), and 230 unit/widget tests.

### Day 2: Tuesday, Nov 10, 2026 — Documentation Structure & Device QA (In Progress)
- [x] **Task 2.1:** Establish independent `Project Management/` directory with `Weekly Deliverables/2026/2026-W46.md`.
- [x] **Task 2.2:** Establish independent `Product Management/` directory with `Product Roadmap.md`, `Product Requirements.md`, `Feature Planning.md`, and `Product Decisions.md`.
- [x] **Task 2.3:** Create PM weekly task planning record (`tasks/rmValdez/2026-w46-weekly-tasks.md`).
- [ ] **Task 2.4:** Execute physical device verification on Android phone `RMX3231` ([app #71](https://github.com/FORHU/mapanytime-market-app/issues/71)) verifying `StoreFloatingCard` distance display and storefront navigation.

### Day 3: Wednesday, Nov 11, 2026 — Staging PR Merges & Admin Invitations UI
- [ ] **Task 3.1:** Coordinate owner review and merge open PRs into `staging` (`mapanytime-api#187`, `mapanytime-market-web#105`, `mapanytime-market-app#85`).
- [ ] **Task 3.2:** Wire `/v1/admin/invites` ([api PR #179](https://github.com/FORHU/mapanytime-api/pull/179)) into `/admin/users` and `/accept-invite` in `mapanytime-market-web` (`ID-5`).
- [ ] **Task 3.3:** Run automated test validation (`pnpm lint`, `pnpm type-check`, `pnpm validate`, `pnpm test`, `pnpm build`) and open PR to `staging`.

### Day 4: Thursday, Nov 12, 2026 — Admin Financial & Settlement Dashboards
- [ ] **Task 4.1:** Connect `features/finance` in `mapanytime-market-web` to display seller settlements, 7-day maturation states, and batch payouts (`FIN-1`, `FIN-2`).
- [ ] **Task 4.2:** Connect agent commission payout approval screen in `mapanytime-market-web` (`FIN-3`).
- [ ] **Task 4.3:** Verify payment reconciliation sweeper status display and open PR to `staging`.

### Day 5: Friday, Nov 13, 2026 — Privileged Audit UI & Production Pre-Deploy
- [ ] **Task 5.1:** Wire `/admin/audit` in `mapanytime-market-web` to display searchable `AuditLogs` (`ADM-4`).
- [ ] **Task 5.2:** Verify AWS SNS+SQS event bus setup for production ([api #134](https://github.com/FORHU/mapanytime-api/issues/134)) and review F113 pre-deploy checks ([api #115](https://github.com/FORHU/mapanytime-api/issues/115)).
- [ ] **Task 5.3:** Present transactional email provider options to project leadership for final sign-off ([api #135](https://github.com/FORHU/mapanytime-api/issues/135)).

### Day 6–7: Weekend, Nov 14–15, 2026 — Sprint Wrap-up & PM Hand-off
- [ ] **Task 6.1:** Finalize `Project Management/Weekly Deliverables/2026/2026-W46.md` with weekly deliverable totals.
- [ ] **Task 6.2:** Prepare ISO Week 2026-W47 planned deliverables and present to Project Manager.

---

## Acceptance criteria

1. Project Manager has full visibility into daily progress, completed deliverables, blockers, and upcoming milestones.
2. Weekly deliverables report (`Project Management/Weekly Deliverables/2026/2026-W46.md`) stays in sync with this task plan.
3. Every completed task links directly to its PR, issue on Board #32, and automated test proof.

---

## Testing requirements

- `mapanytime-api`: `npm run format:check`, `npm run lint`, `npm run build`, `npm run test:unit`
- `mapanytime-market-web`: `pnpm lint`, `pnpm type-check`, `pnpm validate`, `pnpm test`, `pnpm build`
- `mapanytime-market-app`: `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, `flutter test`

---

## Permanent documentation updated

- [`workspace_knowledge/forhu/mapanytime/Project Management/Weekly Deliverables/2026/2026-W46.md`](../../Project%20Management/Weekly%20Deliverables/2026/2026-W46.md)
- [`workspace_knowledge/forhu/mapanytime/Project Management/README.md`](../../Project%20Management/README.md)
- [`workspace_knowledge/forhu/mapanytime/README.md`](../../README.md)
- [`workspace_knowledge/forhu/mapanytime/tasks/rmValdez/open-items.md`](open-items.md)
