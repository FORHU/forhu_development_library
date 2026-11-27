---
title: Partners app foundation (diagrams)
status: active
updated: 2026-11-27
created_by: rmValdez
updated_by: []
---

# Diagrams

## In plain words

Republic Events (`republicevents.com`) is the front office for the people who supply
FoxPassport: Providers who offer services and gear, and Investors who back venues and
events. It is a separate shop front with the same membership card: one FoxPassport account
works on both sites, and everything people do there lands in FoxPassport's records.

## What a Provider or Investor sees

```mermaid
flowchart LR
  A[Visit republicevents.com] --> B[Sign in with FoxPassport account]
  B --> C{Approved?}
  C -->|No| D[Apply: Investor or Provider]
  D --> E[Admin reviews in FoxPassport]
  E --> C
  C -->|Yes| F[Workspace: listings, packages, proposals, investments]
  F --> G[Bookable and visible in FoxPassport]
```

## How the parts connect

```mermaid
flowchart LR
  P[Republic Events site] -->|its own server holds the login| API[FoxPassport API]
  W[FoxPassport web] --> API
  M[FoxPassport mobile] --> API
  API --> DB[(One set of accounts, roles and records)]
```

## Why the login is safe

```mermaid
flowchart TD
  L[Sign in] --> S[Site's server keeps the session key]
  S --> C[Browser gets a locked cookie scripts can't read]
  C --> R[Each request: server adds the key]
  R --> K{FoxPassport checks the role}
  K -->|allowed| OK[Data]
  K -->|not allowed| NO[Refused]
```

## Glossary

| Term | Meaning |
|---|---|
| Republic Events | The new site for Providers and Investors |
| Template | The ready-made starting code the site is built from |
| Proxy | The site's own server passing requests to FoxPassport |
| Session | Proof you're signed in, kept on the server side |
| Role | What you're approved to do: Provider, Investor, admin |
