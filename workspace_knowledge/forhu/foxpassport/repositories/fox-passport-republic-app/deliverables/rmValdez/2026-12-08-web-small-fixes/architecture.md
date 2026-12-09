---
title: Web Small Fixes (app#482, app#470) Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Web Small Fixes (app#482, app#470) Feature Architecture

## 1. Feature Overview & Objectives

Two one-component bug fixes on the web, each in its own branch and PR:

- **app#482** (PR app#497, `fix/admin-role-panel-refresh`): Admin → Citizens → Details role panel allows a second change in a row without a reload.
- **app#470** (PR app#498, `fix/guest-count-width`): the match request's Logistics step guest count box grows with the number.
- **app#476** (PR app#499, `feat/admin-role-reason`, stacked on app#497): admin role changes require a reason, sent as `reason` (api#608).
- **app#468** (PR app#500, `feat/event-header-wishlist`): event page header says "Add to wishlist"; "Propose Partnership" only with `partnership:propose` (investors).
- **app#471** (PR app#502, `feat/map-3d`): the venues map's existing 3D view stays optional, off by default; its toggle now reads "3D".

## 2. How The New Feature Works

- **app#482:** `RoleAssignmentControls` compared staged roles against the `citizen` prop, which a save there doesn't refresh. It now keeps the saved system role and platform roles in state, set from the server's answer after each successful save.
- **app#470:** the input's width is `digits + 2` `ch`, between the old `w-16` and `12rem`; wrapper `min-w-0`; `aria-label="Number of guests"`.

## 3. How It Collides & Integrates With The Project

- app#482 and app#476 touch the same panel; app#499 is built on app#497, so merge app#497 first.
- No API, caching, routing or permission change in either.

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  A[Admin stages roles] --> B{Differs from saved?}
  B -- yes --> C[Apply enabled] --> D[PATCH role API] --> E[saved := server answer]
  E --> B
```

### 4.2 Runtime Sequence Diagram

Client-only state in both fixes.

## 5. Data Contracts & Interfaces

Unchanged.

## 6. Security, Permissions & Access Control

app#482: the API still enforces `roles:assign`, self-change and last-admin refusals, and records every attempt; the panel change only affects when Apply is enabled.
