---
title: UI/UX Research and Design Guidelines
status: active
updated: 2026-12-07
created_by: rmValdez
updated_by: []
---

# UI/UX Research and Design Guidelines

Permanent cross-project standard for product research, UI/UX analysis, information architecture, prototyping, and frontend validation across all projects in this Development Library.

- **Who reads it:** developers, technical leads, designers, and AI coding assistants whenever planning a new user-facing feature, conducting UX research, or significantly changing an existing interface.
- **Progressive loading:** agents load this file **on demand** for UI/UX tasks (`AGENTS.md` Rule 9) — never for backend-only or mechanical changes.
- **No blanket redesigns:** introducing or referencing this guideline never authorizes unsolicited changes to existing working interfaces. Apply it to new features and explicitly approved improvements.

---

## 1. Core Design Pillars

### A. Reference-Based Design Research

Before designing a new feature or making significant UI changes:

- Study relevant successful products and design references.
- Identify effective UI/UX patterns and interaction models.
- Analyze their information architecture and navigation structure.
- Understand **why** specific design decisions work for their users.
- Identify which underlying principles can be adapted to our domain.
- **Never directly replicate another product's interface** — translate principles into an experience aligned with the target project's own identity and business model.

### B. User-Centered Design

Design every interface around its real users rather than internal code or database structure.

Evaluate:

- Target audience, domain literacy, and user expectations.
- Primary user goals and highest-frequency tasks.
- Navigation clarity and action discoverability.
- Accessibility, contrast, legibility, and keyboard/screen-reader support.
- Cognitive load, step count, and removal of unnecessary interactions.
- Ergonomics across desktop, tablet, and mobile viewports.

Match posture to product type:

- **B2C products:** prioritize simplicity, emotional clarity, visual scannability, engagement, and low-friction onboarding/conversion.
- **B2B & administrative products:** prioritize workflow efficiency, information density with clear hierarchy, predictable tables/filters, and keyboard/batch productivity.

### C. Information Architecture (IA)

Structure content so users know where things live without guessing. Use the **simplest structure** that genuinely serves user needs:

- Navigation systems (global, local, contextual, breadcrumbs, tabs).
- Hierarchical organization (flat vs. nested depth kept minimal).
- Folder, list, and collection management (quick saving, clear grouping, easy moving).
- Categories and subcategories (mutually clear, user-language labels).
- Search and filtering (fast entry, visible active filters, clear reset).
- Content grouping and progressive disclosure.
- Contextual actions placed where decisions happen.

### D. Interaction Design

Interfaces must behave predictably and communicate system state clearly at every step:

- Clear hover, focus, active, selected, and disabled states.
- Context menus, action sheets, and overflow controls without hiding primary actions.
- Drag-and-drop (always paired with accessible click/tap alternatives).
- Modals, drawers, and dialogs (clear escape hatches, focus management, scroll discipline).
- **All four async states handled:** loading (skeletons/spinners), empty (helpful next action), error (actionable recovery), and success (clear feedback/toasts).
- Explicit confirmation (or undo) for destructive actions.
- Predictable navigation and safe backtracking without losing form state.

### E. Visual Design

- Clear visual hierarchy (one primary focal point per screen/section).
- Consistent spacing rhythm and typography scale.
- Purposeful color usage tied to semantic design tokens (never arbitrary colors).
- Meaningful, consistent iconography paired with labels where ambiguity exists.
- Consistent component behavior across screens and platforms.
- Balanced layouts with intentional whitespace.
- Responsive layouts tested on real narrow mobile (`~360–390px`), tablet, and desktop widths.
- **Avoid decorative visual complexity** that does not improve comprehension or usability.

---

## 2. Standard UI/UX Workflow

For new user-facing features or major UI improvements, follow this 12-step sequence. Do **not** jump straight into implementation when meaningful UX planning is required:

1. **Understand requirements & users:** clarify goals, audience, constraints, and success criteria.
2. **Research reference products:** study relevant products and capture verified patterns (section 3).
3. **Audit existing experience:** inspect current web/mobile screens and flows in the live product.
4. **Identify friction & opportunities:** log usability issues, unnecessary steps, and inconsistencies.
5. **Define intended user journey:** map end-to-end steps from entry to completion.
6. **Establish information architecture:** define hierarchy, labels, navigation, and grouping.
7. **Create user flows & wireframes:** validate structure and edge cases before styling.
8. **Develop visual concepts & prototypes:** align with the project's design system and test interactions.
9. **Review usability, accessibility & responsiveness:** check contrast, focus, touch targets, and viewports.
10. **Evaluate technical feasibility:** check API/data contracts, performance, and web/mobile parity.
11. **Implement approved design:** build cleanly using reusable components and design tokens.
12. **Validate live implementation:** test the real running app against the approved experience and record any necessary deviations.

### Proportionate Planning (Right-Sizing the Process)

Match planning depth to change scope — do not impose all 12 steps on trivial edits:

