---
title: Next.js 16.4.6 Security Upgrade Deliverables & Implementation Plan
status: completed
updated: 2026-11-20
created_by: rmValdez
updated_by: [rmValdez]
---

# Next.js 16.4.6 Security Upgrade Deliverables & Implementation Plan

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/rmValdez/2026-11-19-nextjs-security-upgrade/deliverables.md`.

## 1. Affected Repository & Artifacts

- **Repository:** `fox-passport-republic-app`
- **Files Modified:**
  - `package.json`
  - `pnpm-lock.yaml`
  - `next.config.mjs`

## 2. Checklist & Implementation Tasks

- [x] Duplicate-work check on local and remote branches / PRs.
- [x] Create separate Git worktree for isolated dependency upgrade.
- [x] Upgrade `next` from `16.4.2` to `16.4.5` (PR #358).
- [x] Upgrade `next` from `16.4.5` to `16.4.6` (PR #359).
- [x] Set `experimental.agentUpgrade: "security"` in `next.config.mjs`.
- [x] Verify type checking (`pnpm exec tsc --noEmit`): 0 errors.
- [x] Verify ESLint (`pnpm run lint`): 0 errors.
- [x] Verify production build (`pnpm run build` / `next build --webpack`): 51/51 routes generated.
- [x] Run unit & integration test suite (`pnpm run test`): 153/154 files passed.
- [x] Verify vulnerability audit (`pnpm audit`): GHSA-mfr8-8qww-v76h and GHSA-vc7v-qv4w-wrv8 resolved.
- [x] Merge PR #359 into `staging` (commit `b46c6fd3`).
- [x] Deploy `staging` to `dev.foxpassport.com` via GitHub Actions `Deploy Dev` (run #44548438595, #44555425764).
- [x] Confirm live site health: `https://dev.foxpassport.com/` returns HTTP `200`.

## 3. Acceptance Criteria

- [x] Exact target version `16.4.6` installed in `package.json` and lockfile.
- [x] `experimental.agentUpgrade = "security"` active in `next.config.mjs`.
- [x] Zero Next.js security vulnerabilities remaining.
- [x] All 51 application pages build cleanly in production.
- [x] Live test environment online and serving patched release.
