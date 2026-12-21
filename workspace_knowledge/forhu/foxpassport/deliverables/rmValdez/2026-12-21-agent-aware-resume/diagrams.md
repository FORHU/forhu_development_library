---
title: Agent-aware resume workflow — visual guide
status: proposal
updated: 2026-12-21
created_by: rmValdez
updated_by: []
---

# Plain-language summary

Resume should work like a dispatcher with separate queues for each agent. It checks what each agent is responsible for, what tasks are ready, and what local workspaces are safe to use. A network outage changes which actions are possible; it does not erase the whole queue. If a task is blocked, the dispatcher records why and tries the next independent task.

## Resume and continue

```mermaid
flowchart TD
    A[Start resume] --> B[Identify agent and project]
    B --> C[Load that agent checkpoint]
    C --> D[Discover tasks, boards, locks, repos and worktrees]
    D --> E{Can local and remote state be verified?}
    E -->|Yes| N[NORMAL]
    E -->|Remote unavailable; local safe| O[OFFLINE]
    E -->|Ownership or isolation unclear| R[READ_ONLY]
    N --> F[Match assignment, responsibility, priority and dependencies]
    O --> F
    R --> F
    F --> G{Safe eligible task?}
    G -->|No| H{Any independent candidate?}
    H -->|Yes| F
    H -->|No| I[BLOCKED: report exact remaining blockers]
    G -->|Yes| J[Validate lock and workspace]
    J --> K[Execute permitted work]
    K --> L[Validate and save agent checkpoint]
    L --> M{Task complete or handoff?}
    M -->|Yes| P[Apply only authorized PR or handoff actions]
    M -->|No| Q[Record next step and blocker]
    P --> D
    Q --> D
```

## Agent and task routing

```mermaid
flowchart LR
    T[Task records] --> S[Eligibility and dependency checks]
    B[Project responsibility board] --> S
    C[Codex checkpoint] --> S
    H[Claude checkpoint] --> S
    S -->|QA, review, security, live flows| X[Codex queue]
    S -->|Implementation, remediation, Web-first| Y[Claude queue]
    S -->|Assigned elsewhere or conflict| Z[Route / wait; do not claim]
    X --> W[Verified workspace + matching lock]
    Y --> W
```

## Safety boundaries

```mermaid
flowchart TD
    A[Candidate task] --> B{Assignment and project scope match?}
    B -->|No| X[Do not select]
    B -->|Yes| C{Lock readable and non-conflicting?}
    C -->|No or unknown overlap| Y[Block this scope; leave lock untouched]
    C -->|Yes| D{Workspace identity and revision verified?}
    D -->|No| Z[Discover alternatives; never recreate or overwrite]
    D -->|Yes| E{Required remote state verified?}
    E -->|Yes| F[Use NORMAL permissions]
    E -->|No| G{Safe local work remains?}
    G -->|Yes| H[Use OFFLINE or READ_ONLY limits]
    G -->|No| I[Record blocker]
    F --> J[Run only already-authorized actions]
    H --> J
```

## Everyday glossary

| Term | Meaning |
|---|---|
| Agent checkpoint | A private-to-agent progress card that helps recover after a restart. |
| Responsibility profile | The kinds of work an agent normally handles. |
| Assignment | The task-specific agent who is expected to do the work. |
| Execution mode | The set of actions currently safe given available evidence and connections. |
| Dynamic discovery | Looking at actual repositories and worktrees on this machine instead of trusting old path notes. |
| Lock scope | The task or files a lock protects from overlapping work. |
| Handoff | An authorized transfer of task responsibility and lock ownership. |
| Eligible task | A task that matches the agent, is ready, and has a safe workspace and lock. |
| Remote-current claim | A statement that GitHub or another remote was checked successfully at the time reported. |
