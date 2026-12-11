---
title: FoxPassport QA and Security Audit Architecture
status: active
updated: 2026-12-11
created_by: rmValdez
updated_by: []
---

# FoxPassport QA and Security Audit Architecture

## 1. Feature Overview & Objectives

- **Purpose:** Record an evidence-based assessment of web/API behavior, business flows, security boundaries, and regression checks.
- **Scope:** `fox-passport-republic-app` and `fox-passport-republic-api` at the exact staging commits recorded in the canonical audit report.
- **Safety boundary:** Detached audit worktrees, loopback-only disposable services, synthetic accounts/data, test-mode credentials only, and no source changes.

## 2. How The Audit Works

The audit combines browser journeys, API authorization and mutation checks, selected database-backed regression suites, read-only state verification, and targeted source/ADR review. Each outcome records preconditions, actor, expected/actual behavior, available evidence, limitations, and status. Mocked external service tests are labeled as internal-state tests rather than integration tests.

## 3. How It Integrates With The Project

- **Affected layers:** Web UI and auth forms; API role/ownership/business services; disposable PostgreSQL and Redis; local Mailpit; Playwright and API test suites.
- **Shared dependencies:** Staging code at pinned commits and approved role/payment decisions. No shared database or external production service is used.
- **Collision risks:** Seed data, test accounts, service ports, or external credentials could contaminate unrelated work. Mitigations are detached worktrees, isolated env files, loopback-only services, a separate test database, synthetic data, and preserving existing branches.
- **Architectural boundaries:** No application source edits, issue creation, commits, pushes, or PRs without separate authorization. The final release verdict depends on observed coverage, not page smoke or mocked tests.

## 4. Audit Flow

```mermaid
flowchart LR
  Scope[Approved audit scope] --> Isolate[Detached staging worktrees]
  Isolate --> Services[Loopback disposable DB, Redis, Mailpit]
  Services --> Browser[Browser business journeys]
  Services --> API[API and focused regression checks]
  Browser --> Evidence[Sanitized evidence and state checks]
  API --> Evidence
  Evidence --> Report[Canonical audit report and readiness limits]
```

Detailed findings and current checkpoints live in [the canonical audit report](../../../audits/FOX_PASSPORT_LOCAL_WEB_APPLICATION_AUDIT.md).
