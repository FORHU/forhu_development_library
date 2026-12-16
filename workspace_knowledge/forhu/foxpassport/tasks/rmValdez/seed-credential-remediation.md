---
title: P0 seed credential remediation (dev)
status: in progress
updated: 2026-12-15
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
agent: Codex     # Implementation owner (transferred from Claude Code 2026-12-15); Antigravity owns independent security review
issues: []
prs: [https://github.com/FORHU/fox-passport-republic-api/pull/800]
---

# P0: seed credentials committed to public repositories

**Restricted: keep details out of GitHub issues, PRs and comments. The code repositories are public; this library is private.** Owner directive of 2026-12-15: treat the committed seed password as compromised; prepare and run a controlled dev remediation; bulk changes need the owner's go-ahead after a dry run. Plan and findings: [seed account correction plan](../../deliverables/rmValdez/2026-12-15-decision-brief/seed-account-correction-plan.md). Plan files: [seed-credential-remediation/](../../deliverables/rmValdez/2026-12-15-decision-brief/seed-credential-remediation/).

## Status and resume point

- **Done on dev (2026-12-15, 08:37 UTC):** `secretary@example.com` (`admin_secretary`, never signed in) lost its password login, with an audit record (`auth.seedLogin.removed`). `admin@example.com` is untouched and is the only admin, so it can't be disabled.
- **Blocked: `admin@example.com` rotation** needs a replacement password from the owner (or the owner's go-ahead for a generated one written to a file only they open). Rotating it signs out its 25 sessions (13 live, including today's team and agent sessions).
- **Bulk dry run on dev (read-only, nothing written):** 16 accounts keep a login with their own new password (15 updated, 1 inserted for `partner@`); 135 `@foxers.ph` accounts never used lose their password login; 123 sessions end across 14 accounts; 3 pending email codes cleared; one audit record each. Waits for the owner.
- **Investigation (read-only):** every seed-account session came from addresses the team's own accounts also use; one expired admin session (2026-11-06) has no recorded address or browser and no audit action that day. The API's audit log covers admin actions only; network and server logs need Clyde.
- **Exposure is wider than the API:** the same password is in the public web repo (`docs/VERIFY.md`, `.claude/settings.json`) and the public mobile repo (end-to-end test default, a unit test mock), and in 8 library files written by others (As3l, eyyannnn, Stripe sandbox guide). Mine are redacted. `admin@`, `user@` and `multirole@` are not flagged `isSeed`. `@foxers.ph` may be a real domain: not checked.
- **Code (committed, pushed, PR open — Antigravity handoff 2026-12-15):**
  - API `fix/seed-credentials-runtime` (`1b92564f` + `origin/staging` merge `81444ca7`), worktree `_wt-api-seedcred`: [PR api#800](https://github.com/FORHU/fox-passport-republic-api/pull/800) **MERGED into `staging`** (`bdf85ae9`, 2026-12-16, owner-approved; **NO Dev execution**). Independent security review passed; local checks + PR CI passed (`8m49s`). Web/Mobile redaction PRs (`_wt-web-seedcred`, `_wt-mob-seedcred`) and Dev execution (pending owner password & bulk rotation approval) remain with Codex.
  - Web `fix/seed-password-runtime`, worktree `_wt-web-seedcred`: the password removed from `docs/VERIFY.md` and the repo's `.claude/settings.json`.
  - Mobile `fix/seed-password-runtime`, worktree `_wt-mob-seedcred`: no default password in the end-to-end test; a dummy in the unit mock. `flutter analyze` clean, the test passes (7/7). Paul to know.
- **Seed repair:** api#793 merged into `staging` at `60a9fb31` before its security review; review fixes in [api#799](https://github.com/FORHU/fox-passport-republic-api/pull/799) (open). Not run on dev.
- **Next action:** re-run the API full suite on `_wt-api-seedcred`; then the owner's decisions: admin password, bulk go-ahead, and committing and opening the three PRs.
- **Last verified:** 2026-12-15.
