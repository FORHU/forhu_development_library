---
title: Roles, Providers Subsection, Event Manager & Event Coordinator Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-11-23
created_by: rmValdez
updated_by: []
---

# Roles, Providers Subsection, Event Manager & Event Coordinator Visual Diagrams & Plain-Language Guide

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/rmValdez/2026-11-23-roles-provider-event-manager-coordinator/diagrams.md`.  
A visual, plain-language architectural guide designed for non-technical stakeholders, product managers, and team members.

---

## 1. What Is This Feature in Plain English?

- **Real-World Analogy:** Think of organizing a concert. You have the **Main Hosts** who own the building (**Venue Foxer**) or direct the entire show from concept to budget (**Event Manager**). Then you have the **Providers** you hire to supply gear, catering, music (**Provider**), or run on-site floor logistics on event day (**Event Coordinator**).
- **The Problem It Solves:**
  1. Previously, "Event Foxer" and "Organizer" sounded almost identical, confusing applicants about who owns the event end-to-end vs. who coordinates on-site operations.
  2. Providers were mixed together with main venue/event owner roles on the role picker, and "Investor" was shown even though it is hidden for now.
  3. Venues could tick "Event Coordinator" as a built-in venue staff checkbox, which conflicted with hiring an Event Coordinator properly through the platform.
- **What Changes for the User:**
  - **Event Foxer** is now clearly named **Event Manager**.
  - **Organizer** is now clearly named **Event Coordinator** and sits with **Provider** inside a dedicated **Providers** subsection.
  - **Investor** is hidden for now.
  - Venues no longer show **Event Coordinator** in their generic venue staffing list.

---

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart LR
    Start(["👤 Citizen opens\n'Apply for a Role'"]) --> RoleScreen["🪟 Choose Your Role Screen"]
    RoleScreen --> MainSection["🏛️ Main Roles\n• Venue Foxer\n• Event Manager"]
    RoleScreen --> ProviderSection["🛠️ Providers Subsection\n• Provider (Gear, Talent, Services)\n• Event Coordinator (On-Site Logistics)"]
    MainSection --> Apply["✍️ Fill Application & Upload Docs"]
    ProviderSection --> Apply
    Apply --> Result(["🎯 Application Submitted\nfor Admin Review"])

    classDef user fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
    classDef ui fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef success fill:#dcfce7,stroke:#16a34a,stroke-width:2px;

    class Start,Apply user;
    class RoleScreen,MainSection,ProviderSection ui;
    class Result success;
```

---

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart TD
    subgraph Client["🖥️ Front Door (Web & Mobile Apps)"]
        RolePicker["Onboarding Role Picker\n• Main Roles Section\n• Providers Subsection"]
        VenueBuilder["Venue Studio / Builder\n(Staffing Options)"]
    end

    subgraph FeatureBrain["🧠 The Feature Engine (API)"]
        RoleService["Role Application Service\n(Maps Event Manager & Event Coordinator to existing DB roles)"]
        VenueService["Venue Service\n(Blocks 'Event Coordinator' from generic venue staffing)"]
    end

    subgraph Storage["📚 Data & Persistence"]
        UsersDB["Existing User & Role Records\n(100% preserved, zero data loss)"]
    end

    RolePicker -->|"Submits role application"| RoleService
    VenueBuilder -->|"Saves venue staffing"| VenueService
    RoleService --> UsersDB
    VenueService --> UsersDB

    classDef browser fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
    classDef engine fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef storage fill:#f3e8ff,stroke:#7e22ce,stroke-width:2px;

    class Client,RolePicker,VenueBuilder browser;
    class FeatureBrain,RoleService,VenueService engine;
    class Storage,UsersDB storage;
```

---

## 4. Privacy & Access Control (Why Data Is Safe)

```mermaid
flowchart TD
    Request["User applies for a role or edits a venue"] --> Check1{"Check 1: Signed In?"}
    Check1 -->|No| Reject["❌ Denied / Redirect to Sign In"]
    Check1 -->|Yes| Check2{"Check 2: Which action?"}
    
    Check2 -->|Role Application| VerifyDocs["🛡️ Verify KYC Documents\n(Valid ID, Clearance, Selfie)"]
    Check2 -->|Venue Staffing Save| FilterStaff["🛡️ Strip 'Event Coordinator'\nfrom Venue Staffing List"]
    
    VerifyDocs --> Safe["✅ Stored Safely for Admin Review"]
    FilterStaff --> Safe

    classDef check fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef allow fill:#dcfce7,stroke:#16a34a,stroke-width:2px;
    classDef deny fill:#fee2e2,stroke:#dc2626,stroke-width:2px;

    class Check1,Check2 check;
    class VerifyDocs,FilterStaff,Safe allow;
    class Reject deny;
```

---

## 5. Plain-Language Glossary

| Term | What It Means in Plain English |
| :--- | :--- |
| **Event Manager** | Formerly "Event Foxer" — the person who plans, budgets, packages, and leads an event from start to finish. |
| **Event Coordinator** | Formerly "Organizer" — a provider who is appointed/hired to execute on-site event logistics, check-ins, and operations. |
| **Providers Subsection** | A dedicated section grouping **Provider** (equipment, catering, performers) and **Event Coordinator** separately from main Venue/Event owners. |
