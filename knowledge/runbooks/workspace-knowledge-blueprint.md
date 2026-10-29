# Workspace Knowledge Blueprint & Operational Guide

The definitive specification for organizing, tracking, updating, and resolving conflicts in Markdown documentation across projects in `workspace_knowledge/`.

---

## 1. Structural Blueprint

```
workspace_knowledge/
├── README.md                                  ← Index of all Groups
└── <group>/                                   ← Group/Organization (e.g., "forhu", "personal")
    ├── README.md                              ← Group Index of Projects
    └── <project>/                             ← Project / Product Root (e.g., "foxpassport")
        ├── README.md                          ← Project Hub: Stack, Repos, Team, Board, Status
        ├── architecture.md                    ← [Optional] Cross-cutting system architecture
        │
        ├── repositories/                      ← SCOPE: REPOSITORY-SPECIFIC
        │   └── <repo-name>/                   ← Exactly matches active_workspace/<repo-name>
        │       ├── README.md                  ← Setup, commands, branch rules, quirks
        │       └── tasks/                     ← Single-repository task records
        │
        ├── tasks/                             ← SCOPE: PRODUCT-WIDE (Cross-cutting 2+ repos)
        │   └── <task-name>.md                 ← Status & resume contract, scope, QA outcomes
        │
        ├── requirements/                      ← AUTHORITATIVE BUSINESS SPECS
        │   └── <area>.md                      ← Lasting rules, edge cases, permissions
        │
        ├── decisions/                         ← ARCHITECTURAL DECISION RECORDS (ADRs)
        │   └── NNNN-<title>.md                ← Context, evaluated options, chosen path, trade-offs
        │
        └── report_summary/                    ← DAILY PROGRESS SUMMARIES
            └── YYYY-MM-DD-<username>.md       ← Stakeholder summary + team technical details
```

---

## 2. Document-Placement Decision Flow

Document placement separates **ownership (scope)** from **document type**:

```
                       [New Information or Change]
                                    │
                 Is it genuinely reusable across projects?
                                    │
                       YES ─────────┴───────── NO
                        │                      │
                 Goes to `knowledge/`   Identify Knowledge Owner:
                 (e.g., runbooks,              │
                  shared conventions)          ├─ Specific to 1 codebase's mechanics ──> `repositories/<repo-name>/`
                                               └─ Product-wide or cross-cutting rule  ──> Project Root Level
                                                                                               │
                 ┌─────────────────────────────────────────────────────────────────────────────┘
                 │
           Choose Document Type:
                 │
                 ├─ Setup commands, toolchain quirks, repo snapshot?   ───> `README.md`
                 ├─ Persistent business rule, spec, or API contract?   ───> `requirements/<area>.md`
                 ├─ Architectural decision, trade-off, or rationale?   ───> `decisions/NNNN-<title>.md`
                 ├─ In-progress or planned task, handoff, or audit?    ───> `tasks/<task-name>.md`
                 └─ Daily checkpoint summary of work accomplished?     ───> `report_summary/YYYY-MM-DD-<user>.md`
```

> **Key Rule:** A product business requirement (such as a cancellation policy or payout rule) belongs in `requirements/` at the project level, even if currently only one repository implements it. Repository folders hold only codebase-specific mechanics (setup, scripts, local quirks).

---

## 3. Document Authority Hierarchy (Conflict Resolution)

When two sources of documentation disagree, resolve conflicts using this explicit hierarchy:

1. **Executable Code & Tests (in `active_workspace/<repo>/`):**
   * Authoritative source for what the system *actually does right now*.
2. **Requirements Specifications (`requirements/<area>.md`):**
   * Authoritative source for what the system *is intended to do* (business rules, validation rules, acceptance criteria).
3. **Architecture Decision Records (`decisions/NNNN-...md`):**
   * Authoritative record of *why* an approach was chosen and the architectural trade-offs accepted.
4. **Repository README (`repositories/<repo-name>/README.md`):**
   * Authoritative library-side reference for commands, branch conventions, and environment variables.
5. **Task Records (`tasks/<task>.md`):**
   * Authoritative only for the *history, scope, and progress of that specific task*. A task record never overrides a permanent requirement or ADR.
6. **Daily Report Summaries (`report_summary/`):**
   * Stakeholder-facing activity summaries; never technical sources of truth.

---

## 4. Document Lifecycle & The Handoff Contract

### A. Tasks (`tasks/<task>.md`)
* **While In-Progress:** The task file is dynamic. The top **Status and Resume Point** section evolves at every checkpoint.
* **The Handoff Contract (Top Section):**
  Resuming (`/resume`) reads only this structured block:
  ```markdown
  ## Status and resume point
  - state: in_progress              # in_progress | blocked | done
  - updated: 2026-10-29             # ISO date of last modification
  - owner: <github-username>        # Responsible developer
  - affected_repos:                 # Exact repositories involved
    - <repo-a> (branch: feat/<name>, pr: #12)
    - <repo-b> (branch: feat/<name>, pr: #15)
  - next_step: "Implement Stripe webhook signature verification in handler.ts"
  - last_verified: "Unit tests pass; waiting on webhook test fixtures"
  - blockers: None
  ```
* **When Completed (`state: done`):**
  * Freeze the task file as an immutable audit record of what was implemented and verified.
  * **Knowledge Graduation:** Lasting rules, API contracts, or architecture facts are promoted into `requirements/`, `decisions/`, or `README.md`. Link to those authoritative documents from the task file. Never maintain two editable copies of the same business rule.
  * **Later Corrections:** If a historical fact needs amending, append a dated note rather than silently rewriting past records.

### B. Daily Report Summaries (`report_summary/`)
* **Cadence:** Exactly **one file per developer per local calendar day** (`YYYY-MM-DD-<github-username>.md`).
* **Subsequent Checkpoints:** When a developer runs `/checkpoint` multiple times in one day, the existing file for that day is **updated and appended**.
* **Integrity:** Never erase earlier accomplishments or unresolved blockers from that day's log.

---

## 5. Concurrent Changes & Multi-Developer Coordination

When multiple developers work from separate library clones:

1. **Git as Conflict Detector:** Git detects concurrent edits upon merging into `staging`. Never force-push or silently overwrite conflicting edits.
2. **ADR Numbering:** ADR numbers are assigned sequentially. If two developers create colliding ADR numbers (e.g. both submit `0007`), the second PR renumbers its ADR to the next available index upon merging to `staging`.
3. **Specification Edits:** If two tasks touch `requirements/booking.md` concurrently, merge conflicts are resolved by comparing content against the approved PRs, retaining both verified rules.

---

## 6. Workspace Isolation vs. Security Boundaries

* **Sparse-Checkout is Context Isolation:**
  * Setting sparse-checkout in `<project>-library` hides other projects from the working tree.
  * **Purpose:** Prevents token waste, cognitive overload, and accidental cross-project edits.
* **What Sparse-Checkout is NOT:**
  * It is **not** a security boundary. An agent or developer with filesystem or Git access can still inspect other commits in Git history or paths outside the workspace if permissions allow.
  * **Security Requirement:** If confidentiality between projects or organizations is required, they must live in separate private Git repositories with dedicated access controls.
