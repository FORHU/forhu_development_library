---
title: FoxPassport Full-Platform QA Journey and Evidence Guide
status: active
updated: 2026-12-21
created_by: rmValdez
updated_by: []
---

# FoxPassport Full-Platform QA Journey and Evidence Guide

## 1. Plain-Language Summary

This audit is like a safety inspection of a booking marketplace. Test accounts act as Citizens, Foxers, guests, investors and admins. Codex follows real screens and checks whether the server and isolated records agree. A visible screen alone is not proof that a booking, payment or permission worked.

## 2. User Journey

~~~mermaid
flowchart TD
  Start[Choose approved journey] --> Role[Sign in as synthetic role]
  Role --> Preconditions[Confirm relationship and test data]
  Preconditions --> Action[Perform real UI action]
  Action --> Expected{Expected result?}
  Expected -->|Allow| Verify[Check screen, API and isolated DB]
  Expected -->|Deny| VerifyDenied[Check denial and no leaked data]
  Verify --> Evidence[Save screenshot and revision]
  VerifyDenied --> Evidence
  Evidence --> Status[Record PASS / FAIL / BLOCKED / NOT TESTED]
  Status --> Next[Continue to next executable scenario]
~~~

## 3. How the Parts Connect

~~~mermaid
flowchart LR
  User[Citizen / guest / Foxer / admin] --> Web[Web UI]
  User --> Mobile[Mobile UI]
  Web --> API[Codex API]
  Mobile --> API
  API --> QAData[(Isolated QA database)]
  Web --> Evidence[Evidence report]
  Mobile --> Evidence
  API --> Evidence
  QAData --> Evidence
  Evidence --> Remediation[Claude owns fixes]
  Remediation --> Retest[Codex independently retests]
~~~

## 4. Evidence Guide

| Evidence | Meaning |
|---|---|
| Visible UI result | What a person actually saw and could do |
| API response | Whether the server allowed or rejected a request |
| Isolated database state | Whether the expected QA record changed |
| Screenshot and exact commit | Which screen and revision the observation belongs to |
| Scenario status | Pass, fail, blocked, not tested or not applicable |

A fixture is not proof of a customer journey. A placeholder payment reference is not proof of payment. A quote comparison on an open PR is not proof that a correction is on staging.
