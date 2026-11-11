---
name: deliverables
description: Creates and structures a dedicated deliverable folder for a feature or milestone (deliverables/YYYY-MM-DD-<name>/), containing architecture.md (how the new feature works and collides with the project) and deliverables.md (step-by-step deliverables and task execution process). Automatically infers and generates clean kebab-case names from active tasks, roadmap milestones, or git branches when omitted. Use when the user runs /deliverables [name], asks to plan a feature deliverable, or needs an architecture plan and step-by-step tasks for upcoming work.
---

# Deliverables (`/deliverables`)

Usage:
- `/deliverables [name-or-description]` — scaffolds a dedicated feature deliverable directory named with today's date: `deliverables/YYYY-MM-DD-<name>/` containing `architecture.md` and `deliverables.md`.
- **Auto-generated names:** If the name is omitted or provided as a phrase, the skill automatically infers a clean, kebab-case deliverable name from the current task context, roadmap, or branch.

---

## Why Dedicated Deliverables?

In complex multi-repository projects:
- **Keep Project `architecture.md` Clean:** Project-level `architecture.md` must remain high-level (system topology, overarching data layer, global infrastructure, cross-cutting security principles). Stashing detailed, transient, or feature-specific technical blueprints directly in the project `architecture.md` bloats global context and increases token overhead.
- **Dedicated Feature Architecture:** Every major deliverable, capability, or milestone receives its own isolated package under:
  - Multi-repository / project-level: `workspace_knowledge/<group>/<project>/deliverables/YYYY-MM-DD-<name>/`
  - Single-repository level: `workspace_knowledge/<group>/<project>/repositories/<repo-name>/deliverables/YYYY-MM-DD-<name>/`
- **Two Core Files per Deliverable:**
  1. `architecture.md`: **How the new feature works and collides with the project** — system topology, interaction with existing modules, data flow, contracts, state changes, and boundary rules.
  2. `deliverables.md`: **The step-by-step deliverable process** — functional breakdown, phase-by-phase implementation tasks, acceptance criteria, and verification checklists.

---

## Directory & File Structure

```text
workspace_knowledge/<group>/<project>/deliverables/YYYY-MM-DD-<deliverable-name>/
├── architecture.md    # How the new feature works and collides with the project
└── deliverables.md    # What is delivered & step-by-step implementation process
```

---

## Steps

### 1. Identify Scope & Auto-Generate Name

1. **Active Project Scope:** Determine the active project (`workspace_knowledge/<group>/<project>/`) and affected repositories registered in the project README's **Repositories** table.
2. **Auto-Generate Deliverable Name:**
   - **Case A (Name/Description provided):** Normalize user input to concise, lowercase kebab-case (e.g. `"full text search modal with cmd k"` $\to$ `full-text-search`).
   - **Case B (Omitted):** Automatically infer the name from the highest-priority source available:
     1. *Active Task:* The developer's open task file in `tasks/<github-username>/<task>.md` (e.g. `modular-full-text-search.md` $\to$ `modular-full-text-search`).
     2. *Active Branch:* Current git task branch in `active_workspace/<repo>` (e.g. `feat/admin-settlement-summary` $\to$ `admin-settlement-summary`).
     3. *Next Roadmap Milestone:* Next uncompleted milestone in `requirements/*roadmap*.md` (e.g. Milestone 10 $\to$ `modular-full-text-search`).
     4. *GitHub Issue:* Title of the active issue being worked on.
   - Combine with today's ISO date: `YYYY-MM-DD-<inferred-name>`.

### 2. Scaffold the Deliverable Folder
1. Create directory `deliverables/YYYY-MM-DD-<deliverable-name>/` (e.g. `deliverables/2026-11-11-modular-full-text-search`).
2. Create `architecture.md` using `templates/deliverable-architecture-template.md`:
   - **Frontmatter:** `title`, `status: active`, `updated`, `created_by`, `updated_by`.
   - **How It Works:** Core domain model, functional mechanisms, component architecture.
   - **How It Collides / Integrates With The Project:**
     - Affected layers (UI shell, API gateway, data models, middleware).
     - Shared dependencies & state interactions.
     - Potential breaking changes, edge cases, or conflicts with existing features.
     - Architectural boundaries & security/permission constraints.
   - **Mermaid Data Flow / Interaction Diagram:** Illustrating sequence and integration points with existing systems.
3. Create `deliverables.md` using `templates/deliverable-tasks-template.md`:
   - **Deliverables Breakdown:** Key deliverables produced by this feature.
   - **Step-by-Step Implementation Process:**
     - Phase 1: Contracts & Data Schema
     - Phase 2: Core Server Logic & API Endpoints
     - Phase 3: Frontend Client & UI Components
     - Phase 4: Automated Verification & Quality Gates
     - Phase 5: Staging Review & Delivery Gate
   - **Acceptance Criteria & Verification Checklist.**

### 3. Modularize Project Architecture
1. Inspect the project's root `architecture.md`.
2. Ensure feature-specific implementation blueprints live in `deliverables/YYYY-MM-DD-<name>/architecture.md` rather than bloating the root `architecture.md`.
3. Add a link in the project's `architecture.md` under a `## Deliverables & Feature Architecture` index table:
   ```markdown
   | Deliverable | Date | Scope | Architecture & Roadmap |
   | :--- | :--- | :--- | :--- |
   | <Deliverable Name> | YYYY-MM-DD | <Affected Repos> | [architecture.md](deliverables/YYYY-MM-DD-<name>/architecture.md) |
   ```

### 4. Create Active Developer Task
Offer to launch `/start-task` linking directly to the new `deliverables/YYYY-MM-DD-<name>/architecture.md` and `deliverables.md` so the developer can immediately begin execution on their isolated branch.
