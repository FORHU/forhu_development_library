# Plain-language guide

## Summary

This audit checks whether FoxPassport is sending more data than needed, and whether an actual change would help people without slowing screens, reducing media quality, changing rankings, or exposing private information. We first measure real requests and identify the cause. A code change is considered only after an owner approves it.

## User and review journey

```mermaid
flowchart TD
    A[User browses feed or media] --> B[Record a fixed, privacy-safe network sample]
    B --> C{Is there a repeatable cost or delay?}
    C -- No --> D[Keep the current behavior and document evidence]
    C -- Yes --> E[Check cause, permissions, quality and user experience]
    E --> F{Owner approves a small change?}
    F -- No --> G[Document and defer]
    F -- Yes --> H[Measure same scenario before and after]
    H --> I{Benefit with regressions clear?}
    I -- No --> J[Rollback or reject]
    I -- Yes --> K[Record measured outcome and release evidence]
```

## System view

```mermaid
flowchart LR
    U[Web / Mobile] --> E[Edge delivery]
    E --> A[API authorization and response]
    A --> D[(PostgreSQL / Redis)]
    A --> S[(S3 media)]
    U --> M[Map provider]
    E --> R[Privacy-safe measurement]
    A --> R
    S --> R
    M --> R
    R --> L[Development Library evidence]
```

## Privacy guard

```mermaid
flowchart TD
    X[Proposed measurement] --> Y{Public route or synthetic file?}
    Y -- Yes --> Z[Measure bytes, status and timing]
    Y -- No --> P{Explicit owner-approved, privacy-safe access?}
    P -- No --> Q[Do not inspect; record the access blocker]
    P -- Yes --> R[Capture aggregate metrics only]
    Z --> T[Do not retain response content]
    R --> T
```

## Glossary

| Term | Plain meaning |
|---|---|
| Baseline | A repeatable measurement of how the system behaves before a change. |
| Transferred bytes | The amount that actually crosses the network for a response. |
| p50 / p95 | Typical and slower-end response times across a set of requests. |
| Cache hit | A saved copy was served without fetching it again from the origin. |
| ETag / 304 | A content fingerprint lets a client ask whether its saved copy is still current. |
| Private object | A document or recording that must only be available through authorized access. |
| Regression | A change that makes another supported behavior worse or incorrect. |
