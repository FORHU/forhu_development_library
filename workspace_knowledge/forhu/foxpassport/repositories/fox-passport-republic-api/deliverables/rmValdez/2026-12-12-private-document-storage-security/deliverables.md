---
title: Private document storage security deliverables
status: active
updated: 2026-12-12
created_by: rmValdez
updated_by: [rmValdez]
---

# Private document storage security: execution plan

## Deliverables

1. Production startup validation that requires a distinct private S3 bucket.
2. Dev deployment environment propagation for `AWS_S3_PRIVATE_BUCKET`.
3. Removal of the unrestricted signed-in S3 link endpoint.
4. Safe projection of proof-of-funds file metadata from the caller's role-request response.
5. Regression tests for configuration failure, endpoint removal, response privacy, five-minute links and audit records; local synthetic upload and admin review integration.

## Implementation steps

### Phase 1: Scope and baseline

- [x] Confirm issue #679 is open, assigned and on the FoxPassport project board.
- [x] Create isolated API branch `fix/private-document-storage-security` from latest `origin/staging` (`3c45881a`).
- [x] Preserve existing worktrees and avoid production/shared environment access.

### Phase 2: Storage configuration and route privacy

- [x] Reject production configuration when `AWS_S3_PRIVATE_BUCKET` is absent or equals the media bucket.
- [x] Fail private operations closed in every environment when no dedicated bucket exists; never fall back to public media.
- [x] Add `AWS_S3_PRIVATE_BUCKET` to the dev deployment workflow's project environment publication.
- [x] Remove the open-key CloudFront link route and controller method.
- [x] Return a safe proof-of-funds file projection without `storageKey`.

### Phase 3: Regression coverage

- [x] Test production config rejection for an unset or aliased private bucket.
- [x] Verify the removed endpoint returns 404.
- [x] Verify the `getMyRequests` repository projection omits private storage keys; the authorized admin detail query remains unchanged.
- [x] Upload a synthetic PDF through the actual API storage service to an isolated LocalStack bucket; review it through the authenticated admin endpoint; confirm signed GET succeeds and the record stores no public URL.
- [x] Confirm the LocalStack bucket has no public ACL grants or bucket policy.
- [ ] Verify unsigned direct-object access is denied. BLOCKED: LocalStack Community returned 200 because its IAM enforcement is disabled; use an isolated backend that enforces authorization.
- [ ] Verify the five-minute link becomes unusable after expiration. The generated app link contains `X-Amz-Expires=300`; expiration enforcement is not yet verified against an S3 backend that validates signatures.

### Phase 4: Quality gates

- [x] Run `pnpm validate`.
- [x] Run `pnpm validate:rbac`.
- [x] Run `pnpm lint`.
- [x] Run `pnpm test`; 332 files passed, 2 skipped; 4,370 tests passed, 18 skipped.
- [x] Run `pnpm build`.
- [x] Run `git diff --check` and review the branch diff.

### Phase 5: Delivery gate

- [ ] Confirm a dedicated dev private bucket exists, has no public-read policy or CDN, and its name is configured in the staging environment. BLOCKED; Actions variable inventory has no `AWS_S3_PRIVATE_BUCKET`.
- [x] Keep deployment and existing-file migration blocked until those infrastructure prerequisites are verified.
- [x] Confirm the existing staging PR #700 is linked to issue #679.
- [x] Commit and push the reviewed implementation to PR #700 at `5d491114`; required GitHub CI passed (run `48905353430`). The PR is open and mergeable; no review decision is recorded.
- [ ] Merge #700 to staging only if all applicable security criteria, required reviews and CI pass; user authorized this conditional merge. Production deployment remains separate.

## Acceptance criteria

- Production cannot start with a missing or public-media-alias private bucket.
- The unrestricted `/s3/get-cloudfront-url` route is gone.
- Role-request responses never serialize `storageKey` for proof-of-funds files.
- Authorized document upload and review-link paths use a dedicated private bucket, five-minute URLs and `AuditLog` entries without storing URLs/keys.
- No production or shared storage is accessed or modified during local validation.
