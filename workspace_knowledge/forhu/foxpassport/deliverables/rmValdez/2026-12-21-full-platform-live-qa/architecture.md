---
title: FoxPassport Full-Platform Live QA Architecture
status: active
updated: 2026-12-21
created_by: rmValdez
updated_by: []
---

# FoxPassport Full-Platform Live QA Architecture

## 1. Overview

This is an independent verification design, not a product feature. Existing API, Web and Mobile applications are exercised with synthetic identities and isolated Codex data to verify user-visible behavior, authorization and persistence without changing product code or Claude-owned work.

## 2. QA System

- Reviewed inputs: API #841 at 34f465141482d0cbd0aac30c297778423d03a35d; Web #606 at 33eb0d5dcb54d19821c00a51666b780fb82815d0; Mobile #737 at 0c9b714418463d75b54c7b4496992abbe4c5ed50.
- Runtime: Web localhost:6021, API localhost:6002, isolated PostgreSQL foxpassportrepublic_codex_qa on port 5433, Codex Redis. Mobile emulator uses API host 10.0.2.2:6002. Automated tests use a separate database.
- Evidence: role, preconditions, visible actions, API and persisted state, screenshots, exact revision and limitation.
- Safety: synthetic accounts only; no production/shared DB; no real payment/refund.

## 3. Integration and Boundaries

QA observes API contracts and client behavior. It does not change application code, UI, API contracts or business rules. Findings go to the canonical report for Claude remediation. Each finding is distinguished as reproduced, open-PR retested, staging verified or pending.

The API is checked as authorization and financial authority. Client displays are compared with API results. Database reads are isolated; the documented synthetic booking fixture is never treated as a completed booking journey.

## 4. Evidence Flow

~~~mermaid
flowchart TD
  Req[Approved requirements and exact commits] --> Setup[Verify isolated synthetic environment]
  Setup --> UI[Interact with Web or Mobile UI]
  UI --> API[Observe authenticated API response]
  API --> DB[Read isolated persisted state]
  UI --> Shot[Capture screenshot and browser evidence]
  DB --> Compare[Compare expected and observed behavior]
  Shot --> Compare
  Compare --> Matrix[Mark PASS / FAIL / BLOCKED / NOT TESTED]
  Matrix --> Report[Update canonical QA report]
  Report --> Fix[Claude implements approved fixes]
  Fix --> Retest[Codex independently retests]
  Retest --> Report
~~~

## 5. Security Boundaries

- Test role and relationship determine access; UI hiding alone is insufficient.
- Verify allowed and denied paths, including unauthenticated and revoked access.
- Keep exact addresses, guest identities and financial values within the private Library.
- Do not use shared Dev or production DB, Claude services, real provider credentials or actual financial transactions.
- Never classify a mock, fixture or seeded placeholder as an end-to-end transaction.
