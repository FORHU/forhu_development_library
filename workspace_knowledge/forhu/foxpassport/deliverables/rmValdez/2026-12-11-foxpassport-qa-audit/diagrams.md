---
title: FoxPassport QA and Security Audit Guide
status: active
updated: 2026-12-11
created_by: rmValdez
updated_by: []
---

# FoxPassport QA and Security Audit Guide

## 1. What Is This Audit In Plain English?

- **Real-world analogy:** Like testing a pop-up shop with sample customers and play money before opening day.
- **Problem it addresses:** It checks what works, what fails, and what still needs evidence without touching real customer data or money.
- **User impact:** The report helps the team decide what needs fixing and what has not yet been checked.

## 2. Audit Journey

```mermaid
flowchart LR
  Start[Choose pinned staging versions] --> Isolate[Set up disposable local test space]
  Isolate --> Act[Try a user or admin journey]
  Act --> Verify[Check screen, API response, and saved state]
  Verify --> Record[Write observed result and limits]
  Record --> Next[Continue open audit phases]
```

## 3. High-Level System View

```mermaid
flowchart LR
  Browser[Browser with synthetic account] --> Web[Staging web worktree]
  Web --> API[Staging API worktree]
  API --> DB[(Disposable database)]
  API --> Redis[(Disposable Redis)]
  API --> Mail[Local email catcher]
  Browser --> Evidence[Sanitized evidence]
  DB --> Evidence
  Evidence --> Report[Audit report]
```

## 4. Privacy & Safety Decisions

```mermaid
flowchart TD
  Data{Is it synthetic and local?} -->|No| Stop[Do not use it in this audit]
  Data -->|Yes| Test[Run the scoped check]
  Test --> External{Would it cause a real external effect?}
  External -->|Yes or uncertain| Block[Stop and document blocker]
  External -->|No; sandbox only| Verify[Verify and record actual result]
```

## 5. Everyday Glossary

| Term | Plain meaning |
|---|---|
| Staging commit | A fixed snapshot of the code being checked |
| Disposable database | Temporary test records removed with the local test service |
| IDOR | Seeing or changing another user's item by guessing its identifier |
| Webhook | A message sent by a payment service to report an event |
| Mocked payment test | A controlled simulation of payment behavior, not a real payment-provider integration |
