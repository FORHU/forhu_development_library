---
title: Private document storage security
status: done     # implementation scope closed 2026-12-15 (owner); CloudFront exposure open under api#737, not security-verified
updated: 2026-12-15
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
agent: Claude Code     # Codex: not yours; skip this task on resume
---

# Private document storage security

## Status and resume point

- **CLOSED (owner, 2026-12-15): storage implementation scope complete and verified on dev; NOT security-verified.** Restored: one bucket (`AWS_S3_BUCKET`), per-user folders `users/<id>/private/` kept, no separate private bucket. api#771 + api#777 released via api#778 (`main` `b60e9fff`), Deploy Dev success; dev smoke tests 12/12 (Foxer applications, identity verification, admin lists and 5-minute links, refusals). No further storage application changes and no private-bucket redesign (owner).
  - **Open security finding (separate, api#737):** CloudFront serves documents under `users/*/private/*` without a signature (dev test: CDN 200, direct S3 403). Fix is AWS configuration only (Clyde). Recommended before real identity documents are accepted from users. Also still open: A6, documents uploaded before 2026-10-01 stored as public media (deferred).
- **Earlier entry (2026-12-15, morning):** **the dedicated private bucket stays on hold; documents use the existing (old) bucket.** Owner D10, final (2026-12-14): one bucket and one setting, `AWS_S3_PRIVATE_BUCKET` removed, documents in `AWS_S3_BUCKET` under `users/<id>/private/`. The remaining work only restores saving documents to the old bucket: on `main`/dev today, api#700 requires a private bucket that was never created, so document uploads and the admin application list fail there until api#771 + api#777 are released.
  - **Code:** api#771 and app#566 are merged into `staging`. The final change is PR [api#777](https://github.com/FORHU/fox-passport-republic-api/pull/777) (`fix/737-one-bucket-setting`, worktree `_wt-api-737b`), `Closes #737`, checks pass locally and GitHub CI passes (Lint, Build & Test; Vercel), not merged.
  - **2026-12-15 (owner-authorized):** api#777 merged into `staging` (`cab46a29`), **after** the `staging` → `main` release API #776 (`77a0d799`), so dev still runs with documents off (variable unset, fails closed). **The next API `staging` → `main` release ships #777 and switches uploads on: do not release it until Clyde's rule is verified.**
  - **Local test before involving Clyde (owner, 2026-12-15):** merged `staging` `cab46a29`, detached worktree `_wt-api-777-check`, database `foxpassport_t777_check`, local MinIO bucket `fp-media-777` that anyone can read (like the old media bucket), synthetic images, seeded accounts. **Saving works on the old bucket:** identity verification 201; Event Foxer application with 5 documents 201, stored under `users/<id>/private/`; admin role-request list 200 (6 signed links) and identity list 200; signed link opens (200) and lasts 300 s; applicant and other user 403, signed out 401. **But with no rule, a stored document opens without a signature (200)**, as it did before api#700. With the one Deny on `users/*/private/*` added locally: unsigned read 403, signed link still 200, public media still 200. Local MinIO, not AWS and no CDN; on AWS the Deny must exempt the API role (infra checklist). Script: scratchpad `check777.mjs` (not kept).
  - **Released to dev (owner-approved, 2026-12-15, without the bucket rule):** release PR [api#778](https://github.com/FORHU/fox-passport-republic-api/pull/778) merged to `main` `b60e9fff`; Deploy Dev success; `/api/health` 200.
  - **Dev smoke test (2026-12-15, seed Citizen `user@example.com`, seed admin, 1×1 synthetic images): 12 of 12 pass.** Identity verification 201; Event Foxer application with 5 documents 201, keys under `users/<id>/private/`; admin role-request list 200 and identity list 200; signed link opens (200), 300 s; applicant and other user 403, signed out 401. Only links from the test account's own entry were opened.
  - **Exposure on dev:** direct S3 unsigned GET of the test document **403** (the bucket itself is not public); **CloudFront unsigned GET of the same key 200** (`d2uywbslpln2xw.cloudfront.net/users/<id>/private/…`). The only gap is the CDN: anyone with the CDN link can open a private document. Fix needs AWS access (CloudFront behavior or bucket-policy Deny for the CDN on `users/*/private/*`); no code change.
  - **Cleanup:** test Event Foxer application withdrawn (200). The test identity verification stays pending (no withdraw route): an admin can reject it. The account's older providerFoxer application was left as it was.
  - **Next, in order:** (1) done; (2) Clyde applies and verifies the bucket-policy Deny on `users/*/private/*` (6 steps, [infra checklist](../../../../audits/system-audit-2026-12-12/infra-checklist-private-storage.md)) **before** `staging` is released to dev, because uploads switch on with this change; (3) owner releases; (4) Claude Code runs the dev smoke tests listed in the next-action entry below.
  - **Owner of this task:** Claude Code. Codex: not yours (see `codex-issue-fixes.md`, Not yours).

- **CURRENT (owner, D10 revised again, 2026-12-14, latest):** "Retain the existing AWS S3 bucket. The dedicated private bucket initiative is deferred. Align document storage with the existing infrastructure while preserving ownership, authorization, audit logging, and appropriate object-level access protection." A7 revised: restore the flows rather than suspend them. C1/C2 (api#773, api#774) superseded, on Backlog, code kept local; no C3.
  - **Confirmed root cause:** api#700's `readPrivateBucketEnv` refuses `AWS_S3_PRIVATE_BUCKET` equal to `AWS_S3_BUCKET`, and dev runs with the variable unset (`ALLOW_MISSING_PRIVATE_BUCKET=true`), so every document operation fails closed and the admin application list fails when it tries to link a stored document.
  - **Before #700:** with no private bucket set, documents went to the media bucket under `users/<id>/private/` (from 2026-10-01; before that as ordinary media under `users/<id>/uploads/`, A6). **After #700:** a separate bucket was required, and none exists.
  - **Fix:** [api#771](https://github.com/FORHU/fox-passport-republic-api/pull/771), revised: drops the equality refusal only. Runtime probe removed (owner: no runtime probes; the policy protects). Same keys, authorization, 5-minute links, audit; production still refuses to start without the variable. Files: `src/config.ts`, `src/utils/private-bucket-env.ts`, `src/utils/s3.ts` (comments), `tests/private-bucket-env.spec.ts`.
  - **Security trade-off (owner to confirm):** without the probe, nothing in code stops documents going to a publicly readable prefix if the variable is set before the bucket policy. Mitigation: the documented order (policy, check, then variable) in the [infra checklist](../../../../audits/system-audit-2026-12-12/infra-checklist-private-storage.md).
  - **Infrastructure needed (owner go-ahead, then Clyde):** one Deny statement on the media bucket for `users/*/private/*` except the API role; then `AWS_S3_PRIVATE_BUCKET` = media bucket name on dev.
- **Done 2026-12-14 (owner kept 5-minute links):**
  - [api#771](https://github.com/FORHU/fox-passport-republic-api/pull/771) revised, merged with latest `staging` (`44383899`), pushed, **ready for review** (not merged). Checks: validate, validate:rbac, lint, build pass; tests 350 files, 4,496 passed, 0 failed.
  - Local MinIO (bucket readable by anyone plus the Deny on `users/*/private/*`), isolated `foxpassport_e2e`, applicant `org.lea`: 18 of 18 checks pass. Foxer application 201 with 5 documents under the applicant's private prefix; identity verification 201; supporting upload 201 with no URL/key; all 8 documents 403 unsigned; public media 200; admin lists 200 with signed 300 s links that open; each link audited; applicant, other user and Admin Secretary 403; other user can't mint a link (404). Not AWS and no CDN.
  - Admin web: [app#565](https://github.com/FORHU/fox-passport-republic-app/issues/565), PR [app#566](https://github.com/FORHU/fox-passport-republic-app/pull/566) (`fix/565-admin-document-links`, worktree `_wt-app-565`): expired links refreshed on demand (list fetched again when links are older than 4 minutes, before a review, preview or new tab opens); review state kept; no polling, no API change. Checks: validate, lint, type-check, test (277 files, 1,996), build pass.
- **Merged into `staging` (owner-authorized, 2026-12-14):** api#771 `ba77d2f0`, app#566 `a936ce73` (app#565 closed, board Dev - Done). api#737 stays open until the bucket rule is applied and verified.
- **Existing limitation:** the dev EC2 instance role is shared by every project's dev environment; those services keep their current read access. Future hardening, not this task.
- **FINAL (owner, 2026-12-14): remove `AWS_S3_PRIVATE_BUCKET` entirely.** Branch `fix/737-one-bucket-setting` (worktree `_wt-api-737b`, from `staging` `ba77d2f0`): documents always use `AWS_S3_BUCKET`; removed `src/utils/private-bucket-env.ts` and its spec, the opt-in LocalStack private-bucket spec (it tested a separate bucket), the variable and `ALLOW_MISSING_PRIVATE_BUCKET` from `deploy-dev.yml` and `.env.example`; account deletion removes documents from the one bucket. Checks running on isolated DB `foxpassport_t737b_test`; then commit, push, PR to `staging` (not merged).
- **Release order matters now:** with no variable, uploads switch on as soon as this change reaches dev. Clyde's 6 steps (rule plus S3/CDN/role/public checks; [infra checklist](../../../../audits/system-audit-2026-12-12/infra-checklist-private-storage.md)) must pass **before** that release.
- **On hold, pushed for reference (no PRs):** C1 `fix/773-admin-list-unavailable-documents` `0ba5066a`, C2 `fix/774-document-uploads-503` `86c5adf5`.
- **2026-12-15:** `fix/737-one-bucket-setting` `1f4af982` checks pass locally (validate, validate:rbac, build; lint 0 errors/6 existing warnings; vitest 349 files, 4,490 passed on `foxpassport_t737b_test`; the first run failed only because the audit Postgres container had stopped, restarted). PR [api#777](https://github.com/FORHU/fox-passport-republic-api/pull/777) opened to `staging`, `Closes #737`, not merged.
- **Very next action:** owner review/merge of api#777; Clyde's 6 steps (before any release to dev); owner release; dev smoke tests (Foxer application, identity verification, supporting upload, Event Coordinator application, admin list, document viewing, expired-link refresh, approve/reject, anonymous and unauthorized access refused, public media; synthetic documents).


### History (older entries, superseded by **Now** above; read only when needed)

- **DEFERRED (owner decision D10, revised 2026-12-14):** "Private storage initiative deferred. Existing storage infrastructure retained. Proposed dedicated and shared-bucket protection implementations are not proceeding at this time. Existing compatibility and security risks remain subject to review." api#737 is deferred (comment posted, board Backlog; Clyde asked to hold). [api#771](https://github.com/FORHU/fox-passport-republic-api/pull/771) is deferred and must not be merged: converted to draft and kept open with its verification. Register A6 (documents uploaded before 2026-10-01) is deferred, and its exposure stays an **open security risk**.
- **api#700 compatibility review (2026-12-14, Claude Code)**, on `staging` `6f2299a8` (same storage code as `main`), isolated database `foxpassport_e2e`, private bucket unset with `ALLOW_MISSING_PRIVATE_BUCKET=true` as on dev:

  | Workflow | Result | Users see |
  |---|---|---|
  | Foxer application (`POST /role-requests/apply`, 5 documents) | **Unavailable:** 400, nothing saved | "AWS_S3_PRIVATE_BUCKET is not set. Refusing to handle confidential documents." |
  | Identity verification (`POST /identity-verification`, ID + selfie) | **Unavailable:** 400, nothing saved | Same message |
  | Private document upload (`POST /files/upload-private`: clearances, proof of funds, CV) | **Unavailable:** 500 | Same message |
  | Admin list of Foxer applications (`GET /role-requests/list`, any status filter) | **Broken: 500 for the whole list** as soon as any listed application has a stored private document | Admins can't see or open any application |
  | Admin list of identity verifications | 200 while none has a private document; by the same code, 500 once one does | — |
  | Public media upload (`POST /files/upload-direct`) and its public URL | **Works:** 201, URL 200 | — |

  - **Merged storage changes (#700, on `main` since 2026-12-13):** documents only to `AWS_S3_PRIVATE_BUCKET` (no media-bucket fallback), keys never returned, 5-minute links for admins only, link audit, the any-key CDN link route removed, production refuses to start without the variable unless `ALLOW_MISSING_PRIVATE_BUCKET=true` (set by the dev deploy). **Required variables:** `AWS_S3_BUCKET` for media; `AWS_S3_PRIVATE_BUCKET` for documents, so documents stay off while it's unset.
  - **Knock-on effects:** no new Foxer of any kind, no new identity verification, and no new Event Coordinator (that needs an approved Provider application with a clearance file). Ownership (`uploadedBy`), authorization and audit are intact, and nothing is exposed by the current behaviour. Dev is likely affected now: documents uploaded between 2026-10-01 and the #700 release were stored as private files, which is what breaks the admin list. Confirm by opening the Foxer applications list in the dev admin app.
  - **Minimum compatibility changes (proposed, need owner approval; no new storage architecture, no rollback of #700, no anonymous access):**
    - **C1:** the admin application and identity lists show the applications even when a document link can't be made. That document is marked "unavailable" with no link, and nothing is audited, since no link is issued. This restores the admin's ability to see, hold or reject applications; documents still can't be viewed.
    - **C2:** the three upload routes answer 503 with a plain message ("Foxer applications and ID verification are temporarily unavailable"), instead of a 400/500 that names a server setting.
    - **C3 (optional, web/mobile owners):** hide or disable the apply and verify buttons with the same notice.
    - **Not recommended:** pointing `AWS_S3_PRIVATE_BUCKET` at the media bucket. That would store new identity documents in the publicly served bucket with nothing protecting the prefix, now that the protection is deferred.
- (Superseded) owner decides on C1–C3 (register A7).

- **Update (2026-12-14, Claude Code): rescoped by owner decision D10.** The dedicated private bucket is **deferred**; documents stay in the existing media bucket under `users/<id>/private/`, protected by the API's ownership and role checks, audited 5-minute links, and one bucket-policy Deny for everyone but the API role. Review of api#700 on `staging` `273daf3`: keys, authorization, links and audit already meet D10. Two gaps: the code refuses the media bucket as the document bucket (so uploads are off on dev), and nothing yet blocks direct anonymous or CDN reads of the private prefix. Design, proposed code change, policy statement and checks: [infra checklist](../../../../audits/system-audit-2026-12-12/infra-checklist-private-storage.md).
  - **Implemented (owner approved 2026-12-14):** branch `fix/737-documents-in-media-bucket` (worktree `_wt-api-737`, from `staging` `6f2299a8`), PR [api#771](https://github.com/FORHU/fox-passport-republic-api/pull/771), refs api#737. `AWS_S3_PRIVATE_BUCKET` may name the media bucket. The removed refusal is replaced by a runtime check (`src/utils/private-prefix-check.ts`): before any document is stored or linked, the API writes a probe under `users/_storage-check/private/` and reads it unsigned over S3 and the CDN. Only a 4xx passes; anything else fails closed with a generic message. `ALLOW_MISSING_PRIVATE_BUCKET` stays in the dev deploy. Verified on the isolated MinIO (shared bucket):
    - open bucket: refused, nothing stored;
    - with the Deny: upload accepted under `users/<id>/private/`, rows owned by the applicant, unsigned reads 403, public media 200;
    - admin's links open, last 300 s and are refused at 334 s; links audited;
    - applicant, another user and the Admin Secretary refused; cross-user link 404.
  - **Finding:** documents uploaded before 2026-10-01 used the public upload path (`users/<id>/uploads/`, public link saved) and were never moved. Posted on api#737; register A6.
  - **Superseded next action:** the owner approves the small API change (accept the media bucket's name in `AWS_S3_PRIVATE_BUCKET`, drop `ALLOW_MISSING_PRIVATE_BUCKET` from the dev deploy, update two env tests). Then Clyde adds the Deny statement and sets the dev variable, and Claude Code runs the read-only verification on dev. api#737 is rescoped to this. The older bullets below are history.

- **Update (2026-12-13, Claude Code):** PR #700 is merged into `staging` (`4fe3e524`) and released to `main` in #740. Before merging, `staging` was merged into the branch (`9643141c`): one conflict in `src/modules/s3/s3.controller.ts`, resolved by keeping the removal of the open `getGetUrl` route; full suite 4,453 passed, CI green. Issue #679 is closed.
  - Dev has no private bucket, so the strict startup check stopped the dev API (502, api#741). #742 / #743 let the dev deploy start while `AWS_S3_PRIVATE_BUCKET` is unset; confidential uploads and links fail closed there.
  - **Remaining:** api#737 (In progress): the infra admin creates the private bucket, grants the API role access, sets the repository variable `AWS_S3_PRIVATE_BUCKET` (not SSM; each deploy overwrites it) and re-runs Deploy Dev. Then verify anonymous-read denial and signed-link expiry on dev, and check whether existing documents sit in the public bucket.

- **State:** local implementation is complete and pushed to existing API PR #700. Required CI passed on commit `5d491114` (run `48905353430`); the PR remains open. Storage deployment, direct-object denial and signed-link expiry verification remain blocked.
- **Done so far:** Confirmed API issue [#679](https://github.com/FORHU/fox-passport-republic-api/issues/679) and reviewed the source fallback, public media-bucket policy, deployment workflow and exposure paths. Created isolated branch `fix/private-document-storage-security` at staging commit `3c45881af238250d8bde2224d9c9aa6823941c3e`; this was the latest staging SHA when the branch was created. The existing PR #700 targets `staging`. Its implementation removes the arbitrary-key link route and private-key response exposure, requires production bucket configuration, and wires the setting into deployment. This continuation removes the development fallback to public media, enforces a five-minute signed-link TTL, records link issuance in `AuditLog`, and adds route plus isolated LocalStack coverage. The synthetic PDF uploaded through the API service, was reviewed through the admin route, and fetched through its signed link. The audit row contains no URL/key. The local bucket had no public ACL grant or bucket policy. The emulator returned HTTP 200 for an unsigned object request because LocalStack Community does not enforce IAM; direct-object denial is therefore not verified. Full API suite and required local quality gates pass. Commit `5d49111438860960eda393424975ab1c8b0761f3` is pushed to PR #700. GitHub confirms the PR open, based on `staging`, mergeable, with CI passed (run `48905353430`); no review decision is recorded.
- **Next steps:** Obtain an isolated S3 backend with authorization enforcement to verify anonymous-read denial and signed-link expiry. Merge only if all approved security criteria and any required review are satisfied. Do not deploy or inspect shared/production storage. Keep existing-document exposure and migration assessment blocked until an authorized infrastructure owner can inspect deployed configuration and inventories.
- **Working branches:** Library `docs/rmValdez-foxpassport-workspace`, latest checkpoint commit `bb20e4a` pushed (no Library PR because the task remains in progress); API `fix/private-document-storage-security` in `active_workspace/_wt-private-document-storage-security`, commit `5d491114` pushed to PR #700.
- **PR mode and authorization:** Project mode is `manual`. The user explicitly approved updating and conditionally merging PR #700 into `staging` after review, passing required CI, and satisfying the storage security criteria. This does not authorize production deployment or changes to shared infrastructure.
- **Issues:** API #679 (https://github.com/FORHU/fox-passport-republic-api/issues/679), board status `In progress`.
- **Blockers and open questions:** The API repository/staging Actions variable inventory had no `AWS_S3_PRIVATE_BUCKET` variable. A dedicated non-public, no-CDN bucket and its environment value must be provisioned before deployment. LocalStack Community cannot verify that anonymous object reads are denied; use an AWS-compatible isolated account or emulator with authorization enforcement before merge. Existing deployed document locations and accessibility remain unverified. No shared or production storage access is authorized. API #699 post-merge CI passed (run 48884154495).
- **Last verified:** 2026-12-12

## Objective

Keep government IDs, clearances, proof-of-funds files and other private documents out of public media storage; remove the unrestricted signed-in file-link endpoint; and avoid exposing private storage keys in role-request responses.

## Affected repositories

- `fox-passport-republic-api`: storage configuration, S3 routes/services, role-request projection and deployment environment publication.

## Deliverables & Architecture Reference

- **Architecture:** [architecture.md](../../deliverables/rmValdez/2026-12-12-private-document-storage-security/architecture.md)
- **Execution Plan:** [deliverables.md](../../deliverables/rmValdez/2026-12-12-private-document-storage-security/deliverables.md)
- **Visual Diagrams & Guide:** [diagrams.md](../../deliverables/rmValdez/2026-12-12-private-document-storage-security/diagrams.md)

## Requirements

- **In scope:** API issue #679; fail-closed private bucket selection in all environments; deployment variable wiring; removal of the open link endpoint; safe response projection; five-minute authorized review links and access audit records; isolated regression coverage.
- **Out of scope:** Bucket provisioning or policy changes, access to shared/production object storage, moving existing documents, schema changes and changes to role-review business rules.

## Acceptance criteria

- Production startup rejects missing or media-alias private bucket configuration; all private operations reject missing configuration and never fall back to public media.
- `/s3/get-cloudfront-url` is removed.
- User role-request responses omit the private `storageKey`.
- Authorized document upload and review-link behavior use the existing provider, private bucket, five-minute URLs, and audit link issuance.
- Required API validation and regression checks pass. PR #700 may merge to `staging` only after final review, required CI and all applicable security acceptance criteria pass; production deployment remains separate and unauthorized.

## Testing requirements

Run all five checks required by API `AGENTS.md`: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, and `pnpm build`. Use isolated local storage only; do not infer deployment readiness from unit tests.

## Dependencies and open questions

- A dedicated private bucket must exist with no public-read policy and no CDN; its name must be available as `AWS_S3_PRIVATE_BUCKET` in the `staging` environment.
- The host-provided dev environment file must be checked by an authorized infrastructure owner to determine whether it contains the missing variable; this task does not access that shared host.
- Already-uploaded dev documents require a separate inventory/migration follow-up.

## Implementation notes

The existing S3 media bucket is CDN-readable. Private document operations now fail closed when `AWS_S3_PRIVATE_BUCKET` is absent and reject a value that aliases `AWS_S3_BUCKET`; local startup for unrelated features may continue. Preserve separate staging and production delivery gates.

## QA outcomes

- Existing branch changes: production rejects a missing or media-alias private bucket; the dev deployment workflow accepts `AWS_S3_PRIVATE_BUCKET`; arbitrary-key download route removed; applicant proof-of-funds projection omits its storage key.
- This continuation: no public-media fallback in development; five-minute link TTL; link-issuance `AuditLog` entry without URL or key; unauthorized route checks; synthetic upload, admin review, signed GET, no-public-ACL/no-policy checks in LocalStack. Focused run passed 14/14. Full API suite passed: 332 files, 4,370 tests passed, 18 skipped. Commit `5d491114` is on PR #700; required CI is running.
- `pnpm validate` passed (409 files); `pnpm validate:rbac` passed with zero banned-guard hits and the existing inventory of 171 authenticated routes without `requirePermission` or allow-list entries; lint passed with 0 errors and 6 existing warnings; `pnpm build` and `git diff --check` passed.
- No production or shared object storage was accessed. PR #700 exists; local hardening changes are uncommitted on its branch.
- Library documentation checkpoint commit `5b552f5` was pushed. The Sync workspace knowledge workflow completed successfully (run 48887589210) and synced the documentation to Library staging at `ccb9047`; local Library staging was fast-forwarded.

## Known limitations

No shared bucket access was performed. Whether previously uploaded documents are publicly reachable and whether they need migration remain unverified. The dedicated private bucket and staging Actions variable are not provisioned/verified, so the change is not deployed. LocalStack proves synthetic upload and authorized link retrieval, but cannot verify denial of anonymous direct-object reads; this acceptance criterion remains BLOCKED.
