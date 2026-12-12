---
title: FoxPassport full-system audit (QA, security, architecture, business flows, UI/UX)
status: in progress
updated: 2026-12-12
created_by: rmValdez
updated_by: [rmValdez]
---

# FoxPassport full-system audit

Owner request of 2026-12-12: audit the whole system again from the start, covering every role, feature, business flow and platform. Earlier results are **not** assumed to still hold. This folder is the single place to look for the audit's state; any developer or agent should be able to resume from it.

| File | What it holds |
|---|---|
| [README.md](README.md) | Plan, scope, baseline, environment, method, resume instructions (this file) |
| [inventory.md](inventory.md) | Roles and permissions, web pages, API summary |
| [endpoints.md](endpoints.md) | All 571 API endpoints with their guard and the runtime evidence each has |
| [report.md](report.md) | Interim consolidated report (12 sections) and production-readiness verdict |
| [progress-log.md](progress-log.md) | Dated checkpoints, local test data left behind, next steps |
| [coverage-matrix.md](coverage-matrix.md) | Role coverage matrix and business-flow coverage matrix |
| [findings.md](findings.md) | Findings register: confirmed defects, improvements, resolved decisions and open decisions |
| `evidence/` | Screenshots and run logs (no credentials, no personal data) |

The earlier, narrower audit is in [../FOX_PASSPORT_LOCAL_WEB_APPLICATION_AUDIT.md](../FOX_PASSPORT_LOCAL_WEB_APPLICATION_AUDIT.md). Its findings are inputs to re-check, not results to copy.

## Baseline (audited commits)

| Repository | Ref | Commit |
|---|---|---|
| fox-passport-republic-api | `origin/staging` | `25161fbe375016488ad502ab7db9b9fa976311f0` |
| fox-passport-republic-app (web) | `origin/staging` | `3d36bc931b4af2cd73490b4b7c1dbae1d256ced8` |
| fox-passport-republic-mobile | `origin/staging` | `cfd94e8d1db9d156e5cce03dc27c68a429cf414c` |
| fox-passport-republic-partners-app | out of scope beyond its approved plan; feature work paused | `staging` `80bd3723` |

Open PRs not in the baseline: api#700 (#679 private documents), api#703 (ADR 0015), web#551 (Foxer Score path). When a finding is fixed by one of them, the matrix says so.

## Environment (isolated; nothing shared, nothing production)

| Piece | Where |
|---|---|
| API | worktree `active_workspace/_wt-e2e-api` (detached at the baseline), `http://localhost:6012` |
| Web | worktree `active_workspace/_wt-e2e-web` (detached at the baseline), `http://localhost:6011` |
| Database | `foxpassport_e2e` (+ `foxpassport_e2e_test` for database-backed tests) in the loopback-only container `foxpassport-audit-postgres` (`127.0.0.1:55432`) |
| Redis / mail | `foxpassport-audit-redis` (`127.0.0.1:46379`), Mailpit `127.0.0.1:11025` (UI `18025`) |
| Object storage | LocalStack S3 container `foxpassport-e2e-s3` (`127.0.0.1:59000`), dedicated audit buckets. Synthetic private upload and authorized signed review succeeded. This LocalStack Community instance does not enforce IAM policy or anonymous-access denial; direct-object privacy and URL-expiry enforcement are not verified here. |
| Stripe | Shared **test** account (sandbox). Local servers don't receive its webhooks (no Stripe CLI), so local payment confirmation stays BLOCKED. Hosted Checkout was verified end-to-end on **dev** (api#635). |
| Accounts | Seeded synthetic accounts (`*@example.com`) from the official seed, plus new synthetic accounts created during tests. No real people's data. |

The earlier audit's environment (`_wt-foxpassport-audit-*`, ports 6001/6002, database `foxpassport_audit`) is preserved untouched.

## Method

- **Status per workflow:** PASS, FAIL, PARTIAL, BLOCKED, NOT TESTED, NOT APPLICABLE. Every non-PASS has a reason.
- **Evidence levels** (always stated):
  - **E2E**: real browser or HTTP against the running servers, result confirmed in the database;
  - **API**: HTTP plus database;
  - **Automated**: existing or new tests (mocks named);
  - **Code**: source review only.

  Seeded or simulated coverage is never reported as E2E.
