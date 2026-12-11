---
title: Private document storage security guide
status: active
updated: 2026-12-12
created_by: rmValdez
updated_by: []
---

# Private document storage: plain-language guide

## What changes

Identity and financial proof files belong in a locked cabinet. Public event photos belong in a public gallery. The API must refuse to open if the locked-cabinet location is missing, must not hand out a download link for any file key, and must not include the cabinet's key in ordinary profile responses.

## User and reviewer flow

```mermaid
flowchart TD
  Submit[User submits a private document] --> Setup{Private storage is configured?}
  Setup -->|No in production| Stop[API will not start]
  Setup -->|Yes| Store[Store only in the private bucket]
  Store --> Request[Authorized reviewer requests access]
  Request --> Check{Reviewer may review this request?}
  Check -->|No| Refuse[Access refused]
  Check -->|Yes| Link[Issue a short-lived review link]
  Link --> Review[Reviewer checks the document]
```

## System view

```mermaid
flowchart LR
  Client --> API[Authenticated API]
  API -->|private upload| PrivateBucket[(Private document bucket)]
  API -->|public listing media only| MediaBucket[(Public media bucket/CDN)]
  API --> Database[(Private storage key and file metadata)]
  Reviewer --> API
  API -->|authorized, short-lived URL| PrivateBucket
  Client -. no arbitrary key-to-link endpoint .-> API
```

## Everyday glossary

| Term | Meaning |
|---|---|
| Private bucket | Locked storage for IDs, clearances and proof-of-funds files. |
| Media bucket | Public storage for listing photos and other public content. |
| Storage key | The internal cabinet address for one stored file; it should not appear in routine API responses. |
| Signed link | A temporary, permission-checked link that expires after a short time. |
| Fail closed | Stop the service rather than risk placing private files in public storage. |

Existing documents on the shared dev host need a separate inventory and migration review; this task does not inspect or move them.