| Change Scope | Examples | Required Steps |
|---|---|---|
| **Small UI fix** | Copy tweak, spacing/contrast fix, button state, single-field validation | Steps 1, 9, 11, 12 |
| **New screen or flow** | New filter drawer, collection modal, multi-step form, inbox view | Steps 1, 3–7, 9–12 (lightweight reference check if helpful) |
| **Major UX feature or redesign** | Discovery overhaul, collections/folder system, checkout simplification, cross-platform IA change | Full 12-step workflow documented in the project's `ui-ux-research/` workspace |

---

## 3. Reference Product Analysis Requirements

Whenever studying a reference product, document verified observations (mark anything unverified as `Pending`):

- Product purpose and target audience.
- Key user journeys.
- Navigation and information architecture.
- Notable interaction patterns and micro-interactions.
- Visual design decisions (hierarchy, density, surfaces, states).
- Strengths and weaknesses.
- Reusable design principles.
- Potential applications to the target project.

Every concrete recommendation derived from reference research **must answer five questions**:

| # | Question | Purpose |
|---|---|---|
| 1 | **What was observed?** | Ground the insight in a specific, verified screen or interaction |
| 2 | **Why does it work?** | Explain the underlying usability or psychological mechanism |
| 3 | **What user problem does it solve?** | Tie the pattern to a real user pain point, not aesthetics |
| 4 | **How could we adapt it?** | Translate it to our domain, data model, and design system |
| 5 | **What should we avoid copying?** | Explicitly call out brand-specific or non-transferable traits |

---

## 4. Project-Specific Adaptation

Never apply identical UI/UX decisions blindly across different projects. Always calibrate against each project's:

- Business model and monetization flow.
- Target audience and frequency of use.
- Core product objectives and user journeys.
- Technical architecture (API authority, caching, realtime, offline needs).
- Existing design system and brand identity.
- Platform surfaces (Web desktop, Mobile web, Native mobile, Partner/Admin portals).

*Example:* A B2C consumer marketplace (such as the fictional `acme/storefront`) emphasizes visual discovery, approachable organization, transparent checkout, and thumb-friendly mobile flows. An internal operations dashboard for the same organization emphasizes dense tables, bulk review queues, audit clarity, and keyboard speed.

---

## 5. Development Library Documentation Standard

The Development Library is the canonical source of truth for UI/UX research and design decisions.

- **Global standards (cross-project):** live here in `guidelines/`.
- **Project-specific UX work:** lives inside `workspace_knowledge/<group>/<project>/ui-ux-research/` (created only when a project undertakes UI/UX research), structured cleanly by phase:
  - `01-reference-product-research/` — product teardowns, pattern notes, screenshots & references
  - `02-ux-audit/` (or `02-<project>-ux-audit/`) — current web/mobile audits, user journeys, usability issue register
  - `03-design-principles-and-strategy/` — project-specific IA, navigation, interaction, visual, and responsive standards
  - `04-design-exploration-and-prototypes/` — feature explorations, user flow diagrams, wireframes, high-fidelity prototypes
  - `05-evaluation-and-implementation/` — design reviews, technical feasibility, prioritized improvements, roadmap, development decisions
- **Avoid duplication:** update canonical documents rather than creating parallel copies. Maintain clear links between global guidelines (`guidelines/`) and project-specific docs (`workspace_knowledge/<group>/<project>/`).

---

## 6. Design Quality Review Checklist

Before marking a major UI/UX implementation complete, verify every item:

- [ ] **Problem fit:** Does it solve the intended user problem clearly?
- [ ] **Intuitiveness:** Can a first-time user complete the task without instruction?
- [ ] **Navigation:** Is spatial orientation clear and backtracking safe?
- [ ] **Organization:** Is information grouped logically with minimal clutter?
- [ ] **Discoverability:** Are primary and contextual actions easy to find?
- [ ] **Edge states:** Are loading, empty, success, and error states all handled cleanly?
- [ ] **Responsiveness & accessibility:** Does it work cleanly across desktop, tablet, and mobile (`~360–390px`) with proper contrast, focus, and touch targets?
- [ ] **Design system alignment:** Does it use the project's tokens, typography, and reusable components?
- [ ] **Approved design parity:** Does the live implementation match the approved design? (If any significant deviation was necessary during engineering, record what changed and why in the project's development decisions log.)

---

## 7. Ten Guiding Principles

1. **Understand before designing.**
2. **Research before copying patterns.**
3. **Design for users, not just developers.**
4. **Prioritize usability over unnecessary visual complexity.**
5. **Use technology to improve the experience, not complicate it.**
6. **Maintain consistency without sacrificing product identity.**
7. **Plan interactions and user journeys before implementation.**
8. **Treat UI/UX as part of product architecture, not merely frontend styling.**
9. **Validate actual usability instead of relying only on visual appearance.**
10. **Continuously improve the design process based on feedback and observations.**
