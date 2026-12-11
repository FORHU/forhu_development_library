---
title: Private document storage security deliverables
status: done
updated: 2026-12-12
created_by: rmValdez
updated_by: []
---

# Private document storage security: execution plan

## Deliverables

1. Production startup validation that requires a distinct private S3 bucket.
2. Dev deployment environment propagation for `AWS_S3_PRIVATE_BUCKET`.
3. Removal of the unrestricted signed-in S3 link endpoint.
4. Safe projection of proof-of-funds file metadata from the caller's role-request response.
5. Regression tests for configuration failure, endpoint removal and response privacy, plus a review checklist for upload and admin review links.

## Implementation steps

### Phase 1: Scope and baseline

- [x] Confirm issue #679 is open, assigned and on the FoxPassport project board.
- [x] Create isolated API branch `fix/private-document-storage-security` from latest `origin/staging` (`3c45881a`).
- [x] Preserve existing worktrees and avoid production/shared environment access.

### Phase 2: Storage configuration and route privacy

- [x] Reject production configuration when `AWS_S3_PRIVATE_BUCKET` is absent or equals the media bucket.
- [x] Keep the documented non-production fallback behavior.
- [x] Add `AWS_S3_PRIVATE_BUCKET` to the dev deployment workflow's project environment publication.
- [x] Remove the open-key CloudFront link route and controller method.
- [x] Return a safe proof-of-funds file projection without `storageKey`.

### Phase 3: Regression coverage

- [x] Test production config rejection for an unset or aliased private bucket.
- [x] Verify the removed endpoint returns 404.
- [x] Verify the `getMyRequests` repository projection omits private storage keys; the authorized admin detail query remains unchanged.
- [ ] Verify private uploads against a real private bucket; BLOCKED until the bucket is provisioned. No shared or production storage was accessed.

### Phase 4: Quality gates

- [x] Run `pnpm validate`.
- [x] Run `pnpm validate:rbac`.
- [x] Run `pnpm lint`.
- [x] Run `pnpm test` (329 files passed, 1 skipped; 4,360 passed, 17 skipped).
- [x] Run `pnpm build`.
- [x] Run `git diff --check` and review the branch diff.

### Phase 5: Delivery gate

- [ ] Confirm a dedicated dev private bucket exists, has no public-read policy or CDN, and its name is configured in the staging environment. BLOCKED; Actions variable inventory has no `AWS_S3_PRIVATE_BUCKET`.
- [x] Keep deployment and existing-file migration blocked until those infrastructure prerequisites are verified.
- [ ] Create a staging PR linked to API issue #679 using manual PR mode; do not merge without user authorization.

## Acceptance criteria

- Production cannot start with a missing or public-media-alias private bucket.
- The unrestricted `/s3/get-cloudfront-url` route is gone.
- Role-request responses never serialize `storageKey` for proof-of-funds files.
- Authorized document upload and review-link paths remain covered by regression checks.
- No production or shared storage is accessed or modified during local validation.
