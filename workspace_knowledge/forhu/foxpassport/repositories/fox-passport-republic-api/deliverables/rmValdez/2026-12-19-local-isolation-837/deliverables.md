---
status: active
updated: 2026-12-19
created_by: rmValdez
updated_by: [rmValdez]
---

# Execution plan

- [x] Obtain owner exception, inspect issue/PRs and prepare isolated worktree.
- [x] Extract shared database host policy; guard API, Prisma, seeds and every spec.
- [x] Guard all Redis pattern cleanup; remove dev port killing.
- [x] Verify dotenv fallback and override paths, opt-in, seed compatibility and Redis index checks.
- [x] Run architecture, RBAC, lint, full tests and build; review diff.
- [x] Open API PR #838 to staging after local verification; no merge.
- [x] CI passed on API PR #838 (run 50428304833), including automatic preview checks.
- [ ] Owner review and coordinated live dual-API verification.
