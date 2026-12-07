---
title: Playwright End-to-End Suite (app#472) Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-07
created_by: rmValdez
updated_by: []
---

# Playwright End-to-End Suite (app#472) Feature Architecture

---

## 1. Feature Overview & Objectives

A Playwright suite that drives the website the way people use it, against `dev.foxpassport.com` (staging, deploys from `main`). It checks that every main route loads without a 5xx response, an uncaught page error, the Next.js error screen or a 404, and that route guards hold. Test code only: no app behaviour changes. Issue: [app#472](https://github.com/FORHU/fox-passport-republic-app/issues/472).

---

## 2. How The New Feature Works

- **`playwright.config.ts`**: base URL from `E2E_BASE_URL` (default `https://dev.foxpassport.com`), one worker, one retry, six projects: `setup`, `public` (01, 02), `citizen` (03), `multirole` (04), `admin` (05), `mobile-viewport` (06, 390×844).
- **`e2e/auth.setup.ts`**: signs in through `/auth` as the citizen, multi-role and admin accounts and saves each session to `e2e/.auth/<name>.json` (gitignored). The password comes only from `E2E_PASSWORD`, never a committed default; accounts from `E2E_CITIZEN_EMAIL`, `E2E_MULTIROLE_EMAIL`, `E2E_ADMIN_EMAIL`.
- **`e2e/helpers/assertions.ts`**: `attachErrorCollectors` records 5xx responses and page errors (ignoring map/WebGL noise); `assertHealthyRoute` loads a route and checks status, body, error screens and collected errors. In a signed-in project it also fails when the route lands on `/auth` (a lost session would otherwise pass).
- **Data-dependent steps** (a venue, an event, a citizen row with role controls) call `test.skip` with a reason when dev has no such data, so they show as skipped, never as passed.

---

## 3. How It Collides & Integrates With The Project

- **Unit tests:** `vitest.config.ts` excludes `**/e2e/**` on top of `configDefaults.exclude`, so `pnpm test` never runs Playwright files.
- **Shared dev site:** the suite only reads. The admin test opens a citizen's "Details" panel but never presses the staged "Apply" buttons (the API records every role change attempt).
- **Session storage:** `e2e/.auth/` holds live sessions for dev accounts, including admin: gitignored, never committed or uploaded as a CI artifact.
- **`/categories`:** always falls back to `type="all"` and shows the "All" listing; the category card grid is unreachable, so the test checks the listing (see Known limitations in the task record).
- **No CI job yet:** the suite is run by hand; adding it to CI needs secrets for the accounts.

---

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  subgraph Repo[fox-passport-republic-app]
    CFG[playwright.config.ts] --> SETUP[e2e/auth.setup.ts]
    CFG --> SPECS[e2e/01..06 specs]
    SPECS --> HELP[e2e/helpers/assertions.ts]
    SETUP --> HELP
    SETUP --> AUTH[(e2e/.auth/*.json<br/>gitignored)]
    SPECS --> AUTH
  end
  ENV[E2E_* environment variables] --> SETUP
  SPECS -->|HTTPS, read only| DEV[dev.foxpassport.com]
  SETUP -->|sign in| DEV
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  participant R as Playwright runner
  participant S as setup project
  participant D as dev.foxpassport.com
  participant P as signed-in project
  R->>S: run auth.setup.ts
  S->>D: sign in at /auth (E2E_PASSWORD)
  D-->>S: session cookies
  S->>S: save e2e/.auth/<account>.json
  R->>P: run spec with saved session
  P->>D: open route
  D-->>P: page
  P->>P: no 5xx, no page error, not /auth, not 404
```

---

## 5. Data Contracts & Interfaces

| Variable | Required | Use |
| :--- | :--- | :--- |
| `E2E_PASSWORD` | for signed-in projects | test accounts' password |
| `E2E_BASE_URL` | no | site under test (default dev) |
| `E2E_CITIZEN_EMAIL`, `E2E_MULTIROLE_EMAIL`, `E2E_ADMIN_EMAIL` | no | account emails (seed defaults) |
