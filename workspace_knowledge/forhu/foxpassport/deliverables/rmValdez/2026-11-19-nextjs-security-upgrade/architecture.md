---
title: Next.js 16.4.6 Security Upgrade Architecture & Design
status: completed
updated: 2026-11-20
created_by: rmValdez
updated_by: [rmValdez]
---

# Next.js 16.4.6 Security Upgrade Architecture & Design

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/rmValdez/2026-11-19-nextjs-security-upgrade/architecture.md`.

## 1. Context and Problem Statement

The Next.js framework in `fox-passport-republic-app` was pinned at version `16.4.2`. Security advisories (`GHSA-mfr8-8qww-v76h` and `GHSA-vc7v-qv4w-wrv8`) affected all Next.js versions `<=16.4.4`. 

To maintain production security and eliminate vulnerabilities without regressing existing application functionality, Next.js needed to be upgraded to exact target version `16.4.6`, with `experimental.agentUpgrade = "security"` enabled in `next.config.mjs`.

## 2. Technical Scope and Changes

- **Repository:** `fox-passport-republic-app`
- **Dependencies:**
  - Upgraded `next` from `16.4.2` to `16.4.6` in `package.json` and lockfile `pnpm-lock.yaml`.
  - Maintained `react` and `react-dom` at `19.2.3` (fully compatible).
- **Configuration (`next.config.mjs`):**
  - Configured `experimental.agentUpgrade = "security"` while preserving existing `staleTimes: { dynamic: 30 }`.
- **Vulnerability Resolution:**
  - Resolved `GHSA-mfr8-8qww-v76h` and `GHSA-vc7v-qv4w-wrv8`. Zero Next.js vulnerabilities remaining.

## 3. Collision and Compatibility Analysis

- **Webpack / Turbopack:** Webpack build mode preserved (`next build --webpack`).
- **Static & Dynamic Routing:** All 51 application routes compile and generate successfully.
- **Test Compatibility:** Vitest suites (`153/154` files passed) and TypeScript compiler (`tsc --noEmit`, 0 errors) verified clean.

## 4. Verification and Rollout

1. Isolated Git worktree verification (`pnpm validate`, `pnpm type-check`, `pnpm lint`, `pnpm test`, `pnpm build`).
2. Pull requests:
   - PR #358 (interim 16.4.5)
   - PR #359 (final 16.4.6 + `experimental.agentUpgrade`) merged into `staging`.
3. Deployed to `dev.foxpassport.com` via GitHub Actions `Deploy Dev` workflow.
