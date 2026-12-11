---
title: Private document storage security
status: done
updated: 2026-12-12
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Private document storage security

## Status and resume point

- **State:** implementation verified; delivery pending manual PR creation
- **Done so far:** Confirmed API issue [#679](https://github.com/FORHU/fox-passport-republic-api/issues/679) is open, assigned to rmValdez and on the FoxPassport project board; moved it to `In progress`. Reviewed the source fallback, public media-bucket policy, deployment workflow and exposure paths. Created isolated branch `fix/private-document-storage-security` at staging commit `3c45881af238250d8bde2224d9c9aa6823941c3e`; this was the latest staging SHA when the branch was created. Implemented production fail-closed validation, dev deployment variable wiring, removal of the arbitrary-key download URL route and safe proof-of-funds projection. Added three focused test files (six cases); all focused tests passed. `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm build`, `pnpm test`, and `git diff --check` passed. Full suite: 329 files passed, 1 skipped; 4,360 tests passed, 17 skipped. Lint produced 6 existing warnings; RBAC validation had zero banned-guard hits and reported the existing route inventory.
- **Next steps:** Create the code PR through the project's manual `/commit-pr-workspace` workflow when requested. Do not deploy until a dedicated private bucket is confirmed and configured. Keep existing documents on shared dev infrastructure out of scope until separately inventoried.
- **Working branches:** Library `docs/rmValdez-foxpassport-workspace`; API `fix/private-document-storage-security` in `active_workspace/_wt-private-document-storage-security`, with verified uncommitted implementation changes.
- **PR mode:** `manual`; PR creation is pending `/commit-pr-workspace`. Do not merge without approval.
- **Issues:** API #679 (https://github.com/FORHU/fox-passport-republic-api/issues/679), board status `In progress`.
- **Blockers and open questions:** The API repository/staging Actions variable inventory had no `AWS_S3_PRIVATE_BUCKET` variable. A dedicated non-public, no-CDN bucket and its environment value must be provisioned before deployment. No shared or production storage access is authorized. API #699 post-merge CI passed (run 48884154495).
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

- **In scope:** API issue #679; production config fail-closed validation; deployment variable wiring; removal of the open link endpoint; safe response projection; isolated regression coverage.
- **Out of scope:** Bucket provisioning or policy changes, access to shared/production object storage, moving existing documents, schema changes and changes to role-review business rules.

## Acceptance criteria

- Production startup rejects missing or media-alias private bucket configuration.
- `/s3/get-cloudfront-url` is removed.
- User role-request responses omit the private `storageKey`.
- Authorized document upload and review-link behavior remain covered.
- Required API validation passes. Code PR creation is pending the manual workflow; do not merge without approval.

## Testing requirements

Run all five checks required by API `AGENTS.md`: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, and `pnpm build`. Use isolated local storage only; do not infer deployment readiness from unit tests.

## Dependencies and open questions

- A dedicated private bucket must exist with no public-read policy and no CDN; its name must be available as `AWS_S3_PRIVATE_BUCKET` in the `staging` environment.
- The host-provided dev environment file must be checked by an authorized infrastructure owner to determine whether it contains the missing variable; this task does not access that shared host.
- Already-uploaded dev documents require a separate inventory/migration follow-up.

## Implementation notes

The existing S3 utility documents the media bucket as CDN-readable and currently falls back to it for private files when `AWS_S3_PRIVATE_BUCKET` is missing. The existing API issue also records the unrestricted link route and `storageKey` projection. Preserve separate staging and production delivery gates.

## QA outcomes

- Implemented on isolated branch `fix/private-document-storage-security`: production rejects missing or media-alias private bucket; dev workflow includes `AWS_S3_PRIVATE_BUCKET`; arbitrary-key download route removed; applicant proof-of-funds projection omits storage key while the administrator detail query remains unchanged.
- Focused regressions passed: 3 files, 6 tests. Full API suite: 329 files passed, 1 skipped; 4,360 tests passed, 17 skipped. `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm build`, and `git diff --check` passed. Lint has 6 existing warnings; RBAC validation reported the existing authenticated-route inventory and zero banned-guard hits.
- Validation used disposable loopback-only Postgres/Redis. No production or shared object storage was accessed. Code PR is pending manual creation; no code changes were committed or pushed.
- Library documentation checkpoint commit `5b552f5` was pushed. The Sync workspace knowledge workflow completed successfully (run 48887589210) and synced the documentation to Library staging at `ccb9047`; local Library staging was fast-forwarded.

## Known limitations

No shared bucket access was performed. Whether previously uploaded documents are publicly reachable and whether they need migration remain unverified. The private bucket and staging Actions variable are not provisioned/verified, so the change is not deployed and object-storage behavior remains blocked.
