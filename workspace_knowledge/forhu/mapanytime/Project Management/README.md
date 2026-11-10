---
title: MapAnytime Project Management
status: active
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
---

# MapAnytime — Project Management

## Purpose

This directory contains **Project Management** documentation for **MapAnytime**, tracking execution governance, weekly engineering deliverables, cross-repository coordination, quality assurance verification, blockers, and management decisions required.

> **Scope Separation:** This folder is strictly independent from [`../Product Management/`](../Product%20Management/README.md). Product vision, feature requirements, prioritization, and product decisions live in `Product Management/`, while delivery execution, weekly reporting, developer coordination, and operational blockers live here.

---

## Directory Structure

```text
Project Management/
├── README.md
└── Weekly Deliverables/
    └── 2026/
        └── 2026-W46.md
```

---

## Project Governance & Tracking

- **Project Board:** [FORHU Project #32 ("MapAnytime")](https://github.com/orgs/FORHU/projects/32)
  - Status flow: `To-Do` (planned) → `In progress` (active) → `Done` (verified/merged). `Backlog` is managed by project leadership.
- **Active Repositories:**
  - [`FORHU/mapanytime-api`](https://github.com/FORHU/mapanytime-api) — Express + TypeScript backend API, worker, and Prisma schema ([guide](../repositories/mapanytime-api/README.md))
  - [`FORHU/mapanytime-market-web`](https://github.com/FORHU/mapanytime-market-web) — Next.js 15 seller, admin, and agent web portal ([guide](../repositories/mapanytime-market-web/README.md))
  - [`FORHU/mapanytime-market-app`](https://github.com/FORHU/mapanytime-market-app) — Flutter buyer mobile application ([guide](../repositories/mapanytime-market-app/README.md))
  - *Retired:* `FORHU/mapanytime-market-admin` (consolidated into `mapanytime-market-web` via [web #87](https://github.com/FORHU/mapanytime-market-web/issues/87) and [web PR #99](https://github.com/FORHU/mapanytime-market-web/pull/99)).
- **Branching & Delivery Policy:**
  - `staging` is the default integration branch (`mapanytime-api` auto-deploys to the dev environment on push to `staging`).
  - `main` is the production branch (`mapanytime-market-web` auto-deploys on push to `main`; `mapanytime-api` deploys via `deploy-production.yml`).
  - All work branches from `staging` and opens a pull request targeting `staging`. Merges require repository owner or team lead approval.

---

## Weekly Deliverables Index

Weekly reports are organized by ISO 8601 week (`YYYY-WXX.md`) for Project Manager review. Each report covers:

1. Executive Summary
2. Completed Deliverables
3. Ongoing Deliverables
4. Technical Improvements
5. Team Collaboration
6. Developer Coordination
7. QA and Testing
8. Blockers and Dependencies
9. Next Week's Planned Deliverables
10. Management Decisions Required

### 2026 Reports

| ISO Week | Date Range | Status | Report Link |
| :--- | :--- | :--- | :--- |
| **2026-W46** | Nov 9 – Nov 15, 2026 | Active (In Progress) | [`Weekly Deliverables/2026/2026-W46.md`](Weekly%20Deliverables/2026/2026-W46.md) |

---

## Related Project References

- **Project Overview & Registry:** [`../README.md`](../README.md)
- **Active Weekly Tasks Plan (2026-W46):** [`../tasks/rmValdez/2026-w46-weekly-tasks.md`](../tasks/rmValdez/2026-w46-weekly-tasks.md)
- **Consolidated Open Engineering Items:** [`../tasks/rmValdez/open-items.md`](../tasks/rmValdez/open-items.md)
- **Daily Developer Reports:** [`../report_summary/rmValdez/2026-11-09.md`](../report_summary/rmValdez/2026-11-09.md)
- **Product Management Documentation:** [`../Product Management/README.md`](../Product%20Management/README.md)
