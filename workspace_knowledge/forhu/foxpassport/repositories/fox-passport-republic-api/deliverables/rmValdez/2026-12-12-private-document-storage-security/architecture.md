---
title: Private document storage security
status: active
updated: 2026-12-12
created_by: rmValdez
updated_by: []
---

# Private document storage security

## Objective and scope

Protect government IDs, clearances, proof-of-funds files and other private documents from public media storage and arbitrary signed-in download links. This task implements API issue [#679](https://github.com/FORHU/fox-passport-republic-api/issues/679) in the API repository only.

## Design

- In production, require `AWS_S3_PRIVATE_BUCKET` and reject configuration that points it at `AWS_S3_BUCKET`; fail startup before accepting uploads if it is absent or aliases the public media bucket.
- In every environment, private upload and read operations require a dedicated `AWS_S3_PRIVATE_BUCKET`. Development may start without one so unrelated features remain available, but private operations fail closed rather than fall back to public media.
- Continue using the existing storage provider; store object keys in the database and issue five-minute presigned read URLs only after authenticated reviewer permission checks. Record link issuance through the existing `AuditLog`, without logging the URL or key.
- Pass the dedicated bucket setting through the API's dev deployment workflow. Do not deploy or change GitHub environment values as part of code work.
- Remove the signed-in open-key `GET /s3/get-cloudfront-url` endpoint and its controller method; no web or mobile clients call it.
- Project only approved metadata from a proof-of-funds file in a user's role-request response. Never serialize `storageKey` there.
- Do not change schema, bucket policies, document retention or role-approval rules.

## Integration and risks

The existing `S3Svc.uploadPrivateFile`, `utils/private-files.ts`, role-request review and the `AuditLog` infrastructure remain in place. The deployment currently publishes `AWS_S3_BUCKET`; it must additionally publish `AWS_S3_PRIVATE_BUCKET` from the staging environment variable. A dedicated bucket must exist and have no public access or CDN before deployment.

If that environment prerequisite is not met, production startup should fail closed rather than place sensitive files in media storage. Code and CI completion do not verify or migrate documents already stored on the dev host; that is a separate follow-up.

## Flow

```mermaid
flowchart LR
  Upload[Admin or provider submits private document] --> Config{Dedicated bucket configured?}
  Config -->|No in production| Fail[API refuses startup]
  Config -->|No in development| FailOp[Private operation refused]
  Config -->|Yes| Private[Private S3 bucket]
  Private --> Key[Database stores private storage key]
  Key --> Auth{Authorized reviewer?}
  Auth -->|No| Deny[No document URL]
  Auth -->|Yes| Signed[Short-lived signed read URL]
  Public[Public media bucket] -. never used for private documents .-> Upload
```

## Security boundaries

Only authorized review routes may mint five-minute links from private storage. Public listing media remains in `AWS_S3_BUCKET`. Request responses must not expose the private key. Existing bucket provisioning, access enforcement and uploaded-file inventory remain operational prerequisites, not application-created resources.
