---
title: Venue upload verification — deliverables
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## [api #484](https://github.com/FORHU/fox-passport-republic-api/issues/484)

1. Confirm the issue on staging.
2. Exercise the direct upload route, inspect the synthetic object in isolated storage, then check the venue and uploader links in the local database.
3. Check tests/s3.upload-validation.spec.ts and tests/venue.draft-required-fields.spec.ts plus the local upload scenario.
4. Record evidence in the [release tracker](../../../../../release-tracker.md). Seek owner review for any code changes.

## Acceptance

Reject missing, malformed and oversized images. Store a valid PNG as WebP and link the returned file to a new venue. No production or shared storage changes.