- **Per role:** sign in; dashboard and every route the role should see; mutations it may perform; negative checks: routes, records and actions it must **not** reach (other accounts' records, admin APIs, other roles' tools).
- **Per business flow:** success, failure, cancel, expiry, unauthorized, duplicate and interrupted paths where they apply; concurrent requests where inventory or money is involved.
- **Security:** authN/session, RBAC and object-level authorization (IDOR) across all endpoints that take IDs or keys, sensitive data in responses, uploads and private storage, rate limiting, payment manipulation, webhook signature and replay, audit logging, deletion and privacy. Isolated environment only.
- **UI/UX:** every page at desktop, tablet and mobile widths; console errors, failed requests, loading, empty and error states, keyboard use, basic accessibility; Citizen vs Foxer consistency.
- **Defects:** reproduced, root cause found, existing issues checked, then filed with steps, expected and actual. Intentional behaviour and open business decisions are kept apart from defects.

## Progress

| Phase | State |
|---|---|
| 0. Baseline, environment, inventory | done, 2026-12-12 |
| 1. Role-by-role browser and API pass (all 9 roles) | browser pass done for 12 accounts × 73 pages; role-specific flows partly done (see coverage matrix) |
| 2. Business flows end to end | in progress: booking, payment, webhook, concurrency, cancel, identity done; 20 of 29 flows not yet tested |
| 3. Security sweep (authN on all 493 sign-in endpoints; IDOR on 62, uploads, storage, payments, webhooks) | in progress: private upload/review checked; direct-read denial and expiry blocked by emulator behavior |
| 4. Database and architecture | not started |
| 5. UI/UX and accessibility (all 104 pages × 3 widths) | not started |
| 6. Mobile (emulator; physical device needs a person) | not started |
| 7. Final consolidated report and production-readiness verdict | interim report written 2026-12-12 ([report.md](report.md)); verdict NOT READY |

## Resume instructions

1. Check that the containers are up: `docker ps` shows `foxpassport-audit-postgres`, `foxpassport-audit-redis`, `foxpassport-audit-mailpit` and `foxpassport-e2e-s3`. If `foxpassport-e2e-s3` is gone: `docker run -d --name foxpassport-e2e-s3 -p 127.0.0.1:59000:4566 -e SERVICES=s3 localstack/localstack:3`, then `curl -X PUT http://127.0.0.1:59000/e2e-media` and the same for `e2e-private`.
2. Start the servers. **Don't use `pnpm dev`:**
   - The API's `dev` script runs `kill-port 6002` and would stop the earlier audit's API.
   - The web's `dev` script is fixed to port 6001.

   Instead:
   - **API:** `pnpm exec prisma generate && pnpm exec ts-node --files ./src/server.ts` in `_wt-e2e-api`. Port 6012 comes from its ignored `.env`.
   - **Web:** `pnpm exec next dev -p 6011` in `_wt-e2e-web`.
3. Continue from the first phase above that isn't done, and from the first `NOT TESTED` rows in [coverage-matrix.md](coverage-matrix.md).
4. Record every result in the matrix the same day; file confirmed defects (findings.md and GitHub); add a checkpoint line to the daily report.

### Current checkpoint — private document storage

API PR #700 is being updated under the user's conditional staging-merge authorization. Private operations now fail closed when the dedicated bucket is unset, the signed URL TTL is five minutes, and reviewer link issuance uses the existing AuditLog without recording the URL/key. A synthetic PDF was uploaded through the API service to the local S3-compatible emulator, accessed through the authorized Admin review route, and fetched through the signed URL. The database file row retained an empty public URL and a private key; audit metadata contains no URL/key; bucket ACL/policy had no public grants. LocalStack returned 200 for an unsigned object request because its Community IAM enforcement is disabled, so direct-object denial and expiry behavior are still BLOCKED. Full API test result is pending; deployed bucket configuration and existing confidential documents remain unverified. See [coverage-matrix.md](coverage-matrix.md), [findings.md](findings.md), and the API private-storage task.
