---
title: Mobile integration test suite (mobile#582) — diagrams
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: []
---

# Mobile integration test suite — diagrams

In plain words: a robot opens the real app on a phone, signs in, and visits every main screen in each Foxer space, failing if any screen crashes.

```mermaid
flowchart LR
  A[Phone] --> B[Welcome and sign-in screens]
  B --> C[Sign in to the test site]
  C --> D[Citizen, Passport, Rewards]
  D --> E[Venue, Event, Provider, Organizer spaces]
  E --> F[Sign out]
```
