---
title: <Deliverable Name> Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: YYYY-MM-DD
created_by: <github-username>
updated_by: []
---

# <Deliverable Name> Visual Diagrams & Plain-Language Guide

Saved in `workspace_knowledge/<group>/<project>/deliverables/<developer>/YYYY-MM-DD-<deliverable-name>/diagrams.md`.  
A visual, plain-language architectural guide designed for non-technical stakeholders, product managers, and team members.

---

## 1. What Is This Feature in Plain English?

- **Real-World Analogy:** (e.g. "Think of this feature like Spotlight on an iPhone...")
- **The Problem It Solves:** (e.g. "Previously users had to manually search through nested folders...")
- **What Changes for the User:** (e.g. "Now users can press a shortcut or click a button to instantly locate any document...")

---

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart LR
    Start(["👤 User has a goal\n(e.g., 'Find specific information')"]) --> Action["⚡ Trigger Action\n(Clicks button / uses shortcut)"]
    Action --> Interface["🪟 Interface Appears\n(Clean popup / interactive screen)"]
    Interface --> Input["✍️ User Input / Selection"]
    Input --> Process["🔄 Instant Feedback / Live Previews"]
    Process --> Result(["🎯 Goal Completed\n(Success state / target destination)"])

    classDef user fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
    classDef ui fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef success fill:#dcfce7,stroke:#16a34a,stroke-width:2px;

    class Start,Input user;
    class Action,Interface,Process ui;
    class Result success;
```

---

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart TD
    subgraph Client["🖥️ Front Door (Your Browser / App)"]
        UI["User Interface Screen\n(Buttons, forms, interactive views)"]
        FeatureComponent["Feature Component\n(Handles user interactions)"]
        UI --> FeatureComponent
    end

    subgraph SecurityGate["🛡️ Security & Privacy Guard"]
        Guard["Permission & Identity Checker\n'Who is asking, and what are they allowed to see?'"]
        FeatureComponent -->|"Sends request"| Guard
    end

    subgraph FeatureBrain["🧠 The Feature Engine"]
        Engine["Core Business Logic\n• Validates input\n• Calculates results\n• Applies business rules"]
        Guard -->|"Authorized requests only"| Engine
    end

    subgraph Storage["📚 Data & Persistence"]
        AllowedData["Allowed Data\n(Your team's records)"]
        RestrictedData["🔒 Restricted Data\n(Hidden & Blocked)"]

        Engine -->|Reads / Writes| AllowedData
        Engine -.->|CANNOT ACCESS| RestrictedData
    end

    Engine -->|"Returns safe result"| FeatureComponent

    classDef browser fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
    classDef security fill:#fee2e2,stroke:#dc2626,stroke-width:2px;
    classDef engine fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef storage fill:#f3e8ff,stroke:#7e22ce,stroke-width:2px;
    classDef blocked fill:#f1f5f9,stroke:#94a3b8,stroke-dasharray: 5 5;

    class Client,UI,FeatureComponent browser;
    class SecurityGate,Guard security;
    class FeatureBrain,Engine engine;
    class AllowedData storage;
    class RestrictedData blocked;
```

---

## 4. Privacy & Access Control (Why Data Is Safe)

```mermaid
flowchart TD
    Request["User performs an action"] --> Check1{"Check 1: Signed In?"}
    Check1 -->|No| Reject["❌ Denied / Redirect to Sign In"]
    Check1 -->|Yes| Check2{"Check 2: What is your permission level?"}
    
    Check2 -->|Admin / Owner| FullAccess["👑 Admin Access\nCan manage and see all allowed resources"]
    Check2 -->|Team Member| TeamAccess["👤 Member Access\nCan only see their own team's resources"]
    
    FullAccess --> Results["Safe Results Delivered"]
    TeamAccess --> Results

    classDef check fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef allow fill:#dcfce7,stroke:#16a34a,stroke-width:2px;
    classDef deny fill:#fee2e2,stroke:#dc2626,stroke-width:2px;

    class Check1,Check2 check;
    class FullAccess,TeamAccess,Results allow;
    class Reject deny;
```

---

## 5. Plain-Language Glossary

| Term | What It Means in Plain English |
| :--- | :--- |
| **<Feature Concept 1>** | Simple, non-technical explanation with an everyday analogy. |
| **<Feature Concept 2>** | Simple, non-technical explanation with an everyday analogy. |
| **<Feature Concept 3>** | Simple, non-technical explanation with an everyday analogy. |

